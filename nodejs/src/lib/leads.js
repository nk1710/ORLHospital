import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import { getPool } from "./db";

// Unique, readable lead ID, e.g. ENQ-20261205-7F3A9C (IST date + 6 random hex chars).
function newLeadId() {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10).replace(/-/g, "");
  return `ENQ-${ist}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}
import { getAllBlogs } from "./blog";

// Leads must survive deploys. Each Hostinger deploy builds the app into a
// fresh folder, so a file under process.cwd() starts empty after every
// deploy. Keep the file in the account's home folder instead (outside the
// web root), or wherever LEADS_FILE points.
const LEGACY_FILE = path.resolve(process.cwd(), "data", "leads.json");

function resolveDataFile() {
  if (process.env.LEADS_FILE) return path.resolve(process.env.LEADS_FILE);
  try {
    const dir = path.join(os.homedir(), "orl-data");
    fs.mkdirSync(dir, { recursive: true });
    fs.accessSync(dir, fs.constants.W_OK);
    return path.join(dir, "leads.json");
  } catch {
    return LEGACY_FILE;
  }
}

const DATA_FILE = resolveDataFile();

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    // First run at the new location: carry over leads from the old file.
    let initial = "[]";
    if (DATA_FILE !== LEGACY_FILE && fs.existsSync(LEGACY_FILE)) {
      try {
        const legacy = JSON.parse(fs.readFileSync(LEGACY_FILE, "utf-8"));
        if (Array.isArray(legacy)) initial = JSON.stringify(legacy, null, 2);
      } catch (err) {
        console.error("Could not read legacy leads file:", err.message);
      }
    }
    fs.writeFileSync(DATA_FILE, initial, "utf-8");
  }
}

export function readLocalLeads() {
  try {
    ensureDataFile();
    const leads = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    if (!Array.isArray(leads)) throw new Error("Leads file is not a list");
    return leads;
  } catch (err) {
    console.error("Error reading leads file:", err.message);
    // Keep a copy of an unreadable file: the next save would overwrite it.
    try {
      if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, `${DATA_FILE}.corrupt-${Date.now()}`);
    } catch {}
    return [];
  }
}

// Returns true only when the leads were really written to disk.
export function writeLocalLeads(leads) {
  try {
    ensureDataFile();
    // Write to a temp file first so a crash cannot leave a half-written file.
    const tmp = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(leads, null, 2), "utf-8");
    fs.renameSync(tmp, DATA_FILE);
    return true;
  } catch (err) {
    console.error("Error writing leads file:", err.message);
    return false;
  }
}

// Returns { lead, saved }; saved is false when neither the file nor MySQL kept it.
export async function recordLead({
  type = "appointment",
  name,
  phone,
  email = "",
  city,
  department = "General ENT",
  message = "",
}) {
  const newLead = {
    id: newLeadId(),
    name: name?.trim() || "Anonymous Patient",
    phone: phone?.toString().trim() || "",
    email: email?.trim() || "",
    city: city?.trim() || "",
    department: department?.trim() || "General ENT",
    message: message?.trim() || "",
    type,
    status: "New",
    created_at: new Date().toISOString(),
  };

  // 1. Always persist to local verified storage
  const currentLeads = readLocalLeads();
  currentLeads.unshift(newLead);
  let saved = writeLocalLeads(currentLeads);

  // 2. Also try MySQL database if available
  try {
    const pool = getPool();
    if (type === "callback") {
      await pool.execute(
        `INSERT INTO callback_requests (name, phone, city, department, message, created_at)
         VALUES (?, ?, ?, ?, ?, NOW())`,
        [newLead.name, newLead.phone, newLead.city, newLead.department, newLead.message]
      );
    } else {
      await pool.execute(
        `INSERT INTO enquiries (type, name, phone, email, city, department, created_at)
         VALUES (?, ?, ?, ?, ?, ?, NOW())`,
        [newLead.type, newLead.name, newLead.phone, newLead.email, newLead.city, newLead.department]
      );
    }
    saved = true;
  } catch (dbErr) {
    // Database connection may not be present in local environment
    console.warn("[Leads Service] Database write bypassed or unavailable:", dbErr.message);
  }

  return { lead: newLead, saved };
}

function setLeadEmailStatus(id, emailStatus) {
  const leads = readLocalLeads();
  const lead = leads.find((l) => l.id === id);
  if (!lead) return;
  lead.email_status = emailStatus;
  writeLocalLeads(leads);
}

// Saves a lead and emails the clinic. The dashboard shows leads whose email
// failed. ok is false only when the lead was neither saved nor emailed, so the
// patient must not be told it was received.
export async function submitLead(leadData, sendNotification) {
  const { lead, saved } = await recordLead(leadData);

  let emailed = false;
  try {
    await sendNotification(lead);
    emailed = true;
  } catch (err) {
    console.error(`[Leads Service] Email FAILED for lead ${lead.id}:`, err.message);
  }
  setLeadEmailStatus(lead.id, emailed ? "sent" : "failed");

  if (!saved && !emailed) {
    console.error(`[Leads Service] LEAD LOST: ${lead.id} was neither saved nor emailed.`);
  }
  return { ok: saved || emailed, lead };
}

export const LEAD_FAILED_MESSAGE =
  "We could not submit your request. Please call or WhatsApp us at +91-9311449825.";

const isCallback = (lead) => lead.type === "callback" || lead.type === "urgent_callback";

// Calendar day in India (YYYY-MM-DD).
const istDay = (date) =>
  new Date(new Date(date).getTime() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export async function getAllLeads() {
  const localLeads = readLocalLeads();

  // Try fetching DB leads from enquiries & callback_requests and merge
  try {
    const pool = getPool();

    // 1. Enquiries
    try {
      const [rows] = await pool.execute("SELECT * FROM enquiries ORDER BY id DESC LIMIT 100");
      if (Array.isArray(rows) && rows.length > 0) {
        const dbLeads = rows.map((r) => ({
          id: `DB-${r.id}`,
          name: r.name,
          phone: r.phone || r.number || "",
          email: r.email || "",
          city: r.city || "",
          department: r.department || "General ENT",
          message: r.message || "",
          type: r.type || "appointment",
          status: r.status || "New",
          created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
        }));

        const existingKeys = new Set(localLeads.map((l) => `${l.name}_${l.phone}`));
        for (const dbl of dbLeads) {
          if (!existingKeys.has(`${dbl.name}_${dbl.phone}`)) {
            localLeads.push(dbl);
          }
        }
      }
    } catch (enqErr) {
      // Table may not have been created yet
    }

    // 2. Callback Requests
    try {
      const [cbRows] = await pool.execute("SELECT * FROM callback_requests ORDER BY id DESC LIMIT 100");
      if (Array.isArray(cbRows) && cbRows.length > 0) {
        const cbLeads = cbRows.map((r) => ({
          id: `CB-${r.id}`,
          name: r.name,
          phone: r.phone || "",
          email: "",
          city: r.city || "",
          department: r.department || "General ENT",
          message: r.message || "Urgent Callback Requested",
          type: "callback",
          status: r.status || "New",
          created_at: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
        }));

        const existingKeys = new Set(localLeads.map((l) => `${l.name}_${l.phone}`));
        for (const cbl of cbLeads) {
          if (!existingKeys.has(`${cbl.name}_${cbl.phone}`)) {
            localLeads.push(cbl);
          }
        }
      }
    } catch (cbErr) {
      // Table may not have been created yet
    }
  } catch (e) {
    // DB not available, use local store
  }

  return localLeads.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export async function updateLeadStatus(id, newStatus) {
  let updated = false;

  // 1. Update in local storage
  const leads = readLocalLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index !== -1) {
    leads[index].status = newStatus;
    writeLocalLeads(leads);
    updated = true;
  }

  // 2. Update in MySQL Database
  try {
    const pool = getPool();
    if (typeof id === "string" && id.startsWith("DB-")) {
      const dbId = id.replace("DB-", "");
      await pool.execute("UPDATE enquiries SET status = ? WHERE id = ?", [newStatus, dbId]);
      updated = true;
    } else if (typeof id === "string" && id.startsWith("CB-")) {
      const cbId = id.replace("CB-", "");
      await pool.execute("UPDATE callback_requests SET status = ? WHERE id = ?", [newStatus, cbId]);
      updated = true;
    } else {
      // Try both by ID
      await pool.execute("UPDATE enquiries SET status = ? WHERE id = ?", [newStatus, id]).catch(() => {});
      await pool.execute("UPDATE callback_requests SET status = ? WHERE id = ?", [newStatus, id]).catch(() => {});
    }
  } catch (dbErr) {
    console.warn("[Leads Service] Could not update DB lead status:", dbErr.message);
  }

  return updated;
}

export async function getLiveDashboardMetrics() {
  const leads = await getAllLeads();

  const totalEnquiries = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === "New").length;
  const callbackCount = leads.filter(isCallback).length;

  // Breakdown by department
  const deptCounts = {};
  leads.forEach((l) => {
    const d = l.department || "General ENT";
    deptCounts[d] = (deptCounts[d] || 0) + 1;
  });

  // Breakdown by branch
  const branchCounts = {
    "Jasola Vihar": 0,
    "CR Park": 0,
    "Arjun Nagar / Safdarjung": 0,
    "Palwal": 0,
    "Dhampur": 0,
    "Other / not given": 0,
  };

  leads.forEach((l) => {
    const c = (l.city || "").toLowerCase();
    if (c.includes("jasola") || c.includes("okhla")) branchCounts["Jasola Vihar"]++;
    else if (c.includes("cr park") || c.includes("kalkaji")) branchCounts["CR Park"]++;
    else if (c.includes("arjun") || c.includes("safdarjung")) branchCounts["Arjun Nagar / Safdarjung"]++;
    else if (c.includes("palwal") || c.includes("haryana")) branchCounts["Palwal"]++;
    else if (c.includes("dhampur")) branchCounts["Dhampur"]++;
    else branchCounts["Other / not given"]++;
  });

  // 14-day timeline chart data
  const chartData = [];
  const days = 14;
  for (let i = days - 1; i >= 0; i--) {
    const dateStr = istDay(Date.now() - i * 24 * 60 * 60 * 1000);
    const dayLeads = leads.filter((l) => l.created_at && istDay(l.created_at) === dateStr);
    const callbacks = dayLeads.filter(isCallback).length;
    chartData.push({
      date: dateStr,
      appointments: dayLeads.length - callbacks,
      callbacks,
      total: dayLeads.length,
    });
  }

  let blogsCount = 8;
  try {
    const b = await getAllBlogs();
    if (Array.isArray(b) && b.length > 0) {
      blogsCount = b.length;
    }
  } catch {}

  return {
    totalEnquiries,
    newLeadsCount,
    callbackCount,
    specialtiesCount: 15,
    branchesCount: 5,
    blogsCount,
    faqsCount: 18,
    deptCounts,
    branchCounts,
    chartData,
    recentLeads: leads.slice(0, 10),
    systemStatus: "Live & Connected",
    lastUpdated: new Date().toISOString(),
  };
}


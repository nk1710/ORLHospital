import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyJWT } from "./lib/auth/jwt";
import { RETIRED_BLOGS } from "./data/retiredBlogs";
//import { getPool } from "./lib/db";

export async function proxy(request) {
  // ── www and domain redirect (.in -> .com, non-www -> www)
  const host = (request.headers.get("host") || "").split(":")[0]; // strip port if any
  const targetHost = "www.drdhirendrasinghkushwah.com";
  
  if (host === "drdhirendrasinghkushwah.in" || host === "www.drdhirendrasinghkushwah.in" || host === "drdhirendrasinghkushwah.com") {
    const url = request.nextUrl.clone();
    url.host = targetHost;
    url.protocol = "https:";
    return NextResponse.redirect(url, { status: 301 });
  }

  // old paths redirection
  const path = request.nextUrl.pathname;
  const REDIRECT_MAP = {
    "/index.html": "/",
    "/best-ent-doctor-jasola-delhi.html": "/location/jasola",
    "/location/jasola-delhi": "/location/jasola",
    "/best-ent-doctor-palwal-haryana.html": "/location/palwal",
    "/location/palwal-haryana": "/location/palwal",
    "/best-ent-doctor-south-delhi.html": "/location/arjun-nagar",
    "/location/arjun-nagar-delhi": "/location/arjun-nagar",
    "/best-ent-doctor-cr-park-delhi.html": "/location/cr-park",
    "/location/cr-park-delhi": "/location/cr-park",
    "/about.html": "/about/drdhirendrasinghkushwah",
    "/about": "/about/drdhirendrasinghkushwah",
    "/faq.html": "/faq",
    "/facilities.html": "/facilities",
    "/condition.html": "/conditions/ear-hearing",
    "/ent-and-gynae-clinic.html": "/",
    "/blog.html": "/featuredblog",
    "/blog": "/featuredblog",
    "/gallery.html": "/gallery",
    "/contact.html": "/contact",
    "/ear.html": "/specialities/otology",
    "/specialities/otology-ear-treatment": "/specialities/otology",
    "/nose-sinus.html": "/specialities/nose-sinus-rhinology",
    "/voice-throat.html": "/specialities/laryngology",
    "/head-neck.html": "/specialities/head-neck-surgery",
    "/dizziness-vertigo.html": "/specialities/neuro-otology",
    "/allergies.html": "/conditions/allergies",
    "/tympanoplasty.html": "/specialities/tympanoplasty-surgery",
    "/ossicul.html": "/specialities/ossiculoplasty-surgery",
    "/masto.html": "/specialities/mastoidectomy",
    "/stapedo.html": "/specialities/stapedotomy-surgery",
    "/skullbase.html": "/specialities/skull-base-surgery",
    "/septoplasty.html": "/specialities/septoplasty",
    "/cochlear-hearing.html": "/specialities/cochlear-hearing-implants",
    "/tonsil.html": "/specialities/tonsillectomy-surgery",
    "/diagnchildern.html": "/specialities/pediatric-ent",
    "/cochlear-implant.html": "/specialities/cochlear-hearing-implants",
    "/coch.html": "/specialities/cochlear-hearing-implants",
    "/skull.html": "/specialities/skull-base-surgery",
    "/b1.html": "/blog/which-ent-issues-are-most-common-in-the-summer",
    // Duplicate auto-generated articles, merged into the page that should rank
    "/blog/fess-sinus-surgery-cost-in-delhi-9276": "/surgery/sinus-fess-cost-delhi",
    "/blog/fess-sinus-surgery-cost-in-delhi-5017": "/surgery/sinus-fess-cost-delhi",
    "/blog/fess-sinus-surgery-cost-in-delhi-8515": "/surgery/sinus-fess-cost-delhi",
    "/blog/fess-sinus-surgery-cost-in-delhi": "/surgery/sinus-fess-cost-delhi",
    "/blog/tympanoplasty-surgery-cost-delhi": "/surgery/tympanoplasty-cost-delhi",
    "/blog/best-ent-doctor-near-me-south-delhi": "/",
    "/blog/best-ent-doctor-cr-park-south-delhi": "/location/cr-park",
    "/blog/ear-nose-sinus-clinic-cr-park-dr-kushwah": "/location/cr-park",
    "/blog/best-ent-doctor-in-jasola-ear-surgery": "/location/jasola",
    "/blog/best-ear-surgeon-delhi-western-up-meerut": "/specialities/otology",
    "/blog/cashless-mediclaim-ent-surgery-delhi-7193": "/blog/cashless-mediclaim-ent-surgery-delhi",
    "/blog/cashless-mediclaim-ent-surgery-delhi-3837": "/blog/cashless-mediclaim-ent-surgery-delhi",
    "/blog/best-ent-doctor-cr-park-south-delhi-2885": "/location/cr-park",
    "/blog/microscopic-stapedotomy-for-otosclerosis-delhi-0107": "/blog/microscopic-stapedotomy-for-otosclerosis-delhi"
  };

  // Object.hasOwn: a path like /blog/constructor must not match a built-in key
  const blogSlug = path.startsWith("/blog/") ? path.slice(6).replace(/\/+$/, "") : "";
  if (Object.hasOwn(RETIRED_BLOGS, blogSlug)) {
    return NextResponse.redirect(new URL(RETIRED_BLOGS[blogSlug], request.url), 301);
  }

  if (REDIRECT_MAP[path]) {
    return NextResponse.redirect(
      new URL(REDIRECT_MAP[path], request.url),
      301
    );
  }

  // ── auth: verify the signed session token (not just that a cookie exists)
  const cookieStore = await cookies();
  const token = cookieStore.get("session_id")?.value;
  const user = token ? await verifyJWT(token) : null;

  // Admin-only API routes: lead data, dashboard actions, and every
  // write (POST/PUT/PATCH/DELETE) except the public patient forms.
  if (path.startsWith("/api/")) {
    if (isAdminApi(path, request.method) && !user) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }
    // Spam protection: limit public form submissions per visitor IP.
    if (request.method === "POST" && PUBLIC_POST_APIS.has(path.replace(/\/+$/, "")) && isRateLimited(request)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many requests. Please call us directly at +91-9311449825 or message us on WhatsApp.",
        },
        { status: 429 }
      );
    }
    return NextResponse.next();
  }

  const isAuthPage = path.startsWith("/auth");

  if (!user && path.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  if (user && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Public patient lead forms: anyone may POST to these.
const PUBLIC_POST_APIS = new Set([
  "/api/contact",
  "/api/form-submit",
  "/api/call-request",
  "/api/quick-callback",
  "/api/feedback",
]);

// In-memory rate limit: max RATE_MAX form submissions per IP per RATE_WINDOW_MS.
// Per server process; good enough to stop bot floods on a single Hostinger instance.
const RATE_MAX = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const submissions = new Map(); // ip -> array of timestamps

function isRateLimited(request) {
  const ip =
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const recent = (submissions.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);

  // Occasional cleanup so the map doesn't grow forever.
  if (submissions.size > 5000) {
    for (const [key, times] of submissions) {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) submissions.delete(key);
    }
  }
  return false;
}

// Read endpoints that expose private data or config.
const ADMIN_GET_PREFIXES = ["/api/queries", "/api/dashboard", "/api/db-check"];

function isAdminApi(path, method) {
  const p = path.replace(/\/+$/, "");
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return ADMIN_GET_PREFIXES.some((prefix) => p === prefix || p.startsWith(prefix + "/"));
  }
  if (method === "POST" && PUBLIC_POST_APIS.has(p)) return false;
  return true;
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
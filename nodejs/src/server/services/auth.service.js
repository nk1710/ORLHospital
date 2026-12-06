import bcrypt from "bcrypt";
import crypto from "crypto";
import { getPool } from "@/lib/db";
import { signJWT } from "@/lib/auth/jwt";

// Constant-time string comparison (avoids timing attacks on the password check).
function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export async function loginUser(email, password) {
  const normalizedEmail = (email || "").trim().toLowerCase();
  const trimmedPassword = (password || "").trim();

  // 1. Single built-in admin, configured ONLY through env variables
  //    (ADMIN_EMAIL / ADMIN_PASSWORD). Disabled if either is unset.
  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (
    adminEmail &&
    adminPassword.length >= 12 &&
    safeEqual(normalizedEmail, adminEmail) &&
    safeEqual(trimmedPassword, adminPassword)
  ) {
    return signJWT({ sub: "env-admin", email: adminEmail, role: "admin" });
  }

  // 2. Database validation if MySQL connection is active
  try {
    const pool = getPool();
    const [rows] = await pool.execute(
      "SELECT * FROM users WHERE email=? AND is_active=1",
      [normalizedEmail]
    );

    const user = rows[0];
    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(trimmedPassword, user.password_hash);
    if (!valid) throw new Error("Invalid credentials");

    // Signed token: the proxy verifies it on every dashboard / admin API request.
    return signJWT({ sub: String(user.id), email: normalizedEmail, role: "admin" });
  } catch (err) {
    console.error("Database auth attempt failed:", err.message);
    throw new Error("Invalid credentials");
  }
}

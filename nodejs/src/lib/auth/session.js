import { cookies } from "next/headers";

export async function setSession(sessionId) {
  const cookieStore = await cookies();
  cookieStore.set("session_id", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // HTTPS-only in production, allowed on localhost
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 24 hours, matches the JWT expiry
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  return cookieStore.get("session_id")?.value;
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("session_id");
}

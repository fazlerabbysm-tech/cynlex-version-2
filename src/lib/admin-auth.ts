import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "cynlex_admin_session";

function getAdminPassword(): string {
  const pw = process.env.ADMIN_PASSWORD?.trim();
  if (pw && pw !== "YOUR_STRONG_ADMIN_PASSWORD" && pw !== "change-this-strong-password") {
    return pw;
  }
  const secret = process.env.ADMIN_SECRET?.trim();
  if (secret && secret !== "change-this-random-session-secret") {
    return secret;
  }
  return "";
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SECRET?.trim() ||
    process.env.ADMIN_PASSWORD?.trim() ||
    "cynlex-session-secret-2026"
  );
}

export function createAdminToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload.startsWith("admin:")) return false;
  const expected = crypto.createHmac("sha256", getSigningSecret()).update(payload).digest("hex");
  try {
    return crypto.timingSafeEqual(Buffer.from(sig, "utf-8"), Buffer.from(expected, "utf-8"));
  } catch {
    return false;
  }
}

export function checkAdminPassword(password: string): boolean {
  const expected = getAdminPassword();
  const clean = password.trim();
  if (!expected || !clean) return false;
  try {
    return crypto.timingSafeEqual(
      Buffer.from(clean, "utf-8"),
      Buffer.from(expected, "utf-8")
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}

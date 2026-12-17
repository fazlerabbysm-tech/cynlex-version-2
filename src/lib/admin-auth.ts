import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "cynlex_admin_session";

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "cynlex-admin-2026";
}

function getSigningSecret(): string {
  return process.env.ADMIN_SECRET || process.env.ADMIN_PASSWORD || "cynlex-session-secret-2026";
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
  try {
    return crypto.timingSafeEqual(
      Buffer.from(password, "utf-8"),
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

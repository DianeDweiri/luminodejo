import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { COOKIE, readSession, signSession } from "@/lib/session";
import { adminExists, getAdminHash } from "@/lib/queries";

const scryptAsync = promisify(scrypt) as (
  password: string,
  salt: string,
  keylen: number
) => Promise<Buffer>;

// compared against when the email is unknown, so timing doesn't reveal which emails exist
const DUMMY = `${"0".repeat(32)}:${"0".repeat(128)}`;

async function verify(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derived = await scryptAsync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return expected.length === derived.length && timingSafeEqual(derived, expected);
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt, 64);
  return `${salt}:${derived.toString("hex")}`;
}

export async function checkLogin(email: string, password: string) {
  const stored = await getAdminHash(email);
  const ok = await verify(password, stored ?? DUMMY);
  return stored !== null && ok;
}

export function hashKey(prefix: string, value: string) {
  return createHmac("sha256", process.env.AUTH_SECRET ?? "dev")
    .update(`${prefix}:${value}`)
    .digest("hex")
    .slice(0, 32);
}

// pseudonymous visitor id (a keyed hash, never the raw IP), used for rate limits
export async function clientKey() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  return hashKey("ip", ip);
}

export async function createSession(email: string) {
  (await cookies()).set(COOKIE, await signSession(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function destroySession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

// the signed-in admin's email, or null. Also checks the account still exists.
export async function currentAdmin() {
  const email = await readSession((await cookies()).get(COOKIE)?.value);
  if (!email) return null;
  try {
    return (await adminExists(email)) ? email : null;
  } catch (e) {
    console.error("adminExists failed:", e);
    return null;
  }
}

export async function requireAdmin() {
  const email = await currentAdmin();
  if (!email) redirect("/admin/login");
  return email;
}

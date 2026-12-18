import { SignJWT, jwtVerify } from "jose";

export const COOKIE = "lum_admin";

const secret = () => process.env.AUTH_SECRET ?? "";
const key = () => new TextEncoder().encode(secret());

export async function signSession(email: string) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(key());
}

// returns the admin's email, or null if the token is missing, forged or expired
export async function readSession(token?: string): Promise<string | null> {
  if (!token || secret().length < 32) return null; // fail closed
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return typeof payload.email === "string" ? payload.email : null;
  } catch {
    return null;
  }
}

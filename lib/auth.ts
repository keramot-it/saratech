import { SignJWT, jwtVerify } from "jose";

export const ADMIN_COOKIE = "sara_admin_session";

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET is not configured (min 16 characters).");
  }
  return new TextEncoder().encode(secret);
}

/** Constant-time-ish string compare (length leak is acceptable for this use). */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const envEmail = process.env.ADMIN_EMAIL;
  const envPassword = process.env.ADMIN_PASSWORD;
  if (!envEmail || !envPassword) return false;
  return safeEqual(email.toLowerCase(), envEmail.toLowerCase()) && safeEqual(password, envPassword);
}

export async function createSessionToken(email: string): Promise<string> {
  return new SignJWT({ sub: email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());
}

export async function verifySessionToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, getSecret());
    return true;
  } catch {
    return false;
  }
}

/**
 * Defense-in-depth for admin route handlers: verify the session cookie from
 * the request itself, independent of the proxy (middleware) guard.
 */
export async function isAuthed(request: Request): Promise<boolean> {
  const cookies = request.headers.get("cookie") ?? "";
  const match = cookies.match(new RegExp(`(?:^|;\\s*)${ADMIN_COOKIE}=([^;]+)`));
  if (!match) return false;
  try {
    return await verifySessionToken(decodeURIComponent(match[1]));
  } catch {
    return false;
  }
}

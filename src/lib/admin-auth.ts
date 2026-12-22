import {
  createHash,
  createHmac,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

export const ADMIN_COOKIE = "stp_admin";
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;

function adminSecret(): string | null {
  const token = process.env.ADMIN_TOKEN?.trim();
  return token && token.length >= 8 ? token : null;
}

export function isAdminConfigured(): boolean {
  return adminSecret() !== null;
}

export function verifyAdminToken(candidate: string): boolean {
  const secret = adminSecret();
  if (!secret) return false;
  const a = createHash("sha256").update(candidate, "utf8").digest();
  const b = createHash("sha256").update(secret, "utf8").digest();
  return timingSafeEqual(a, b);
}

export function createAdminSession(
  now = Date.now(),
): { value: string; maxAge: number } | null {
  const secret = adminSecret();
  if (!secret) return null;
  const expires = Math.floor(now / 1000) + ADMIN_SESSION_TTL_SECONDS;
  const nonce = randomBytes(8).toString("hex");
  const payload = `${expires}.${nonce}`;
  const signature = createHmac("sha256", secret).update(payload).digest("hex");
  return {
    value: `${payload}.${signature}`,
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  };
}

export function verifyAdminSession(
  value: string | undefined,
  now = Date.now(),
): boolean {
  const secret = adminSecret();
  if (!secret || !value) return false;

  const parts = value.split(".");
  if (parts.length !== 3) return false;

  const [expiresRaw, nonce, signature] = parts;
  const expires = Number(expiresRaw);
  if (!Number.isInteger(expires) || expires * 1000 < now) return false;

  const expected = createHmac("sha256", secret)
    .update(`${expiresRaw}.${nonce}`)
    .digest("hex");
  const given = Buffer.from(signature, "hex");
  const wanted = Buffer.from(expected, "hex");
  return (
    given.length === wanted.length && timingSafeEqual(given, wanted)
  );
}

export function isSecureRequest(request: Request): boolean {
  if (request.headers.get("x-forwarded-proto") === "https") return true;
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

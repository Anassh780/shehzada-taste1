import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createAdminSession,
  isAdminConfigured,
  isSecureRequest,
  verifyAdminToken,
} from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_ATTEMPTS = 5;
const LOCK_MS = 5 * 60 * 1000;
const attempts = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function redirectTo(path: string, status = 303) {
  return new NextResponse(null, { status, headers: { Location: path } });
}

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return redirectTo("/admin?error=disabled");
  }

  const key = clientKey(request);
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    return redirectTo("/admin?error=locked");
  }

  const form = await request.formData().catch(() => null);
  const token = form?.get("token");
  const provided = typeof token === "string" ? token.trim() : "";

  if (!provided || !verifyAdminToken(provided)) {
    const current =
      entry && entry.resetAt > now
        ? entry
        : { count: 0, resetAt: now + LOCK_MS };
    current.count += 1;
    attempts.set(key, current);
    if (attempts.size > 5000) {
      for (const [k, v] of attempts) {
        if (v.resetAt <= now) attempts.delete(k);
      }
    }
    return redirectTo("/admin?error=invalid");
  }

  attempts.delete(key);
  const session = createAdminSession(now);
  if (!session) {
    return redirectTo("/admin?error=disabled");
  }

  const response = redirectTo("/admin");
  response.cookies.set(ADMIN_COOKIE, session.value, {
    httpOnly: true,
    sameSite: "lax",
    secure: isSecureRequest(request),
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}

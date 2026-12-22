import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { buildOrderText, itemName, whatsAppLink } from "@/data/menu";
import { getMenu } from "@/lib/menu-source";
import { appendOrderRecord } from "@/lib/order-log";
import { validateOrder } from "@/lib/order-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, { count: number; resetAt: number }>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

function isRateLimited(key: string, now = Date.now()): boolean {
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    if (hits.size > 5000) {
      for (const [k, v] of hits) {
        if (v.resetAt <= now) hits.delete(k);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

function makeOrderId(now: Date): string {
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(now)
    .replace(/-/g, "");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `STP-${day}-${suffix}`;
}

function jsonError(errors: Record<string, string>, status: number) {
  return NextResponse.json(
    { errors },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError({ form: "Orders must be sent as JSON." }, 415);
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      {
        errors: {
          form: "Too many orders from this connection. Please try again in a few minutes.",
        },
      },
      {
        status: 429,
        headers: { "Cache-Control": "no-store", "Retry-After": "600" },
      },
    );
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonError({ form: "Order details are too long." }, 413);
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return jsonError({ form: "Order details are too long." }, 413);
    }
    body = JSON.parse(raw);
  } catch {
    return jsonError({ form: "Order details could not be read." }, 400);
  }

  const { items } = await getMenu();
  const result = validateOrder(body, items);
  if (!result.ok) {
    return jsonError(
      result.errors as Record<string, string>,
      422,
    );
  }

  const { order } = result;
  const now = new Date();
  const orderId = makeOrderId(now);
  const rawLang =
    body && typeof body === "object" && "lang" in body
      ? (body as { lang?: unknown }).lang
      : undefined;
  const lang = rawLang === "ur" ? "ur" : "en";

  const message = buildOrderText({
    name: order.name,
    address: order.address,
    lang,
    lines: order.lines.map((line) => {
      const menuItem = items.find((item) => item.id === line.id);
      return {
        name: menuItem ? itemName(menuItem, lang) : line.name,
        quantity: line.quantity,
        lineTotal: line.lineTotal,
      };
    }),
  });

  try {
    await appendOrderRecord({
      id: orderId,
      createdAt: now.toISOString(),
      name: order.name,
      address: order.address,
      lines: order.lines,
      total: order.total,
      status: "sent_to_whatsapp",
    });
  } catch {
    return jsonError(
      { form: "The order could not be saved. Please try again." },
      500,
    );
  }

  return NextResponse.json(
    {
      orderId,
      total: order.total,
      whatsAppUrl: whatsAppLink(message),
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

import type { Metadata } from "next";
import { cookies } from "next/headers";
import { formatRs } from "@/data/menu";
import {
  ADMIN_COOKIE,
  isAdminConfigured,
  verifyAdminSession,
} from "@/lib/admin-auth";
import { getMenu } from "@/lib/menu-source";
import { readOrderRecords, type OrderLogRecord } from "@/lib/order-log";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner desk — Shahzada Taste Point",
  robots: { index: false, follow: false },
};

const KARACHI_TIME = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi",
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

function formatKarachi(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown time";
  return KARACHI_TIME.format(date);
}

const LOGIN_ERRORS: Record<string, string> = {
  invalid:
    "That token did not match. Check ADMIN_TOKEN on the server and try again.",
  locked: "Too many sign-in attempts. Wait five minutes and try again.",
  auth: "Sign in to open the owner desk.",
  disabled: "Owner sign-in is not set up on this server.",
};

function Shell({
  children,
  actions,
}: {
  children: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="on-cream min-h-dvh bg-cream text-indigo">
      <header className="border-b-4 border-indigo bg-indigo-deep text-cream">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-board-gold">
              Shahzada Taste Point · Lari Adda
            </p>
            <h1 className="mt-1 font-display text-xl text-cream sm:text-2xl">
              Owner desk
            </h1>
          </div>
          {actions}
        </div>
      </header>
      <main id="main" className="mx-auto max-w-3xl px-5 py-8 sm:py-10">
        {children}
      </main>
    </div>
  );
}

function HeaderButton({
  children,
  tone = "outline",
}: {
  children: React.ReactNode;
  tone?: "outline" | "solid";
}) {
  const classes =
    tone === "solid"
      ? "inline-flex min-h-11 items-center justify-center rounded-md bg-indigo px-4 font-display text-xs text-cream transition-colors hover:bg-indigo-deep"
      : "inline-flex min-h-11 items-center justify-center rounded-md border-2 border-cream/50 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-cream hover:text-indigo-deep";
  return <span className={classes}>{children}</span>;
}

function SiteLink() {
  return (
    <a
      href="/"
      className="inline-flex min-h-11 items-center justify-center rounded-md border-2 border-cream/50 px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-cream hover:text-indigo-deep"
    >
      View site
    </a>
  );
}

function OrderCard({ order }: { order: OrderLogRecord }) {
  const lines = Array.isArray(order.lines) ? order.lines : [];
  return (
    <article
      aria-labelledby={`order-${order.id}`}
      className="rounded-md border-2 border-indigo/15 bg-cream p-4 shadow-paper"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id={`order-${order.id}`}
          className="font-mono text-sm font-semibold text-indigo-deep"
        >
          {order.id}
        </h3>
        <time
          dateTime={order.createdAt}
          className="font-mono text-[12px] text-muted-dark"
        >
          {formatKarachi(order.createdAt)} PKT
        </time>
      </header>

      <p className="mt-2 break-words text-sm text-indigo">
        <span className="font-semibold">Customer:</span> {order.name}
      </p>
      <p className="mt-0.5 break-words text-sm text-indigo">
        <span className="font-semibold">Address:</span> {order.address}
      </p>

      <ul className="mt-3 divide-y divide-indigo/10 border-y border-indigo/10">
        {lines.map((line) => (
          <li
            key={line.id}
            className="flex items-baseline justify-between gap-3 py-1.5 text-sm"
          >
            <span className="break-words text-indigo">
              {line.name} × {line.quantity}
            </span>
            <span className="shrink-0 font-mono tabular-nums text-indigo">
              {formatRs(line.lineTotal)}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-2 text-right font-mono text-sm font-semibold tabular-nums text-indigo-deep">
        Total {formatRs(order.total)}
      </p>
    </article>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; refreshed?: string }>;
}) {
  const params = await searchParams;
  const configured = isAdminConfigured();
  const cookieStore = await cookies();
  const authed = verifyAdminSession(cookieStore.get(ADMIN_COOKIE)?.value);

  if (!configured) {
    return (
      <Shell actions={<SiteLink />}>
        <section
          aria-labelledby="setup-title"
          className="rounded-lg border-2 border-indigo/20 bg-cream-soft p-6 shadow-paper"
        >
          <h2
            id="setup-title"
            className="font-display text-lg text-indigo-deep"
          >
            Owner desk is switched off
          </h2>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-indigo/85">
            Set an <code className="font-mono text-[13px]">ADMIN_TOKEN</code>{" "}
            of at least 8 characters in the server environment and restart the
            site. Then this page shows the menu source and the order log.
          </p>
        </section>
      </Shell>
    );
  }

  if (!authed) {
    const errorMessage =
      (params.error && LOGIN_ERRORS[params.error]) || "";
    return (
      <Shell actions={<SiteLink />}>
        <section
          aria-labelledby="login-title"
          className="mx-auto max-w-md rounded-lg border-2 border-indigo/20 bg-cream-soft p-6 shadow-paper"
        >
          <h2
            id="login-title"
            className="font-display text-lg text-indigo-deep"
          >
            Owner sign-in
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-dark">
            Enter the owner access token saved on this server to see the menu
            source and recent orders.
          </p>

          {errorMessage && (
            <p
              id="login-error"
              role="alert"
              className="mt-4 rounded-md border-2 border-chilli/40 bg-chilli/10 px-3.5 py-2.5 text-sm font-medium text-chilli-deep"
            >
              {errorMessage}
            </p>
          )}

          <form
            action="/api/admin/login"
            method="post"
            className="mt-5 space-y-4"
          >
            <div>
              <label
                htmlFor="admin-token"
                className="block text-sm font-semibold text-indigo"
              >
                Owner access token
              </label>
              <input
                id="admin-token"
                name="token"
                type="password"
                required
                autoComplete="current-password"
                aria-describedby={errorMessage ? "login-error" : undefined}
                className="mt-1.5 h-12 w-full rounded-md border-2 border-indigo/25 bg-cream px-3 text-base text-indigo"
              />
            </div>
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center rounded-md bg-indigo px-5 font-display text-sm text-cream transition-colors hover:bg-indigo-deep"
            >
              Sign in
            </button>
          </form>
        </section>
      </Shell>
    );
  }

  const { items, status } = await getMenu({ fresh: true });
  let orders: OrderLogRecord[] = [];
  let logError = "";
  try {
    orders = await readOrderRecords(30);
  } catch {
    logError =
      "The order log could not be read on this server. Check that the data folder is writable.";
  }

  return (
    <Shell
      actions={
        <div className="flex items-center gap-2">
          <SiteLink />
          <form action="/api/admin/logout" method="post">
            <button type="submit" className="cursor-pointer">
              <HeaderButton>Sign out</HeaderButton>
            </button>
          </form>
        </div>
      }
    >
      <section
        aria-labelledby="menu-title"
        className="rounded-lg border-2 border-indigo/20 bg-cream-soft p-5 shadow-paper sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-chilli-deep">
              Menu
            </p>
            <h2
              id="menu-title"
              className="mt-1 font-display text-lg text-indigo-deep sm:text-xl"
            >
              Menu source
            </h2>
          </div>
          <form action="/api/admin/revalidate" method="post">
            <button
              type="submit"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md bg-indigo px-4 font-display text-xs text-cream transition-colors hover:bg-indigo-deep"
            >
              Refresh menu now
            </button>
          </form>
        </div>

        <p role="status" aria-live="polite">
          {params.refreshed && (
            <span className="mt-4 block rounded-md border-2 border-mint/30 bg-mint/10 px-3.5 py-2.5 text-sm font-medium text-mint-deep">
              Menu refreshed from the sheet. The website now shows the result
              below.
            </span>
          )}
        </p>

        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-md border-2 border-indigo/15 bg-cream px-3.5 py-3">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-dark">
              Source
            </dt>
            <dd className="mt-1 break-words font-semibold text-indigo">
              {status.source === "sheet"
                ? `Menu sheet (${status.sheetHost})`
                : "Built-in menu"}
            </dd>
          </div>
          <div className="rounded-md border-2 border-indigo/15 bg-cream px-3.5 py-3">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-dark">
              Items
            </dt>
            <dd className="mt-1 font-mono font-semibold tabular-nums text-indigo">
              {status.itemCount}
            </dd>
          </div>
          <div className="rounded-md border-2 border-indigo/15 bg-cream px-3.5 py-3">
            <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-dark">
              Checked
            </dt>
            <dd className="mt-1 font-mono text-[13px] text-indigo">
              {formatKarachi(status.checkedAt)} PKT
            </dd>
          </div>
        </dl>

        {status.error && (
          <p
            role="alert"
            className="mt-4 rounded-md border-2 border-chilli/40 bg-chilli/10 px-3.5 py-2.5 text-sm font-medium text-chilli-deep"
          >
            {status.error}
          </p>
        )}

        {!status.sheetConfigured && (
          <div className="mt-4 rounded-md border-2 border-dashed border-indigo/25 bg-cream p-4 text-sm leading-relaxed text-indigo/85">
            <p className="font-semibold text-indigo">
              Edit prices without touching code
            </p>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              <li>
                Download the{" "}
                <a
                  href="/menu-sheet-template"
                  download
                  className="font-semibold text-chilli-deep underline decoration-2 underline-offset-2"
                >
                  menu sheet template (CSV)
                </a>{" "}
                and import it into a new Google Sheet.
              </li>
              <li>
                In Google Sheets, choose File &gt; Share &gt; Publish to web,
                pick the menu sheet as CSV, and copy the link.
              </li>
              <li>
                Save that link as{" "}
                <code className="font-mono text-[13px]">
                  MENU_SHEET_CSV_URL
                </code>{" "}
                on the server and restart. Price edits then appear on the site
                within a minute.
              </li>
            </ol>
          </div>
        )}

        <h3 className="mt-6 font-display text-sm text-indigo-deep">
          Prices on the website now
        </h3>
        <table className="mt-2 w-full border-collapse text-left text-sm">
          <caption className="sr-only">
            Current menu items and prices
          </caption>
          <thead>
            <tr className="border-b-2 border-indigo/20 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-dark">
              <th scope="col" className="py-2 pr-2 font-semibold">
                Item
              </th>
              <th
                scope="col"
                className="hidden py-2 pr-2 font-semibold sm:table-cell"
              >
                Stop
              </th>
              <th
                scope="col"
                className="py-2 text-right font-semibold"
              >
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-indigo/10">
                <th scope="row" className="py-2 pr-2 font-medium text-indigo">
                  {item.name}
                  <span className="ml-2 font-mono text-[11px] font-normal text-muted-dark">
                    {item.itemCode}
                  </span>
                </th>
                <td className="hidden py-2 pr-2 text-muted-dark sm:table-cell">
                  {item.stop === "burgers"
                    ? "Burgers & Fast Food"
                    : "Rice & Specials"}
                </td>
                <td className="py-2 text-right font-mono font-semibold tabular-nums text-chilli-deep">
                  {formatRs(item.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section
        aria-labelledby="orders-title"
        className="mt-6 rounded-lg border-2 border-indigo/20 bg-cream-soft p-5 shadow-paper sm:p-6"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-chilli-deep">
          Order log
        </p>
        <h2
          id="orders-title"
          className="mt-1 font-display text-lg text-indigo-deep sm:text-xl"
        >
          Recent orders
        </h2>
        <p className="mt-2 max-w-[60ch] text-sm text-muted-dark">
          The latest {orders.length > 0 ? `${orders.length} ` : ""}tickets
          sent from the website, newest first. Each ticket is also sent to the
          shop&apos;s WhatsApp.
        </p>

        {logError ? (
          <p
            role="alert"
            className="mt-4 rounded-md border-2 border-chilli/40 bg-chilli/10 px-3.5 py-2.5 text-sm font-medium text-chilli-deep"
          >
            {logError}
          </p>
        ) : orders.length === 0 ? (
          <p className="mt-4 rounded-md border-2 border-dashed border-indigo/25 bg-cream p-5 text-sm text-indigo/80">
            No orders yet. When a customer sends a ticket from the website, it
            appears here.
          </p>
        ) : (
          <ol className="mt-4 space-y-4">
            {orders.map((order) => (
              <li key={order.id}>
                <OrderCard order={order} />
              </li>
            ))}
          </ol>
        )}
      </section>
    </Shell>
  );
}

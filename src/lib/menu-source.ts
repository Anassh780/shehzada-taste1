import { ALL_PRICED_ITEMS, type PricedItem } from "@/data/menu";
import { buildMenuFromSheet, parseMenuSheetCsv } from "./menu-sheet";

export const MENU_REVALIDATE_SECONDS = 60;
export const MENU_TAG = "menu-sheet";

const MAX_SHEET_BYTES = 200_000;

export type MenuStatus = {
  source: "sheet" | "built-in";
  sheetConfigured: boolean;
  sheetHost?: string;
  itemCount: number;
  checkedAt: string;
  error?: string;
};

export type MenuResult = {
  items: PricedItem[];
  status: MenuStatus;
};

function bundledResult(
  checkedAt: string,
  sheetConfigured: boolean,
  sheetHost: string | undefined,
  error?: string,
): MenuResult {
  return {
    items: ALL_PRICED_ITEMS,
    status: {
      source: "built-in",
      sheetConfigured,
      ...(sheetHost ? { sheetHost } : {}),
      itemCount: ALL_PRICED_ITEMS.length,
      checkedAt,
      ...(error ? { error } : {}),
    },
  };
}

function sheetUrl(): { url: URL | null; raw: string } {
  const raw = process.env.MENU_SHEET_CSV_URL?.trim() ?? "";
  if (!raw) return { url: null, raw };
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return { url: null, raw };
    }
    return { url, raw };
  } catch {
    return { url: null, raw };
  }
}

export async function getMenu(options?: { fresh?: boolean }): Promise<MenuResult> {
  const checkedAt = new Date().toISOString();
  const { url, raw } = sheetUrl();

  if (!raw) {
    return bundledResult(checkedAt, false, undefined);
  }
  if (!url) {
    return bundledResult(
      checkedAt,
      true,
      undefined,
      "MENU_SHEET_CSV_URL is not a valid address, so the built-in menu is showing.",
    );
  }

  const headers = { accept: "text/csv, text/plain;q=0.9" };
  const requestInit: RequestInit & {
    next?: { revalidate: number; tags: string[] };
  } = options?.fresh
    ? { cache: "no-store", headers, signal: AbortSignal.timeout(5000) }
    : {
        headers,
        signal: AbortSignal.timeout(5000),
        next: { revalidate: MENU_REVALIDATE_SECONDS, tags: [MENU_TAG] },
      };

  let csvText: string;
  try {
    const response = await fetch(url, requestInit);
    if (!response.ok) {
      return bundledResult(
        checkedAt,
        true,
        url.hostname,
        `Menu sheet answered with HTTP ${response.status}. The built-in menu is showing.`,
      );
    }
    csvText = await response.text();
  } catch {
    return bundledResult(
      checkedAt,
      true,
      url.hostname,
      "Menu sheet could not be reached within 5 seconds. The built-in menu is showing.",
    );
  }

  if (csvText.length > MAX_SHEET_BYTES) {
    return bundledResult(
      checkedAt,
      true,
      url.hostname,
      "Menu sheet is too large to read. The built-in menu is showing.",
    );
  }

  const parsed = parseMenuSheetCsv(csvText);
  if (!parsed.ok) {
    const preview = parsed.errors.slice(0, 3).join(" ");
    const more =
      parsed.errors.length > 3
        ? ` (+${parsed.errors.length - 3} more)`
        : "";
    return bundledResult(
      checkedAt,
      true,
      url.hostname,
      `Menu sheet has errors, so the built-in menu is showing: ${preview}${more}`,
    );
  }

  const items = buildMenuFromSheet(parsed.rows, ALL_PRICED_ITEMS);
  return {
    items,
    status: {
      source: "sheet",
      sheetConfigured: true,
      sheetHost: url.hostname,
      itemCount: items.length,
      checkedAt,
    },
  };
}

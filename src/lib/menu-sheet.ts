import type { PricedItem } from "../data/menu";
import { parseCsv } from "./csv";

export const MENU_SHEET_COLUMNS = [
  "id",
  "name",
  "price",
  "stop",
  "code",
  "note",
  "name_ur",
] as const;

const REQUIRED_COLUMNS = ["id", "name", "price", "stop", "code"] as const;
const MAX_ROWS = 100;
const MAX_PRICE = 100000;
const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;

export type MenuSheetRow = {
  id: string;
  name: string;
  nameUr?: string;
  price: number;
  stop: "burgers" | "rice";
  itemCode: string;
  note?: string;
};

export type MenuSheetResult =
  | { ok: true; rows: MenuSheetRow[] }
  | { ok: false; errors: string[] };

function normalizeStop(raw: string): "burgers" | "rice" | null {
  const key = raw.toLowerCase().replace(/&/g, " ").replace(/[^a-z]/g, "");
  if (key === "burgers" || key === "burger" || key === "fastfood") {
    return "burgers";
  }
  if (key === "rice" || key === "ricespecials" || key === "specials") {
    return "rice";
  }
  return null;
}

function parsePrice(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/^(?:rs\.?|pkr|₨)\s*/i, "")
    .replace(/\s+/g, "")
    .replace(/,/g, "")
    .replace(/\.00$/, "");
  if (!/^\d{1,6}$/.test(cleaned)) return null;
  const value = Number(cleaned);
  if (value < 1 || value > MAX_PRICE) return null;
  return value;
}

function cleanText(raw: string): string {
  return raw.replace(/\s+/g, " ").trim();
}

export function parseMenuSheetCsv(csv: string): MenuSheetResult {
  const table = parseCsv(csv);
  const errors: string[] = [];

  if (table.length === 0) {
    return { ok: false, errors: ["The menu sheet is empty."] };
  }

  const header = table[0].map((cell) => cell.trim().toLowerCase());
  const columnIndex = new Map<string, number>();
  header.forEach((name, index) => {
    if (name && !columnIndex.has(name)) columnIndex.set(name, index);
  });

  const missing = REQUIRED_COLUMNS.filter((column) => !columnIndex.has(column));
  if (missing.length > 0) {
    return {
      ok: false,
      errors: [
        `The first row must be the header with columns: ${MENU_SHEET_COLUMNS.join(", ")}. Missing: ${missing.join(", ")}.`,
      ],
    };
  }

  const dataRows = table
    .slice(1)
    .map((cells, index) => ({ rowNumber: index + 2, cells }))
    .filter(({ cells }) => cells.some((cell) => cell.trim() !== ""));

  if (dataRows.length === 0) {
    return { ok: false, errors: ["The menu sheet has a header but no items."] };
  }
  if (dataRows.length > MAX_ROWS) {
    return {
      ok: false,
      errors: [`The menu sheet has ${dataRows.length} items; the limit is ${MAX_ROWS}.`],
    };
  }

  const seenIds = new Set<string>();
  const rows: MenuSheetRow[] = [];

  for (const { rowNumber, cells } of dataRows) {
    const get = (column: string) => {
      const index = columnIndex.get(column);
      return index === undefined ? "" : (cells[index] ?? "").trim();
    };

    const rawId = get("id").toLowerCase();
    const rawName = cleanText(get("name"));
    const rawPrice = get("price");
    const rawStop = get("stop");
    const rawCode = get("code");
    const rawNote = cleanText(get("note"));
    const rawNameUr = cleanText(get("name_ur"));

    let rowValid = true;

    if (!rawId || rawId.length > 40 || !ID_PATTERN.test(rawId)) {
      errors.push(
        `Row ${rowNumber}: id "${rawId}" must use lowercase letters, numbers and dashes (for example zinger-burger).`,
      );
      rowValid = false;
    } else if (seenIds.has(rawId)) {
      errors.push(`Row ${rowNumber}: id "${rawId}" appears more than once.`);
      rowValid = false;
    } else {
      seenIds.add(rawId);
    }

    if (!rawName || rawName.length > 60 || CONTROL_CHARS.test(rawName)) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: name must be 1 to 60 characters.`,
      );
      rowValid = false;
    }

    const price = parsePrice(rawPrice);
    if (price === null) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: price "${rawPrice}" must be a whole number of rupees from 1 to ${MAX_PRICE}.`,
      );
      rowValid = false;
    }

    const stop = normalizeStop(rawStop);
    if (!stop) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: stop "${rawStop}" must be "burgers" or "rice".`,
      );
      rowValid = false;
    }

    if (rawCode && (rawCode.length > 12 || CONTROL_CHARS.test(rawCode))) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: code must be 1 to 12 characters.`,
      );
      rowValid = false;
    }

    if (rawNameUr && (rawNameUr.length > 60 || CONTROL_CHARS.test(rawNameUr))) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: name_ur must be 60 characters or fewer (Urdu name, optional).`,
      );
      rowValid = false;
    }

    if (rawNote.length > 90 || CONTROL_CHARS.test(rawNote)) {
      errors.push(
        `Row ${rowNumber}${rawId ? ` (${rawId})` : ""}: note must be 90 characters or fewer.`,
      );
      rowValid = false;
    }

    if (rowValid && price !== null && stop) {
      rows.push({
        id: rawId,
        name: rawName,
        ...(rawNameUr ? { nameUr: rawNameUr } : {}),
        price,
        stop,
        itemCode: rawCode,
        ...(rawNote ? { note: rawNote } : {}),
      });
    }
  }

  if (errors.length > 0) return { ok: false, errors };

  const counters: Record<"burgers" | "rice", number> = { burgers: 0, rice: 0 };
  const withCodes = rows.map((row) => {
    if (row.itemCode) return row;
    counters[row.stop] += 1;
    const prefix = row.stop === "burgers" ? "FF" : "RS";
    return {
      ...row,
      itemCode: `${prefix}-${String(counters[row.stop]).padStart(2, "0")}`,
    };
  });

  return { ok: true, rows: withCodes };
}

export function buildMenuFromSheet(
  rows: MenuSheetRow[],
  bundledItems: PricedItem[],
): PricedItem[] {
  const bundledById = new Map(bundledItems.map((item) => [item.id, item]));
  return rows.map((row) => {
    const bundled = bundledById.get(row.id);
    const nameUr = row.nameUr ?? bundled?.nameUr;
    return {
      id: row.id,
      name: row.name,
      ...(nameUr ? { nameUr } : {}),
      price: row.price,
      stop: row.stop,
      itemCode: row.itemCode,
      ...(row.note ? { note: row.note } : {}),
      ...(bundled?.image ? { image: bundled.image } : {}),
    };
  });
}

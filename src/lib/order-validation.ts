import type { PricedItem } from "../data/menu";

export type OrderFieldErrors = {
  name?: string;
  address?: string;
  items?: string;
  form?: string;
};

export type ValidatedOrderLine = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  lineTotal: number;
};

export type ValidatedOrder = {
  name: string;
  address: string;
  lines: ValidatedOrderLine[];
  total: number;
};

export type OrderValidationResult =
  | { ok: true; order: ValidatedOrder }
  | { ok: false; errors: OrderFieldErrors };

const CONTROL_CHARS = /[\u0000-\u001f\u007f]/;
const MAX_LINES = 50;
const MAX_QUANTITY = 99;
const MAX_TOTAL = 500000;

function validateName(value: unknown): { value?: string; error?: string } {
  if (typeof value !== "string") {
    return { error: "Please enter the name for this order." };
  }
  if (CONTROL_CHARS.test(value)) {
    return { error: "Please enter the name for this order." };
  }
  const name = value.normalize("NFC").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 60 || !/\p{L}/u.test(name)) {
    return { error: "Please enter the name for this order (2 to 60 characters)." };
  }
  return { value: name };
}

function validateAddress(value: unknown): { value?: string; error?: string } {
  if (typeof value !== "string") {
    return { error: "Please add a house, street or landmark." };
  }
  if (CONTROL_CHARS.test(value.replace(/[\n\r\t]/g, " "))) {
    return { error: "Please add a house, street or landmark." };
  }
  const address = value
    .normalize("NFC")
    .replace(/[\n\r\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (address.length < 4 || address.length > 240) {
    return {
      error: "Please add a house, street or landmark (4 to 240 characters).",
    };
  }
  return { value: address };
}

export function validateOrder(
  input: unknown,
  menuItems: PricedItem[],
): OrderValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: { form: "Order details could not be read." } };
  }

  const payload = input as Record<string, unknown>;
  const errors: OrderFieldErrors = {};

  const name = validateName(payload.name);
  if (name.error) errors.name = name.error;

  const address = validateAddress(payload.address);
  if (address.error) errors.address = address.error;

  const rawItems = payload.items;
  const byId = new Map(menuItems.map((item) => [item.id, item]));
  const lines: ValidatedOrderLine[] = [];

  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    errors.items = "Add at least one item to your ticket.";
  } else if (rawItems.length > MAX_LINES) {
    errors.items = "This ticket has too many different items for one order.";
  } else {
    const merged = new Map<string, number>();
    let itemError = "";

    for (const entry of rawItems) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
        itemError = "Some items in this ticket are not valid.";
        break;
      }
      const { id, quantity } = entry as Record<string, unknown>;
      if (typeof id !== "string" || !byId.has(id)) {
        itemError =
          "Some items are no longer on the menu. Reload the page and try again.";
        break;
      }
      if (
        typeof quantity !== "number" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > MAX_QUANTITY
      ) {
        itemError = `Each item quantity must be a whole number from 1 to ${MAX_QUANTITY}.`;
        break;
      }
      const next = (merged.get(id) ?? 0) + quantity;
      if (next > MAX_QUANTITY) {
        itemError = `Each item quantity must be a whole number from 1 to ${MAX_QUANTITY}.`;
        break;
      }
      merged.set(id, next);
    }

    if (itemError) {
      errors.items = itemError;
    } else {
      for (const [id, quantity] of merged) {
        const item = byId.get(id);
        if (!item) {
          errors.items =
            "Some items are no longer on the menu. Reload the page and try again.";
          break;
        }
        lines.push({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity,
          lineTotal: item.price * quantity,
        });
      }
    }
  }

  if (!errors.items && lines.length === 0) {
    errors.items = "Add at least one item to your ticket.";
  }

  if (Object.keys(errors).length > 0 || !name.value || !address.value) {
    return { ok: false, errors };
  }

  const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  if (!Number.isSafeInteger(total) || total > MAX_TOTAL) {
    return {
      ok: false,
      errors: {
        items:
          "This order total is too large for one WhatsApp message. Please split it into two orders.",
      },
    };
  }

  return {
    ok: true,
    order: { name: name.value, address: address.value, lines, total },
  };
}

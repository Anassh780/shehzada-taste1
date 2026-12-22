import { appendFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import type { ValidatedOrderLine } from "./order-validation";

export type OrderLogRecord = {
  id: string;
  createdAt: string;
  name: string;
  address: string;
  lines: ValidatedOrderLine[];
  total: number;
  status: "sent_to_whatsapp";
};

export function orderLogPath(): string {
  const configured = process.env.ORDER_LOG_PATH?.trim();
  return configured
    ? resolve(configured)
    : join(process.cwd(), "data", "orders.jsonl");
}

let writeQueue: Promise<void> = Promise.resolve();

export function appendOrderRecord(record: OrderLogRecord): Promise<void> {
  const file = orderLogPath();
  const line = `${JSON.stringify(record)}\n`;

  const task = writeQueue.then(async () => {
    await mkdir(dirname(file), { recursive: true });
    await appendFile(file, line, { encoding: "utf8", mode: 0o600 });
  });

  writeQueue = task.catch(() => undefined);
  return task;
}

export async function readOrderRecords(limit = 30): Promise<OrderLogRecord[]> {
  let raw: string;
  try {
    raw = await readFile(orderLogPath(), "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }

  const records: OrderLogRecord[] = [];
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    try {
      const parsed = JSON.parse(line) as Partial<OrderLogRecord>;
      if (
        parsed &&
        typeof parsed === "object" &&
        typeof parsed.id === "string" &&
        typeof parsed.createdAt === "string"
      ) {
        records.push(parsed as OrderLogRecord);
      }
    } catch {
      // Skip a torn or hand-edited line instead of hiding the whole log.
    }
  }

  return records.slice(-limit).reverse();
}

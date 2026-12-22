import { ALL_PRICED_ITEMS } from "@/data/menu";

export const dynamic = "force-static";

function csvCell(value: string): string {
  return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

export function GET() {
  const header = "id,name,price,stop,code,note";
  const rows = ALL_PRICED_ITEMS.map((item) =>
    [
      item.id,
      item.name,
      String(item.price),
      item.stop,
      item.itemCode,
      item.note ?? "",
    ]
      .map(csvCell)
      .join(","),
  );
  const body = `${[header, ...rows].join("\n")}\n`;

  return new Response(body, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": 'attachment; filename="menu-sheet-template.csv"',
      "cache-control": "public, max-age=3600",
    },
  });
}

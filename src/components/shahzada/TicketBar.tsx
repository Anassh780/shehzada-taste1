"use client";

import { formatRs, itemName } from "@/data/menu";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";

export function TicketBar() {
  const { lines, itemCount, total, isSheetOpen, openSheet } = useOrder();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const show = itemCount > 0 && !isSheetOpen;
  const totalText = formatRs(total, lang);
  const itemSummary = lines
    .map((line) => `${itemName(line.item, lang)} ×${line.quantity}`)
    .join(isUr ? "، " : ", ");

  if (!show) return null;

  return (
    <aside
      className="ticket-bar-in fixed inset-x-3 bottom-[calc(72px+env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-lg items-center gap-3 rounded-lg border-2 border-sunrise bg-board-raised p-2.5 ps-4 text-cream shadow-paper sm:inset-x-auto sm:bottom-5 sm:end-5 sm:start-auto sm:mx-0 sm:w-[440px]"
      aria-label={copy.ticketBar.aria}
    >
      <div className="min-w-0 flex-1">
        <p
          className={
            isUr
              ? "text-[13px] font-semibold text-sunrise"
              : "font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-sunrise"
          }
        >
          {copy.ticketBar.summary(itemCount)}
        </p>
        <p className="truncate text-[12px] text-muted-light" title={itemSummary}>
          {itemSummary}
        </p>
      </div>
      <p className="shrink-0 font-mono text-base font-semibold tabular-nums text-cream">
        {totalText}
      </p>
      <button
        type="button"
        onClick={openSheet}
        className={
          isUr
            ? "flex h-11 shrink-0 items-center justify-center rounded-md bg-sunrise px-3.5 text-[14px] font-semibold text-indigo-deep transition-colors hover:bg-board-gold"
            : "flex h-11 shrink-0 items-center justify-center rounded-md bg-sunrise px-3.5 font-display text-[11px] text-indigo-deep transition-colors hover:bg-board-gold"
        }
        aria-label={copy.ticketBar.sendAria(totalText)}
      >
        {copy.ticketBar.send}
      </button>
    </aside>
  );
}

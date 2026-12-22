"use client";

import { itemName, type PricedItem } from "@/data/menu";
import { MinusIcon, PlusIcon } from "./Decor";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";

export function ItemCounter({
  item,
  tone = "cream",
}: {
  item: Pick<PricedItem, "id" | "name" | "nameUr">;
  tone?: "cream" | "mint";
}) {
  const { quantities, increment, decrement } = useOrder();
  const { lang, copy } = useLang();
  const quantity = quantities[item.id] ?? 0;
  const name = itemName(item, lang);

  const buttonBase =
    "flex h-11 w-11 items-center justify-center rounded-md border-2 transition-colors";
  const buttonTone =
    tone === "cream"
      ? "border-indigo bg-cream text-indigo hover:bg-sunrise hover:border-sunrise"
      : "border-mint-deep bg-cream text-indigo hover:bg-sunrise hover:border-sunrise";

  return (
    <div
      className="flex items-center gap-1"
      role="group"
      aria-label={copy.counter.quantityAria(name)}
    >
      <button
        type="button"
        onClick={() => decrement(item.id)}
        disabled={quantity === 0}
        aria-label={copy.counter.removeOne(name)}
        className={`${buttonBase} ${buttonTone} disabled:cursor-not-allowed disabled:opacity-30`}
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span
        aria-live="polite"
        className={`w-9 text-center font-mono text-base font-semibold tabular-nums ${
          quantity > 0 ? "text-indigo" : "text-indigo/40"
        }`}
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => increment(item.id)}
        aria-label={copy.counter.addOne(name)}
        className={`${buttonBase} ${buttonTone}`}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
}

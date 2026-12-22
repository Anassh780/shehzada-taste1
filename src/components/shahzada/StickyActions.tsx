"use client";

import { SHOP, heroWhatsAppLink } from "@/data/menu";
import { PhoneIcon, WhatsAppIcon } from "./Decor";
import { useLang } from "./LanguageProvider";

export function StickyActions() {
  const primary = SHOP.contacts[0];
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  return (
    <nav
      aria-label={copy.sticky.aria}
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-sunrise bg-indigo-deep px-3 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 sm:hidden"
    >
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${primary.tel}`}
          className={
            isUr
              ? "flex h-13 items-center justify-center gap-2 rounded-md bg-cream text-base font-semibold text-indigo-deep transition-colors hover:bg-board-gold"
              : "flex h-13 items-center justify-center gap-2 rounded-md bg-cream font-display text-sm text-indigo-deep transition-colors hover:bg-board-gold"
          }
          aria-label={copy.sticky.callAria(primary.display)}
        >
          <PhoneIcon className="h-5 w-5" />
          {copy.sticky.call}
        </a>
        <a
          href={heroWhatsAppLink(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUr
              ? "flex h-13 items-center justify-center gap-2 rounded-md bg-mint text-base font-semibold text-cream transition-colors hover:bg-mint-deep"
              : "flex h-13 items-center justify-center gap-2 rounded-md bg-mint font-display text-sm text-cream transition-colors hover:bg-mint-deep"
          }
        >
          <WhatsAppIcon className="h-5 w-5" />
          {copy.sticky.whatsapp}
        </a>
      </div>
    </nav>
  );
}

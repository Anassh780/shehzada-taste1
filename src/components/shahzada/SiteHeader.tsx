"use client";

import { useState } from "react";
import { SHOP } from "@/data/menu";
import { CloseIcon, MenuIcon, TicketIcon } from "./Decor";
import { LanguageToggle } from "./LanguageToggle";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";

const NAV_LINKS = [
  { href: "#board", key: "board" },
  { href: "#breakfast", key: "breakfast" },
  { href: "#burgers", key: "burgers" },
  { href: "#rice", key: "rice" },
  { href: "#find-us", key: "findUs" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount, openSheet } = useOrder();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-sunrise bg-indigo-deep">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1.5 px-3 sm:gap-3 sm:px-4">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 rounded-md sm:gap-2.5"
          aria-label={`${isUr ? SHOP.urdu : SHOP.name} — ${copy.header.backToTop}`}
        >
          <img
            src="/images/logo-shahzada.webp"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0"
          />
          <span
            className={
              isUr
                ? "urdu truncate text-[15px] leading-[1.6] text-cream sm:text-xl"
                : "font-display text-[11px] leading-tight text-cream sm:text-base"
            }
          >
            {isUr ? (
              SHOP.urdu
            ) : (
              <>
                Shahzada <span className="text-sunrise">Taste Point</span>
              </>
            )}
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={copy.header.navAria}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                isUr
                  ? "rounded-md px-3 py-2 text-[15px] text-muted-light transition-colors hover:bg-board-raised hover:text-cream"
                  : "rounded-md px-3 py-2 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-muted-light transition-colors hover:bg-board-raised hover:text-cream"
              }
            >
              {copy.header[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageToggle />

          <button
            type="button"
            onClick={openSheet}
            className={
              isUr
                ? "relative flex h-11 items-center gap-2 rounded-md bg-mint px-3 text-[15px] font-semibold text-cream transition-colors hover:bg-mint-deep"
                : "relative flex h-11 items-center gap-2 rounded-md bg-mint px-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-mint-deep"
            }
            aria-label={copy.header.openTicket(itemCount)}
          >
            <TicketIcon className="h-5 w-5" />
            <span className="hidden lg:inline">{copy.header.yourTicket}</span>
            {itemCount > 0 && (
              <span className="absolute -end-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-sunrise px-1 font-mono text-[11px] font-bold tabular-nums text-indigo-deep">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-md border-2 border-cream/30 text-cream transition-colors hover:border-sunrise hover:text-sunrise md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={
              menuOpen ? copy.header.closeMenu : copy.header.openMenu
            }
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t-2 border-sunrise bg-indigo-deep md:hidden"
          aria-label={copy.header.navAria}
        >
          <ul className="px-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={
                    isUr
                      ? "block rounded-md px-3 py-3 text-base font-medium text-cream transition-colors hover:bg-board-raised"
                      : "block rounded-md px-3 py-3 font-mono text-sm font-medium uppercase tracking-[0.12em] text-cream transition-colors hover:bg-board-raised"
                  }
                >
                  {copy.header[link.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

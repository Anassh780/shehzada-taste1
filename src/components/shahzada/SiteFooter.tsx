"use client";

import {
  FACEBOOK_PAGE_URL,
  SHOP,
  heroWhatsAppLink,
} from "@/data/menu";
import {
  FacebookIcon,
  MapPinIcon,
  PhoneIcon,
  TruckBorder,
  WhatsAppIcon,
} from "./Decor";
import { useLang } from "./LanguageProvider";

export function SiteFooter() {
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const facebookHref = FACEBOOK_PAGE_URL ?? SHOP.facebookSearchUrl;
  const facebookVerified = Boolean(FACEBOOK_PAGE_URL);

  return (
    <footer className="bg-indigo-deep pb-40 pt-0 text-cream sm:pb-28">
      <TruckBorder />
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:pt-12">
        <div className="grid gap-10 md:grid-cols-[1.15fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-shahzada.webp"
                alt={copy.footer.logoAlt}
                width={64}
                height={64}
                className="h-16 w-16"
              />
              <div>
                <p
                  className={
                    isUr
                      ? "urdu text-xl leading-[1.7] text-cream"
                      : "font-display text-lg leading-tight text-cream"
                  }
                >
                  {isUr ? (
                    copy.footer.urduName
                  ) : (
                    <>
                      Shahzada <span className="text-sunrise">Taste Point</span>
                    </>
                  )}
                </p>
                {!isUr && (
                  <p
                    lang="ur"
                    className="urdu mt-0.5 text-lg leading-snug text-board-gold"
                  >
                    {copy.footer.urduName}
                  </p>
                )}
              </div>
            </div>
            <p
              className={
                isUr
                  ? "mt-4 max-w-[38ch] text-sm leading-loose text-muted-light"
                  : "mt-4 max-w-[38ch] text-sm leading-relaxed text-muted-light"
              }
            >
              {copy.footer.blurb}
            </p>
          </div>

          <div>
            <h2
              className={
                isUr
                  ? "text-[13px] font-semibold text-sunrise"
                  : "font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sunrise"
              }
            >
              {copy.footer.orderHeading}
            </h2>
            <ul className="mt-4 space-y-4">
              {SHOP.contacts.map((contact) => (
                <li key={contact.tel}>
                  <p
                    className={
                      isUr
                        ? "text-[13px] text-muted-light"
                        : "font-mono text-[11px] uppercase tracking-[0.1em] text-muted-light"
                    }
                  >
                    {isUr
                      ? copy.footer.roles[
                          contact.roleKey as keyof typeof copy.footer.roles
                        ]
                      : contact.role}
                  </p>
                  <a
                    href={`tel:${contact.tel}`}
                    className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-md font-mono text-base font-semibold tabular-nums text-cream transition-colors hover:text-sunrise"
                    dir="ltr"
                  >
                    <PhoneIcon className="h-4 w-4 text-sunrise" />
                    {contact.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className={
                isUr
                  ? "text-[13px] font-semibold text-sunrise"
                  : "font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-sunrise"
              }
            >
              {copy.footer.findHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-sunrise" />
                <span
                  className={
                    isUr ? "text-muted-light leading-loose" : "text-muted-light"
                  }
                >
                  {copy.footer.address}
                </span>
              </li>
              <li>
                <a
                  href={heroWhatsAppLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-md font-medium text-cream transition-colors hover:text-sunrise"
                >
                  <WhatsAppIcon className="h-5 w-5 text-sunrise" />
                  {copy.footer.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={facebookHref}
                  target="_blank"
                  rel={facebookVerified ? "noopener noreferrer me" : "noopener noreferrer"}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-md font-medium text-cream transition-colors hover:text-sunrise"
                  data-facebook-verified={facebookVerified ? "true" : "false"}
                >
                  <FacebookIcon className="h-5 w-5 text-sunrise" />
                  {facebookVerified
                    ? copy.footer.facebookPage
                    : copy.footer.facebookFind}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={
            isUr
              ? "mt-10 flex flex-col gap-2 border-t border-cream/15 pt-5 text-[12px] text-muted-light sm:flex-row sm:items-center sm:justify-between"
              : "mt-10 flex flex-col gap-2 border-t border-cream/15 pt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-light sm:flex-row sm:items-center sm:justify-between"
          }
        >
          <p>{copy.footer.copyright}</p>
          <p>{copy.footer.prices}</p>
        </div>
      </div>
    </footer>
  );
}

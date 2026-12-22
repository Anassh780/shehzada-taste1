"use client";

import { SHOP } from "@/data/menu";
import { EnamelPlate, MapPinIcon, PhoneIcon } from "./Decor";
import { useLang } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function FindUs() {
  const primary = SHOP.contacts[0];
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  return (
    <section id="find-us" className="bg-cream py-14 text-indigo sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="relative pb-4">
            <div className="rounded-lg border-2 border-indigo-deep bg-indigo p-2 shadow-paper">
              <div className="overflow-hidden rounded-md border border-cream/40">
                <Photo
                  src="/generated/lari-adda-960.webp"
                  srcSet="/generated/lari-adda-640.webp 640w, /generated/lari-adda-960.webp 960w, /generated/lari-adda-1280.webp 1280w"
                  sizes="(min-width: 1024px) 560px, 92vw"
                  alt={copy.findUs.photoAlt}
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full"
                />
              </div>
            </div>
            <EnamelPlate className="absolute bottom-0 left-1/2 -translate-x-1/2">
              {copy.findUs.imagePlate}
            </EnamelPlate>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <EnamelPlate tone="indigo">{copy.findUs.plate}</EnamelPlate>
          <h2
            className={
              isUr
                ? "urdu mt-4 text-2xl leading-[1.9] text-indigo-deep sm:text-3xl"
                : "signpaint mt-4 font-display text-3xl text-indigo-deep sm:text-4xl"
            }
          >
            {copy.findUs.heading}
          </h2>
          <div className="mt-5 rounded-lg border-2 border-indigo/15 bg-cream-soft p-5 shadow-paper sm:p-6">
            <p
              className={
                isUr
                  ? "text-[13px] font-semibold text-sunrise-deep"
                  : "font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sunrise-deep"
              }
            >
              {copy.findUs.name}
            </p>
            <p
              className={
                isUr
                  ? "urdu mt-2 text-2xl leading-[1.9] text-indigo-deep sm:text-3xl"
                  : "mt-2 font-display text-2xl leading-snug text-indigo-deep sm:text-3xl"
              }
            >
              {copy.findUs.addressLine1}
              <br />
              {copy.findUs.addressLine2}
            </p>
            <p
              className={
                isUr
                  ? "mt-3 text-base leading-loose text-indigo/80"
                  : "mt-3 text-base text-indigo/80"
              }
            >
              {copy.findUs.body}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={SHOP.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isUr
                    ? "flex h-13 items-center justify-center gap-2 rounded-md bg-sunrise px-5 text-base font-semibold text-indigo-deep transition-colors hover:bg-board-gold"
                    : "flex h-13 items-center justify-center gap-2 rounded-md bg-sunrise px-5 font-display text-sm text-indigo-deep transition-colors hover:bg-board-gold"
                }
              >
                <MapPinIcon className="h-5 w-5" />
                {copy.findUs.maps}
              </a>
              <a
                href={`tel:${primary.tel}`}
                className={
                  isUr
                    ? "flex h-13 items-center justify-center gap-2 rounded-md border-2 border-indigo bg-cream px-5 text-base font-semibold text-indigo transition-colors hover:bg-board-gold"
                    : "flex h-13 items-center justify-center gap-2 rounded-md border-2 border-indigo bg-cream px-5 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-indigo transition-colors hover:bg-board-gold"
                }
              >
                <PhoneIcon className="h-5 w-5" />
                {copy.findUs.call(primary.display)}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

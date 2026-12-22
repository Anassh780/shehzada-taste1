"use client";

import { SHOP, heroWhatsAppLink } from "@/data/menu";
import {
  ArrowDownIcon,
  EnamelPlate,
  PaintedArch,
  TornEdge,
  TruckBorder,
  WhatsAppIcon,
} from "./Decor";
import { useLang } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function Hero() {
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  return (
    <section id="top" className="relative overflow-hidden bg-indigo pt-16">
      <TruckBorder />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-sunrise/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="route-dash pointer-events-none absolute inset-x-0 top-1/2 h-1 opacity-20"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div>
          <Reveal>
            <EnamelPlate tone="indigo">{copy.hero.plate}</EnamelPlate>
          </Reveal>

          <Reveal delay={0.06}>
            <h1
              className={
                isUr
                  ? "urdu mt-5 text-[clamp(2.3rem,8vw,4rem)] leading-[1.6] text-cream"
                  : "signpaint mt-5 font-display text-[clamp(2.5rem,9vw,4.5rem)] leading-[0.98] text-cream"
              }
            >
              {copy.hero.titleFirst}
              <br />
              <span className="text-sunrise">{copy.hero.titleSecond}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p
              lang="ur"
              className="urdu mt-4 text-2xl text-board-gold sm:text-3xl"
            >
              {SHOP.taglineUrdu}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p
              className={
                isUr
                  ? "mt-5 max-w-[52ch] text-base leading-loose text-muted-light sm:text-lg"
                  : "mt-5 max-w-[52ch] text-base leading-relaxed text-muted-light sm:text-lg"
              }
            >
              {copy.hero.paragraph}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={heroWhatsAppLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isUr
                    ? "flex h-14 items-center justify-center gap-2.5 rounded-md bg-mint px-6 text-base font-semibold text-cream shadow-paper transition-colors hover:bg-mint-deep"
                    : "flex h-14 items-center justify-center gap-2.5 rounded-md bg-mint px-6 font-display text-sm text-cream shadow-paper transition-colors hover:bg-mint-deep sm:text-base"
                }
              >
                <WhatsAppIcon className="h-5 w-5" />
                {copy.hero.orderWhatsApp}
              </a>
              <a
                href="#board"
                className={
                  isUr
                    ? "flex h-14 items-center justify-center gap-2.5 rounded-md border-2 border-cream/40 px-6 text-base font-semibold text-cream transition-colors hover:border-sunrise hover:text-sunrise"
                    : "flex h-14 items-center justify-center gap-2.5 rounded-md border-2 border-cream/40 px-6 font-display text-sm text-cream transition-colors hover:border-sunrise hover:text-sunrise sm:text-base"
                }
              >
                {copy.hero.seeMenu}
                <ArrowDownIcon className="h-5 w-5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <ul
              className={
                isUr
                  ? "mt-7 flex flex-wrap gap-2 text-[13px] font-medium text-muted-light"
                  : "mt-7 flex flex-wrap gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-light"
              }
            >
              <li className="rounded-full border border-cream/25 px-3 py-1.5">
                {copy.hero.badgeDelivery}
              </li>
              <li className="rounded-full border border-cream/25 px-3 py-1.5">
                {copy.hero.badgeBreakfast}
              </li>
              <li className="rounded-full border border-cream/25 px-3 py-1.5">
                {isUr ? "مین روڈ، لاری اڈہ، فروکہ" : SHOP.addressLine}
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative mx-auto w-full max-w-md pb-6 pt-6 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 flex justify-center gap-6"
            >
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className="animate-steam block h-8 w-1.5 rounded-full bg-cream/50"
                  style={{ animationDelay: `${index * 0.5}s` }}
                />
              ))}
            </div>

            <div>
              <PaintedArch>
                <Photo
                  src="/generated/hero-feast-800.webp"
                  srcSet="/generated/hero-feast-480.webp 480w, /generated/hero-feast-800.webp 800w, /generated/hero-feast-1110.webp 1110w"
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 448px, 92vw"
                  alt={copy.hero.imageAlt}
                  width={1110}
                  height={832}
                  priority
                  className="aspect-[4/3] w-full"
                />
              </PaintedArch>
              <EnamelPlate className="absolute -bottom-0 left-1/2 -translate-x-1/2">
                {copy.hero.plateBadge}
              </EnamelPlate>
            </div>
          </div>
        </Reveal>
      </div>

      <TornEdge className="mt-12" fill="var(--color-indigo-deep)" />
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { EnamelPlate, TornEdge } from "./Decor";
import { useLang } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

function RiderGlyph() {
  return (
    <svg
      viewBox="0 0 96 68"
      className="h-16 w-[92px] drop-shadow-[0_8px_10px_rgba(9,5,34,0.5)] sm:h-20 sm:w-[116px]"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="51"
        r="10"
        fill="var(--color-indigo-deep)"
        stroke="var(--color-cream)"
        strokeWidth="4"
      />
      <circle cx="68" cy="51" r="10" fill="var(--color-indigo-deep)" stroke="var(--color-cream)" strokeWidth="4" />
      <circle cx="20" cy="51" r="2.6" fill="var(--color-sunrise)" />
      <circle cx="68" cy="51" r="2.6" fill="var(--color-sunrise)" />
      <path
        d="M20 51 L34 31 H56 L68 51"
        fill="none"
        stroke="var(--color-cream)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="34" y="24" width="22" height="7" rx="3" fill="var(--color-sunrise)" />
      <path
        d="M62 26 L68 26 L70 37"
        fill="none"
        stroke="var(--color-cream)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="47" cy="13" r="6.5" fill="var(--color-cream)" />
      <path
        d="M38 34 L43 18 L55 21 L57 34 Z"
        fill="var(--color-chilli)"
        stroke="var(--color-cream)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M54 23 L62 25"
        fill="none"
        stroke="var(--color-cream)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect
        x="8"
        y="16"
        width="25"
        height="25"
        rx="5"
        fill="var(--color-sunrise)"
        stroke="var(--color-cream)"
        strokeWidth="2.4"
      />
      <circle cx="20.5" cy="28.5" r="4" fill="var(--color-cream)" />
      <circle cx="20.5" cy="28.5" r="1.6" fill="var(--color-chilli)" />
      <path
        d="M20.5 21.5v2M20.5 33.5v2M13.5 28.5h2M25.5 28.5h2"
        stroke="var(--color-cream)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DeliveryRoute() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const riderRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const update = () => setTrackWidth(node.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const rider = riderRef.current;
    if (!section || !rider || reduceMotion) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (viewport - rect.top) / (rect.height + viewport)),
      );
      const travelled = Math.min(1, Math.max(0, (progress - 0.12) / 0.7));
      const rtl = getComputedStyle(section).direction === "rtl";
      const distance = travelled * Math.max(0, trackWidth - 112);
      rider.style.transform = `translate3d(${(rtl ? -1 : 1) * distance}px, 0, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduceMotion, trackWidth, lang]);

  return (
    <section
      ref={sectionRef}
      id="delivery"
      className="relative overflow-hidden bg-indigo-deep pt-14 text-cream sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <EnamelPlate tone="cream">{copy.delivery.plate}</EnamelPlate>
            <h2
              className={
                isUr
                  ? "urdu mt-4 text-2xl leading-[1.9] text-cream sm:text-3xl"
                  : "signpaint mt-4 font-display text-3xl text-cream sm:text-4xl"
              }
            >
              {copy.delivery.heading}
            </h2>
            <p
              className={
                isUr
                  ? "mt-4 max-w-[50ch] text-base leading-loose text-muted-light sm:text-lg"
                  : "mt-4 max-w-[50ch] text-base leading-relaxed text-muted-light sm:text-lg"
              }
            >
              {copy.delivery.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#burgers"
                className={
                  isUr
                    ? "flex h-13 items-center justify-center rounded-md bg-sunrise px-5 text-base font-semibold text-indigo-deep transition-colors hover:bg-board-gold"
                    : "flex h-13 items-center justify-center rounded-md bg-sunrise px-5 font-display text-sm text-indigo-deep transition-colors hover:bg-board-gold"
                }
              >
                {copy.delivery.cta}
              </a>
              <EnamelPlate tone="indigo" className="h-13 px-5 text-[12px]">
                {copy.delivery.freeBadge}
              </EnamelPlate>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border-2 border-sunrise bg-indigo p-2 shadow-plate">
              <div className="overflow-hidden rounded-md border border-cream/40">
                <Photo
                  src="/generated/delivery-rider-960.webp"
                  srcSet="/generated/delivery-rider-640.webp 640w, /generated/delivery-rider-960.webp 960w, /generated/delivery-rider-1280.webp 1280w"
                  sizes="(min-width: 1024px) 520px, 92vw"
                  alt={copy.delivery.photoAlt}
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full"
                />
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal id="delivery-route" delay={0.08} className="mt-10">
          <div className="rounded-lg border-2 border-cream/10 bg-indigo p-4 sm:p-6">
            <div
              className={
                isUr
                  ? "flex items-center justify-between gap-3 text-[13px] font-semibold text-muted-light"
                  : "flex items-center justify-between gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-light"
              }
            >
              <span>{copy.delivery.from}</span>
              <span className="hidden sm:inline">{copy.delivery.via}</span>
              <span className="text-sunrise">{copy.delivery.to}</span>
            </div>

            <div
              ref={trackRef}
              className="relative mt-4 h-24 sm:h-28"
              role="img"
              aria-label={copy.delivery.routeAria}
            >
              <div
                aria-hidden="true"
                className="route-dash absolute inset-x-3 top-1/2 h-1.5 -translate-y-1/2"
              />
              <span
                aria-hidden="true"
                className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-4 border-sunrise bg-indigo-deep"
              />
              <span
                aria-hidden="true"
                className="absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-4 border-cream bg-indigo-deep"
              />
              <div
                ref={riderRef}
                className="flip-x absolute start-3 top-1/2 -translate-y-[72%] will-change-transform"
              >
                <RiderGlyph />
              </div>
            </div>

            <p
              className={
                isUr
                  ? "mt-2 text-[13px] text-muted-light"
                  : "mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-light"
              }
            >
              {copy.delivery.hint}
            </p>
          </div>
        </Reveal>
      </div>

      <TornEdge className="mt-14" fill="var(--color-cream)" />
    </section>
  );
}

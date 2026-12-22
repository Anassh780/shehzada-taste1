"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { BREAKFAST_DISHES, breakfastAskLink } from "@/data/menu";
import { EnamelPlate, TornEdge, WhatsAppIcon } from "./Decor";
import { useLang } from "./LanguageProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

const STEP = 360 / BREAKFAST_DISHES.length;

function medallionPosition(index: number) {
  const angle = (index * STEP * Math.PI) / 180;
  return {
    left: `${50 + 38 * Math.sin(angle)}%`,
    top: `${50 - 38 * Math.cos(angle)}%`,
  };
}

export function ThaliStop() {
  const [active, setActive] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const reduceMotion = useReducedMotion();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const dish = BREAKFAST_DISHES[active];

  useEffect(() => {
    if (userLocked || reduceMotion) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % BREAKFAST_DISHES.length),
      4200,
    );
    return () => window.clearInterval(timer);
  }, [userLocked, reduceMotion]);

  const select = (index: number) => {
    setActive(index);
    setUserLocked(true);
  };

  return (
    <section
      id="breakfast"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F7A83C_0%,var(--color-sunrise)_100%)] pt-14 text-indigo sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <EnamelPlate tone="cream">{copy.breakfast.plate}</EnamelPlate>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2
              className={
                isUr
                  ? "urdu text-3xl leading-[1.9] text-indigo-deep sm:text-4xl"
                  : "signpaint font-display text-3xl text-indigo-deep sm:text-4xl"
              }
            >
              {isUr ? "ناشتہ" : "Breakfast"}
            </h2>
            {!isUr && (
              <p
                lang="ur"
                className="urdu text-2xl text-indigo-deep sm:text-3xl"
              >
                صبح کا ناشتہ
              </p>
            )}
          </div>
          <p
            className={
              isUr
                ? "mt-3 max-w-[52ch] text-base leading-relaxed text-indigo/80"
                : "mt-3 max-w-[52ch] text-base font-medium text-indigo/80"
            }
          >
            {copy.breakfast.intro}
          </p>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="relative mx-auto aspect-square w-[min(88vw,420px)]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border-[10px] border-cream bg-[#F9E9C8] shadow-paper"
              />
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full border-2 border-dashed border-indigo/25"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  transform: `rotate(${active * STEP}deg)`,
                  transition: reduceMotion
                    ? "none"
                    : "transform 650ms cubic-bezier(0.34, 1.32, 0.64, 1)",
                }}
              >
                <span className="absolute left-1/2 top-[4%] -translate-x-1/2 text-indigo">
                  <svg viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor">
                    <path d="M10 18 3 6h14z" />
                  </svg>
                </span>
              </div>

              <div className="absolute left-1/2 top-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-indigo-deep text-center shadow-plate">
                <img
                  src="/images/logo-shahzada.webp"
                  alt=""
                  width={56}
                  height={56}
                  className="h-12 w-12 rounded-full sm:h-14 sm:w-14"
                />
                <span
                  lang="ur"
                  className="urdu mt-1 px-2 text-[13px] leading-tight text-board-gold"
                >
                  صبح کا ناشتہ
                </span>
              </div>

              {BREAKFAST_DISHES.map((entry, index) => {
                const position = medallionPosition(index);
                const isActive = index === active;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => select(index)}
                    aria-pressed={isActive}
                    aria-label={copy.breakfast.thaliAria(
                      isUr ? entry.urdu : entry.name,
                    )}
                    className={`absolute z-10 h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 transition-all duration-300 ${
                      isActive
                        ? "z-20 scale-110 border-cream ring-4 ring-indigo"
                        : "border-cream opacity-90 hover:scale-105 hover:opacity-100"
                    }`}
                    style={position}
                  >
                    <Photo
                      src={entry.image.src}
                      alt={entry.image.alt}
                      width={entry.image.width}
                      height={entry.image.height}
                      className="h-full w-full"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-lg border-2 border-indigo/10 bg-cream p-6 shadow-paper sm:p-8">
              <p
                className={
                  isUr
                    ? "text-[13px] font-semibold text-sunrise-deep"
                    : "font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sunrise-deep"
                }
              >
                {copy.breakfast.nowOnThali(
                  active + 1,
                  BREAKFAST_DISHES.length,
                )}
              </p>
              <p
                lang="ur"
                className="urdu mt-3 text-4xl text-indigo-deep sm:text-5xl"
              >
                {dish.urdu}
              </p>
              {!isUr && (
                <h3 className="mt-2 font-display text-2xl text-indigo">
                  {dish.name}
                </h3>
              )}
              <p
                className={
                  isUr
                    ? "mt-1 text-base text-muted-dark"
                    : "mt-1 font-mono text-[12px] uppercase tracking-[0.12em] text-muted-dark"
                }
              >
                {isUr ? dish.glossUr : dish.gloss}
              </p>
              <p
                className={
                  isUr
                    ? "mt-4 text-base leading-loose text-indigo/80"
                    : "mt-4 text-base leading-relaxed text-indigo/80"
                }
              >
                {isUr ? dish.noteUr : dish.note}
              </p>
              <a
                href={breakfastAskLink(dish, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isUr
                    ? "mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-md bg-mint px-5 text-base font-semibold text-cream transition-colors hover:bg-mint-deep sm:w-auto"
                    : "mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-md bg-mint px-5 font-display text-sm text-cream transition-colors hover:bg-mint-deep sm:w-auto"
                }
              >
                <WhatsAppIcon className="h-5 w-5" />
                {copy.breakfast.ask}
              </a>
              <p
                className={
                  isUr
                    ? "mt-3 text-[13px] text-muted-dark"
                    : "mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-dark"
                }
              >
                {copy.breakfast.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <TornEdge className="mt-14" fill="var(--color-cream)" />
    </section>
  );
}

"use client";

import type { BoardStop } from "@/data/menu";
import { ArrowRightIcon, EnamelPlate } from "./Decor";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Reveal";

function FlipRow({ stop }: { stop: BoardStop }) {
  const { lang } = useLang();
  const isUr = lang === "ur";

  return (
    <a
      href={stop.target}
      className="group flex items-center gap-3 rounded-md border-2 border-cream/10 bg-board-raised px-4 py-4 shadow-plate transition-colors hover:border-sunrise/70 sm:gap-5 sm:px-6"
    >
      <EnamelPlate className="shrink-0">{stop.number}</EnamelPlate>

      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span
            className={
              isUr
                ? "urdu text-xl leading-[1.9] text-cream sm:text-2xl"
                : "font-display text-lg leading-snug text-cream sm:text-xl"
            }
          >
            {isUr ? stop.nameUr : stop.name}
          </span>
          {!isUr && stop.urdu && (
            <span lang="ur" className="urdu text-lg text-board-gold sm:text-xl">
              {stop.urdu}
            </span>
          )}
        </span>
        <span
          className={
            isUr
              ? "mt-1 block text-start text-[14px] leading-relaxed text-muted-light"
              : "mt-1.5 block font-mono text-[12px] uppercase tracking-[0.08em] text-muted-light"
          }
        >
          {isUr ? stop.lineUr : stop.line}
        </span>
      </span>

      <span
        className={
          isUr
            ? "hidden shrink-0 text-[13px] text-sunrise sm:block"
            : "hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-sunrise sm:block"
        }
      >
        {isUr ? stop.metaUr : stop.meta}
      </span>
      <ArrowRightIcon className="flip-x h-5 w-5 shrink-0 text-sunrise transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </a>
  );
}

export function DepartureBoard({ stops }: { stops: BoardStop[] }) {
  const { lang, copy } = useLang();
  const isUr = lang === "ur";

  return (
    <section id="board" className="relative bg-indigo-deep py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p
              className={
                isUr
                  ? "flex items-center gap-2 text-[14px] font-semibold text-sunrise"
                  : "flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-sunrise"
              }
            >
              <span className="animate-blink inline-block h-2 w-2 rounded-full bg-sunrise" />
              {copy.board.eyebrow}
            </p>
            <h2
              className={
                isUr
                  ? "urdu mt-3 text-2xl leading-[1.9] text-cream sm:text-3xl"
                  : "signpaint mt-3 font-display text-3xl text-cream sm:text-4xl"
              }
            >
              {copy.board.heading}
            </h2>
          </div>
          <p
            className={
              isUr
                ? "text-[13px] text-muted-light"
                : "font-mono text-[12px] uppercase tracking-[0.12em] text-muted-light"
            }
          >
            {copy.board.route}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-8 rounded-lg border-2 border-cream/10 bg-indigo p-3 shadow-plate sm:p-5"
            role="list"
            aria-label={copy.board.listAria}
          >
            <div className="flex flex-col gap-3" role="presentation">
              {stops.map((stop) => (
                <div role="listitem" key={stop.id}>
                  <FlipRow stop={stop} />
                </div>
              ))}
            </div>
          </div>

          <p
            className={
              isUr
                ? "mt-4 text-center text-[13px] text-muted-light"
                : "mt-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted-light"
            }
          >
            {copy.board.hint}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

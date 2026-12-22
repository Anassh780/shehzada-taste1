"use client";

import { formatRs, heroWhatsAppLink, itemName, itemNote } from "@/data/menu";
import { EnamelPlate } from "./Decor";
import { ItemCounter } from "./ItemCounter";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function TicketStop() {
  const { items } = useOrder();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const fastFood = items.filter((item) => item.stop === "burgers");

  return (
    <section id="burgers" className="bg-cream py-14 text-indigo sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <EnamelPlate tone="indigo">{copy.burgers.plate}</EnamelPlate>
          <h2
            className={
              isUr
                ? "urdu mt-4 text-2xl leading-[1.9] text-indigo-deep sm:text-3xl"
                : "signpaint mt-4 font-display text-3xl text-indigo-deep sm:text-4xl"
            }
          >
            {copy.burgers.heading}
          </h2>
          <p
            className={
              isUr
                ? "mt-3 max-w-[52ch] text-base leading-relaxed text-indigo/80"
                : "mt-3 max-w-[52ch] text-base font-medium text-indigo/80"
            }
          >
            {copy.burgers.intro}
          </p>
        </Reveal>

        {fastFood.length === 0 ? (
          <p className="mt-9 rounded-md border-2 border-dashed border-indigo/25 bg-cream-soft p-5 text-base font-medium text-indigo/80">
            {copy.burgers.empty}{" "}
            <a
              href={heroWhatsAppLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-chilli-deep underline decoration-2 underline-offset-2"
            >
              {copy.burgers.askMenu}
            </a>
            .
          </p>
        ) : (
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {fastFood.map((item, index) => {
              const note = itemNote(item, lang);
              return (
                <Reveal key={item.id} delay={Math.min(index * 0.04, 0.2)}>
                  <article className="flex overflow-hidden rounded-md border-2 border-indigo/15 bg-cream-soft shadow-paper">
                    <div className="flex w-11 shrink-0 flex-col items-center justify-center border-e-2 border-dashed border-indigo/25 bg-chilli px-1 py-4 text-cream sm:w-13">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] [writing-mode:vertical-rl]">
                        {item.itemCode}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-wrap items-center justify-between gap-3 px-4 py-4">
                      <div className="min-w-0">
                        <h3
                          className={
                            isUr
                              ? "urdu text-lg leading-[1.8] text-indigo"
                              : "font-display text-[15px] leading-snug text-indigo sm:text-base"
                          }
                        >
                          {itemName(item, lang)}
                        </h3>
                        {note && (
                          <p className="mt-0.5 text-[12px] text-muted-dark">
                            {note}
                          </p>
                        )}
                        <p
                          className={
                            isUr
                              ? "mt-1.5 text-base font-semibold tabular-nums text-chilli-deep"
                              : "mt-1.5 font-mono text-lg font-semibold tabular-nums text-chilli-deep"
                          }
                        >
                          {formatRs(item.price, lang)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        {item.image && (
                          <Photo
                            src={item.image.src}
                            alt={item.image.alt}
                            width={item.image.width}
                            height={item.image.height}
                            className="hidden h-16 w-16 shrink-0 rounded-full border-2 border-sunrise sm:block"
                          />
                        )}
                        <ItemCounter item={item} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

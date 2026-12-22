"use client";

import { formatRs, heroWhatsAppLink, itemName, itemNote } from "@/data/menu";
import { EnamelPlate } from "./Decor";
import { ItemCounter } from "./ItemCounter";
import { useLang } from "./LanguageProvider";
import { useOrder } from "./OrderProvider";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

export function RiceStop() {
  const { items } = useOrder();
  const { lang, copy } = useLang();
  const isUr = lang === "ur";
  const rice = items.filter((item) => item.stop === "rice");

  return (
    <section id="rice" className="bg-mint py-14 text-cream sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <EnamelPlate tone="cream">{copy.rice.plate}</EnamelPlate>
          <h2
            className={
              isUr
                ? "urdu mt-4 text-2xl leading-[1.9] text-cream sm:text-3xl"
                : "signpaint mt-4 font-display text-3xl text-cream sm:text-4xl"
            }
          >
            {copy.rice.heading}
          </h2>
          <p
            className={
              isUr
                ? "mt-3 max-w-[52ch] text-base leading-relaxed text-cream/85"
                : "mt-3 max-w-[52ch] text-base font-medium text-cream/85"
            }
          >
            {copy.rice.intro}
          </p>
        </Reveal>

        {rice.length === 0 ? (
          <p className="mt-9 rounded-lg border-2 border-dashed border-cream/40 bg-mint-deep/40 p-5 text-base font-medium text-cream">
            {copy.rice.empty}{" "}
            <a
              href={heroWhatsAppLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cream underline decoration-sunrise decoration-2 underline-offset-2"
            >
              {copy.rice.askMenu}
            </a>
            .
          </p>
        ) : (
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {rice.map((item, index) => {
              const note = itemNote(item, lang);
              return (
                <Reveal key={item.id} delay={Math.min(index * 0.05, 0.2)}>
                  <article className="flex items-center gap-4 rounded-lg border-2 border-indigo-deep/10 bg-cream p-4 text-indigo shadow-paper">
                    {item.image && (
                      <Photo
                        src={item.image.src}
                        alt={item.image.alt}
                        width={item.image.width}
                        height={item.image.height}
                        className="h-20 w-20 shrink-0 rounded-full border-[3px] border-sunrise"
                      />
                    )}
                    <div className="min-w-0 flex-1">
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
                    <ItemCounter item={item} />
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

"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarClock, Sparkles } from "lucide-react";
import { RESEARCH_CATALOG, formatDoses, formatRub, lowestPrice } from "@/lib/catalog";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";

export function ResearchProducts() {
  const { language } = useLanguage();
  const t = translations[language].research;
  const portfolio = translations[language].portfolio;

  return (
    <section id="upcoming" className="relative px-6 pt-16 pb-8 md:pt-24 md:pb-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-sm tracking-wide text-neutral-500">
            {t.eyebrow}
          </span>
          <h2 className="mt-5 text-4xl font-light tracking-tight text-neutral-900 sm:text-5xl">
            {t.headingPlain}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-neutral-900 to-cyan-600">
              {t.headingHighlight}
            </span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-500">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_CATALOG.map((product) => {
            if (product.line !== "research") return null;
            const info = t.products[product.translationKey];
            const packs = product.strengths
              .map((s) => formatDoses(s.doses ?? 0, language))
              .join(" · ");
            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white/70 backdrop-blur-sm"
              >
                <div className="relative aspect-[3/2] bg-neutral-50">
                  <Image
                    src={product.image}
                    alt={`${info.title} ${info.subtitle}`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-teal-700 shadow-sm backdrop-blur">
                    <Sparkles className="size-3.5" />
                    {t.comingSoon}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div>
                    <h3 className="text-2xl font-light tracking-tight text-neutral-900">
                      {info.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-neutral-400">{info.subtitle}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-neutral-500">{info.description}</p>

                  <div className="mt-auto border-t border-neutral-100 pt-4 text-xs tracking-wide text-neutral-400 uppercase">
                    {t.packsLabel}{" "}
                    <span className="font-medium text-neutral-700 normal-case">{packs}</span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-lg font-medium text-neutral-900">
                      {portfolio.fromPrice.replace("{price}", formatRub(lowestPrice(product)))}
                    </p>
                    <Link
                      href={`/checkout?product=${product.id}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(13,148,136,0.25)] transition hover:from-teal-400 hover:to-cyan-400"
                    >
                      <CalendarClock className="size-4" />
                      {t.prebook}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

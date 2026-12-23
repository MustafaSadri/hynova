// Products that can be bought on the site, with their strengths and prices
// in Russian rubles.
//
// PROTOTYPE PRICES: every `priceRub` below is a placeholder chosen for the
// investor demo, not a real price. Replace them before taking real orders.

import { translations } from "@/lib/translations";

export type ResearchKey = keyof (typeof translations)["en"]["research"]["products"];

export type ProductId =
  | "retatrutide-pen"
  | "retatrutide-vial"
  | "orforglipron"
  | "epitalon"
  | "ghk-cu"
  | "klow"
  | "kpv"
  | "mots-c"
  | "selank"
  | "semax"
  | "sermorelin"
  | "tb-500"
  | "tesamorelin";

/**
 * One buyable option of a product. Main products are sold by strength
 * (`mg`); research peptides are sold by pack size (`doses`), with no mg shown.
 */
export interface CatalogStrength {
  /** Milligrams per dose, as a string so "2.5" keeps its exact spelling. */
  mg?: string;
  /** Number of doses in the pack. */
  doses?: number;
  priceRub: number;
}

export type CatalogProduct =
  | {
      id: ProductId;
      line: "main";
      /** Key into translations.portfolio.products for title/subtitle/alt. */
      translationKey: "retatrutidePen" | "retatrutideVial" | "orforglipron";
      image: string;
      /** Pens hold several doses, shown as "<mg> × <n>". */
      dosesPerUnit?: number;
      strengths: CatalogStrength[];
    }
  | {
      id: ProductId;
      line: "research";
      /** Key into translations.research.products for subtitle/description. */
      translationKey: ResearchKey;
      image: string;
      dosesPerUnit?: undefined;
      strengths: CatalogStrength[];
    };

export const CATALOG: CatalogProduct[] = [
  {
    id: "retatrutide-pen",
    line: "main",
    translationKey: "retatrutidePen",
    image: "/products/retatrutide-pen-v2.jpg",
    dosesPerUnit: 4,
    strengths: [
      { mg: "2.5", priceRub: 18900 },
      { mg: "5", priceRub: 24900 },
      { mg: "10", priceRub: 32900 },
    ],
  },
  {
    id: "retatrutide-vial",
    line: "main",
    translationKey: "retatrutideVial",
    image: "/products/retatrutide-vial-v2.jpg",
    strengths: [
      { mg: "10", priceRub: 14900 },
      { mg: "20", priceRub: 22900 },
      { mg: "40", priceRub: 38900 },
      { mg: "60", priceRub: 52900 },
    ],
  },
  {
    id: "orforglipron",
    line: "main",
    translationKey: "orforglipron",
    image: "/products/orforglipron-tablets.png",
    strengths: [
      { mg: "0.8", priceRub: 9900 },
      { mg: "2.5", priceRub: 12900 },
      { mg: "5.5", priceRub: 15900 },
      { mg: "9", priceRub: 18900 },
      { mg: "14.5", priceRub: 22900 },
    ],
  },
];


// Research peptides — sold in packs of 10, 20 or 30 doses (no mg shown).
// PROTOTYPE PRICES AND DOSE COUNTS: placeholders, not real values.
const RESEARCH_DOSES = [10, 20, 30];

function research(id: ProductId, key: ResearchKey, prices: number[]): CatalogProduct {
  return {
    id,
    line: "research",
    translationKey: key,
    image: `/products/research/${id}.jpg`,
    strengths: RESEARCH_DOSES.map((doses, i) => ({ doses, priceRub: prices[i] })),
  };
}

export const RESEARCH_CATALOG: CatalogProduct[] = [
  research("epitalon", "epitalon", [6900, 12900, 17900]),
  research("ghk-cu", "ghkCu", [7900, 14500, 19900]),
  research("klow", "klow", [12900, 23900, 33900]),
  research("kpv", "kpv", [6500, 11900, 16900]),
  research("mots-c", "motsC", [9900, 18500, 25900]),
  research("selank", "selank", [5900, 10900, 15500]),
  research("semax", "semax", [5900, 10900, 15500]),
  research("sermorelin", "sermorelin", [8900, 16500, 22900]),
  research("tb-500", "tb500", [9500, 17500, 24500]),
  research("tesamorelin", "tesamorelin", [11900, 21900, 30900]),
];

export function findProduct(id: string | undefined): CatalogProduct | undefined {
  return [...CATALOG, ...RESEARCH_CATALOG].find((p) => p.id === id);
}

/** Title, subtitle and image alt text for any product, in the given language. */
export function productInfo(
  product: CatalogProduct,
  language: "en" | "ru",
): { title: string; subtitle: string; alt: string } {
  const t = translations[language];
  if (product.line === "main") return t.portfolio.products[product.translationKey];
  const r = t.research.products[product.translationKey];
  return { title: r.title, subtitle: r.subtitle, alt: `${r.title} ${r.subtitle}` };
}

/** "10 doses" / "10 доз", with Russian plural forms. */
export function formatDoses(n: number, language: "en" | "ru"): string {
  if (language === "en") return `${n} ${n === 1 ? "dose" : "doses"}`;
  const mod10 = n % 10;
  const mod100 = n % 100;
  const word =
    mod10 === 1 && mod100 !== 11
      ? "доза"
      : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)
        ? "дозы"
        : "доз";
  return `${n} ${word}`;
}

export function formatRub(amount: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** "2.5 mg × 4" in English, "2,5 мг × 4" in Russian. */
export function formatStrength(
  product: CatalogProduct,
  strength: CatalogStrength,
  language: "en" | "ru",
): string {
  if (strength.doses !== undefined) return formatDoses(strength.doses, language);
  const raw = strength.mg ?? "";
  const mg = language === "ru" ? raw.replace(".", ",") : raw;
  const unit = language === "ru" ? "мг" : "mg";
  return product.dosesPerUnit
    ? `${mg} ${unit} × ${product.dosesPerUnit}`
    : `${mg} ${unit}`;
}

export function lowestPrice(product: CatalogProduct): number {
  return Math.min(...product.strengths.map((s) => s.priceRub));
}

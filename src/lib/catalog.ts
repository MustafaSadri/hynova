// Products that can be bought on the site, with their strengths and prices
// in Russian rubles.
//
// PROTOTYPE PRICES: every `priceRub` below is a placeholder chosen for the
// investor demo, not a real price. Replace them before taking real orders.

export type ProductId = "retatrutide-pen" | "retatrutide-vial" | "orforglipron";

export interface CatalogStrength {
  /** Milligrams per dose, as a string so "2.5" keeps its exact spelling. */
  mg: string;
  priceRub: number;
}

export interface CatalogProduct {
  id: ProductId;
  /** Key into translations.portfolio.products for title/subtitle/alt. */
  translationKey: "retatrutidePen" | "retatrutideVial" | "orforglipron";
  image: string;
  /** Pens hold several doses, shown as "<mg> × <n>". */
  dosesPerUnit?: number;
  strengths: CatalogStrength[];
}

export const CATALOG: CatalogProduct[] = [
  {
    id: "retatrutide-pen",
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

export function findProduct(id: string | undefined): CatalogProduct | undefined {
  return CATALOG.find((p) => p.id === id);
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
  const mg = language === "ru" ? strength.mg.replace(".", ",") : strength.mg;
  const unit = language === "ru" ? "мг" : "mg";
  return product.dosesPerUnit
    ? `${mg} ${unit} × ${product.dosesPerUnit}`
    : `${mg} ${unit}`;
}

export function lowestPrice(product: CatalogProduct): number {
  return Math.min(...product.strengths.map((s) => s.priceRub));
}

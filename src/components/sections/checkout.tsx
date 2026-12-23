"use client";

// PROTOTYPE CHECKOUT — no payment provider is connected yet. Nothing on this
// page is sent to a server: the order, the card details and the bank
// confirmation step are all simulated in the browser so the flow can be
// demonstrated. When a real gateway is connected, the card form here is
// replaced by the provider's own hosted payment page or widget — card
// numbers must never be collected by our own code.

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Info,
  Loader2,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { translations } from "@/lib/translations";
import {
  findProduct,
  productInfo,
  formatRub,
  formatStrength,
  type CatalogProduct,
} from "@/lib/catalog";

const EXPRESS_PRICE_RUB = 990;
const MAX_QTY = 10;

type Delivery = "standard" | "express";
type Payment = "cod" | "card";
type Stage = "form" | "processing" | "3ds" | "success";
type CardBrand = "mir" | "visa" | "mastercard" | null;

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  street: string;
  apartment: string;
  postalCode: string;
  comment: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  cardholder: string;
}

const EMPTY_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  city: "",
  street: "",
  apartment: "",
  postalCode: "",
  comment: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
  cardholder: "",
};

// A test-range number (all zeros, Luhn-valid) — not a real card.
const SAMPLE = {
  en: {
    fullName: "Ivan Petrov",
    city: "Moscow",
    street: "Tverskaya St, 12",
    comment: "Please call 30 minutes before arrival",
    cardholder: "IVAN PETROV",
  },
  ru: {
    fullName: "Иван Петров",
    city: "Москва",
    street: "ул. Тверская, д. 12",
    comment: "Позвоните за 30 минут до приезда",
    cardholder: "IVAN PETROV",
  },
  shared: {
    phone: "+7 916 123-45-67",
    email: "ivan.petrov@example.com",
    apartment: "45",
    postalCode: "125009",
    cardNumber: "2200 0000 0000 0004",
    expiry: "12/28",
    cvc: "123",
  },
};

// Called only from event handlers after the order is placed, never in render.
function makeOrderNumber() {
  const n = crypto.getRandomValues(new Uint32Array(1))[0] % 900000;
  return `CYN-${100000 + n}`;
}

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function luhnValid(number: string) {
  let sum = 0;
  let double = false;
  for (let i = number.length - 1; i >= 0; i--) {
    let d = Number(number[i]);
    if (double) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}

function detectBrand(cardDigits: string): CardBrand {
  if (/^220[0-4]/.test(cardDigits)) return "mir";
  if (/^4/.test(cardDigits)) return "visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(cardDigits)) return "mastercard";
  return null;
}

function formatCardNumber(value: string) {
  return digits(value).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiry(value: string) {
  const d = digits(value).slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

function expiryValid(value: string) {
  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
}

function MirLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-black italic tracking-tight text-[#0F754E]", className)}
      aria-label="МИР"
    >
      МИР
    </span>
  );
}

function VisaLogo({ className }: { className?: string }) {
  return (
    <span
      className={cn("font-black italic tracking-tight text-[#1A1F71]", className)}
      aria-label="Visa"
    >
      VISA
    </span>
  );
}

function MastercardLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 24" className={cn("h-5 w-auto", className)} aria-label="Mastercard">
      <circle cx="13" cy="12" r="9" fill="#EB001B" />
      <circle cx="25" cy="12" r="9" fill="#F79E1B" />
      <path d="M19 5.3a9 9 0 0 1 0 13.4 9 9 0 0 1 0-13.4z" fill="#FF5F00" />
    </svg>
  );
}

function BrandLogo({ brand, className }: { brand: CardBrand; className?: string }) {
  if (brand === "mir") return <MirLogo className={className} />;
  if (brand === "visa") return <VisaLogo className={className} />;
  if (brand === "mastercard") return <MastercardLogo className={className} />;
  return null;
}

function Card({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-white/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:p-8">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-600">
          {icon}
        </div>
        <h2 className="text-lg font-medium text-neutral-900">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  error,
  className,
  ...props
}: {
  label: string;
  error?: string;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
        {label}
      </span>
      <input
        {...props}
        aria-invalid={!!error}
        className={cn(
          "h-12 w-full rounded-xl border bg-white px-4 text-base text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors focus:border-teal-500",
          error ? "border-red-300" : "border-neutral-200",
        )}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}

function OptionTile({
  selected,
  onSelect,
  icon,
  title,
  body,
  aside,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: ReactNode;
  title: string;
  body: string;
  aside?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors",
        selected
          ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500"
          : "border-neutral-200 bg-white hover:border-neutral-300",
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
          selected ? "border-teal-600" : "border-neutral-300",
        )}
      >
        {selected && <span className="size-2.5 rounded-full bg-teal-600" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-medium text-neutral-900">
            <span className="text-teal-600">{icon}</span>
            {title}
          </span>
          {aside}
        </span>
        <span className="text-sm leading-relaxed text-neutral-500">{body}</span>
      </span>
    </button>
  );
}

function CardPreview({
  number,
  holder,
  expiry,
  brand,
}: {
  number: string;
  holder: string;
  expiry: string;
  brand: CardBrand;
}) {
  const shown = (digits(number) + "•".repeat(16)).slice(0, 16).replace(/(.{4})(?=.)/g, "$1 ");
  return (
    <div className="relative aspect-[1.586] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-800 to-teal-900 p-5 text-white shadow-[0_20px_40px_rgba(15,23,42,0.25)]">
      <div className="absolute -right-16 -top-16 size-48 rounded-full bg-teal-400/20 blur-2xl" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <div className="h-8 w-11 rounded-md bg-gradient-to-br from-amber-200 to-amber-400 opacity-90" />
          <div className="flex h-8 items-center rounded-md bg-white px-2">
            {brand ? (
              <BrandLogo brand={brand} className="text-base" />
            ) : (
              <CreditCard className="size-5 text-neutral-400" />
            )}
          </div>
        </div>
        <p className="font-mono text-lg tracking-[0.15em] sm:text-xl">{shown}</p>
        <div className="flex items-end justify-between gap-4 text-xs uppercase tracking-widest">
          <span className="truncate text-white/80">{holder || "CARDHOLDER"}</span>
          <span className="font-mono text-white/80">{expiry || "MM/YY"}</span>
        </div>
      </div>
    </div>
  );
}

export function Checkout({ productId }: { productId?: string }) {
  const { language } = useLanguage();
  const t = translations[language].checkout;
  const product = findProduct(productId);

  if (!product) {
    return (
      <section className="relative px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <p className="text-base text-neutral-500">{t.productNotFound}</p>
          <Link
            href="/#portfolio"
            className="mt-6 inline-flex h-11 items-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-6 text-sm font-medium text-white"
          >
            {t.goToPortfolio}
          </Link>
        </div>
      </section>
    );
  }

  return <CheckoutForm key={product.id} product={product} t={t} language={language} />;
}

type CheckoutT = (typeof translations)["en" | "ru"]["checkout"];

function CheckoutForm({
  product,
  t: baseT,
  language,
}: {
  product: CatalogProduct;
  t: CheckoutT;
  language: "en" | "ru";
}) {
  const info = productInfo(product, language);
  // Upcoming products are pre-booked: same form, pre-booking wording.
  const prebook = product.line === "research";
  const t = prebook ? { ...baseT, ...baseT.prebook } : baseT;

  const [strengthIndex, setStrengthIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [payment, setPayment] = useState<Payment>("card");
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [stage, setStage] = useState<Stage>("form");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const strength = product.strengths[strengthIndex];
  const subtotal = strength.priceRub * qty;
  const deliveryCost = delivery === "express" ? EXPRESS_PRICE_RUB : 0;
  const total = subtotal + deliveryCost;
  const cardDigits = digits(form.cardNumber);
  const brand = detectBrand(cardDigits);

  function update<K extends keyof FormState>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function fillSample() {
    setForm({ ...SAMPLE.shared, ...SAMPLE[language] });
    setErrors({});
  }

  function validate() {
    const e: Partial<Record<keyof FormState, string>> = {};
    for (const key of ["fullName", "phone", "email", "city", "street", "postalCode"] as const) {
      if (!form[key].trim()) e[key] = t.errRequired;
    }
    const phoneDigits = digits(form.phone);
    if (form.phone.trim() && (phoneDigits.length < 10 || phoneDigits.length > 12)) {
      e.phone = t.errPhone;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = t.errEmail;
    }
    if (payment === "card") {
      if (cardDigits.length < 16 || !luhnValid(cardDigits) || !brand) e.cardNumber = t.errCard;
      if (!expiryValid(form.expiry)) e.expiry = t.errExpiry;
      if (!/^\d{3}$/.test(form.cvc)) e.cvc = t.errCvc;
      if (!form.cardholder.trim()) e.cardholder = t.errRequired;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function complete() {
    setOrderNumber(makeOrderNumber());
    setStage("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (stage !== "form") return;
    if (!validate()) {
      // Bring the first invalid field into view.
      requestAnimationFrame(() => {
        document.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }
    setStage("processing");
    window.setTimeout(() => {
      if (payment === "card") {
        setOtp("");
        setOtpError(false);
        setStage("3ds");
      } else {
        complete();
      }
    }, 1200);
  }

  function confirmOtp(e: FormEvent) {
    e.preventDefault();
    if (!/^\d{4}$/.test(otp)) {
      setOtpError(true);
      return;
    }
    setStage("processing");
    window.setTimeout(complete, 1400);
  }

  const strengthLabel = formatStrength(product, strength, language);
  const maskedPhone = form.phone.replace(/\d(?=(?:\D*\d){4})/g, "•");

  if (stage === "success") {
    return (
      <section className="relative px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-xl">
          <div className="rounded-3xl border border-neutral-200 bg-white/70 p-6 text-center shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-10">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-teal-50">
              <CheckCircle2 className="size-8 text-teal-600" strokeWidth={1.5} />
            </div>
            <h1 className="mt-6 text-2xl font-light tracking-tight text-neutral-900 sm:text-3xl">
              {t.successTitle}
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-neutral-500">
              {payment === "card" ? t.successBodyCard : t.successBodyCod}
            </p>

            <dl className="mt-8 divide-y divide-neutral-100 rounded-2xl border border-neutral-100 bg-neutral-50 text-left text-sm">
              <div className="flex items-baseline justify-between gap-4 p-4">
                <dt className="text-xs uppercase tracking-wide text-neutral-400">{t.orderNumber}</dt>
                <dd className="font-mono font-medium text-neutral-900">{orderNumber}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 p-4">
                <dt className="text-neutral-600">
                  {info.title} · {info.subtitle}
                  <span className="block text-xs text-neutral-400">
                    {strengthLabel} × {qty}
                  </span>
                </dt>
                <dd className="whitespace-nowrap font-medium text-neutral-900">{formatRub(total)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 p-4">
                <dt className="text-xs uppercase tracking-wide text-neutral-400">{t.paymentStatus}</dt>
                <dd
                  className={cn(
                    "text-right font-medium",
                    payment === "card" ? "text-teal-700" : "text-neutral-900",
                  )}
                >
                  {payment === "card"
                    ? t.paidCard.replace("{last4}", cardDigits.slice(-4))
                    : t.payOnDelivery}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 p-4">
                <dt className="text-xs uppercase tracking-wide text-neutral-400">{t.deliverTo}</dt>
                <dd className="text-right text-neutral-900">
                  {form.fullName}
                  <span className="block text-neutral-500">
                    {[form.street, form.apartment, form.city, form.postalCode]
                      .filter((part) => part.trim())
                      .join(", ")}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/#portfolio"
                className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 px-6 text-sm font-medium text-white shadow-[0_8px_20px_rgba(13,148,136,0.25)]"
              >
                {t.continueShopping}
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-full border border-neutral-200 bg-white px-6 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                {t.backHome}
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative px-4 pt-28 pb-24 sm:px-6 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-6xl">
        <Link
          href={prebook ? "/#upcoming" : "/#portfolio"}
          className="inline-flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
        >
          <ArrowLeft className="size-4" />
          {t.back}
        </Link>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-light tracking-tight text-neutral-900 sm:text-5xl">
              {t.headingPlain}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 via-neutral-900 to-cyan-600">
                {t.headingHighlight}
              </span>
            </h1>
            <p className="mt-3 text-base text-neutral-500">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={fillSample}
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-dashed border-teal-300 bg-teal-50/60 px-4 text-sm font-medium text-teal-700 transition-colors hover:bg-teal-50"
          >
            <Zap className="size-4" />
            {t.fillSample}
          </button>
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-800">
          <Info className="mt-0.5 size-4 shrink-0" />
          {t.demoBanner}
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]"
        >
          <div className="flex min-w-0 flex-col gap-6">
            <Card title={t.contactTitle} icon={<ShieldCheck className="size-4" />}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field
                  label={t.fullName}
                  value={form.fullName}
                  onChange={(e) => update("fullName", e.target.value)}
                  autoComplete="name"
                  error={errors.fullName}
                  className="sm:col-span-2"
                />
                <Field
                  label={t.phone}
                  type="tel"
                  inputMode="tel"
                  placeholder="+7 900 000-00-00"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  autoComplete="tel"
                  error={errors.phone}
                />
                <Field
                  label={t.email}
                  type="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  autoComplete="email"
                  error={errors.email}
                />
              </div>
            </Card>

            <Card title={t.deliveryTitle} icon={<Truck className="size-4" />}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
                <Field
                  label={t.city}
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  autoComplete="address-level2"
                  error={errors.city}
                  className="sm:col-span-4"
                />
                <Field
                  label={t.postalCode}
                  inputMode="numeric"
                  value={form.postalCode}
                  onChange={(e) => update("postalCode", digits(e.target.value).slice(0, 6))}
                  autoComplete="postal-code"
                  error={errors.postalCode}
                  className="sm:col-span-2"
                />
                <Field
                  label={t.street}
                  value={form.street}
                  onChange={(e) => update("street", e.target.value)}
                  autoComplete="address-line1"
                  error={errors.street}
                  className="sm:col-span-4"
                />
                <Field
                  label={t.apartment}
                  value={form.apartment}
                  onChange={(e) => update("apartment", e.target.value)}
                  autoComplete="address-line2"
                  className="sm:col-span-2"
                />
                <Field
                  label={t.comment}
                  value={form.comment}
                  onChange={(e) => update("comment", e.target.value)}
                  className="sm:col-span-6"
                />
              </div>

              <p className="mt-6 mb-3 text-xs font-medium uppercase tracking-widest text-neutral-400">
                {t.deliveryMethodTitle}
              </p>
              <div role="radiogroup" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <OptionTile
                  selected={delivery === "standard"}
                  onSelect={() => setDelivery("standard")}
                  icon={<Truck className="size-4" />}
                  title={t.deliveryStandard}
                  body={t.deliveryStandardEta}
                  aside={<span className="text-sm font-medium text-teal-700">{t.free}</span>}
                />
                <OptionTile
                  selected={delivery === "express"}
                  onSelect={() => setDelivery("express")}
                  icon={<Zap className="size-4" />}
                  title={t.deliveryExpress}
                  body={t.deliveryExpressEta}
                  aside={
                    <span className="text-sm font-medium text-neutral-900">
                      {formatRub(EXPRESS_PRICE_RUB)}
                    </span>
                  }
                />
              </div>
            </Card>

            <Card title={t.paymentTitle} icon={<Lock className="size-4" />}>
              <div role="radiogroup" className="flex flex-col gap-3">
                <OptionTile
                  selected={payment === "card"}
                  onSelect={() => setPayment("card")}
                  icon={<CreditCard className="size-4" />}
                  title={t.cardTitle}
                  body={t.cardBody}
                  aside={
                    <span className="flex items-center gap-3">
                      <MirLogo className="text-sm" />
                      <VisaLogo className="text-sm" />
                      <MastercardLogo className="h-4" />
                    </span>
                  }
                />
                <OptionTile
                  selected={payment === "cod"}
                  onSelect={() => setPayment("cod")}
                  icon={<Banknote className="size-4" />}
                  title={t.codTitle}
                  body={t.codBody}
                />
              </div>

              {payment === "card" && (
                <div className="mt-6 grid grid-cols-1 items-start gap-6 border-t border-neutral-100 pt-6 md:grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto]">
                  <div className="grid grid-cols-2 gap-4">
                    <label className="col-span-2 flex flex-col gap-1.5">
                      <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                        {t.cardNumber}
                      </span>
                      <span className="relative">
                        <input
                          inputMode="numeric"
                          autoComplete="cc-number"
                          placeholder="0000 0000 0000 0000"
                          value={form.cardNumber}
                          onChange={(e) => update("cardNumber", formatCardNumber(e.target.value))}
                          aria-invalid={!!errors.cardNumber}
                          className={cn(
                            "h-12 w-full rounded-xl border bg-white px-4 pr-20 font-mono text-base tracking-wide text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors focus:border-teal-500",
                            errors.cardNumber ? "border-red-300" : "border-neutral-200",
                          )}
                        />
                        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                          <BrandLogo brand={brand} className="text-sm" />
                        </span>
                      </span>
                      {errors.cardNumber && (
                        <span className="text-xs text-red-600">{errors.cardNumber}</span>
                      )}
                    </label>
                    <Field
                      label={t.expiry}
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) => update("expiry", formatExpiry(e.target.value))}
                      error={errors.expiry}
                    />
                    <Field
                      label={t.cvc}
                      type="password"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      placeholder="•••"
                      value={form.cvc}
                      onChange={(e) => update("cvc", digits(e.target.value).slice(0, 3))}
                      error={errors.cvc}
                    />
                    <Field
                      label={t.cardholder}
                      autoComplete="cc-name"
                      placeholder="IVAN PETROV"
                      value={form.cardholder}
                      onChange={(e) =>
                        update("cardholder", e.target.value.toUpperCase().replace(/[^A-Z\s-]/g, ""))
                      }
                      error={errors.cardholder}
                      className="col-span-2"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-3 md:w-72 lg:w-auto xl:w-72">
                    <CardPreview
                      number={form.cardNumber}
                      holder={form.cardholder}
                      expiry={form.expiry}
                      brand={brand}
                    />
                  </div>
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-neutral-400 md:col-span-2 lg:col-span-1 xl:col-span-2">
                    <Lock className="mt-0.5 size-3.5 shrink-0" />
                    {t.cardSecureNote}
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Order summary — sticks beside the form on wide screens. */}
          <aside className="flex flex-col gap-5 rounded-3xl border border-neutral-200 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:p-8 lg:sticky lg:top-28">
            <h2 className="text-lg font-medium text-neutral-900">{t.summaryTitle}</h2>

            <div className="flex items-center gap-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50">
                <Image src={product.image} alt={info.alt} fill className="object-contain p-2" sizes="80px" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-neutral-900">{info.title}</p>
                <p className="text-sm text-neutral-500">{info.subtitle}</p>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-neutral-400">
                {product.line === "research" ? t.pack : t.strength}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.strengths.map((s, i) => (
                  <button
                    key={s.mg ?? s.doses}
                    type="button"
                    onClick={() => setStrengthIndex(i)}
                    aria-pressed={i === strengthIndex}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm transition-colors",
                      i === strengthIndex
                        ? "border-teal-500 bg-teal-50 font-medium text-teal-700"
                        : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300",
                    )}
                  >
                    {formatStrength(product, s, language)}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                {t.quantity}
              </p>
              <div className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="−"
                  className="flex size-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                  disabled={qty >= MAX_QTY}
                  aria-label="+"
                  className="flex size-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 disabled:opacity-30"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>

            <dl className="flex flex-col gap-2 border-t border-neutral-100 pt-5 text-sm">
              <div className="flex justify-between gap-4 text-neutral-600">
                <dt>
                  {t.subtotal} · {strengthLabel} × {qty}
                </dt>
                <dd className="whitespace-nowrap tabular-nums">{formatRub(subtotal)}</dd>
              </div>
              <div className="flex justify-between gap-4 text-neutral-600">
                <dt>{t.delivery}</dt>
                <dd className="whitespace-nowrap tabular-nums">
                  {deliveryCost ? formatRub(deliveryCost) : t.free}
                </dd>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-neutral-100 pt-4">
                <dt className="font-medium text-neutral-900">{t.total}</dt>
                <dd className="whitespace-nowrap text-2xl font-light tabular-nums text-neutral-900">
                  {formatRub(total)}
                </dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={stage !== "form"}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-base font-medium text-white shadow-[0_8px_20px_rgba(13,148,136,0.25)] transition hover:from-teal-400 hover:to-cyan-400 disabled:opacity-60"
            >
              {stage === "processing" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  {t.processing}
                </>
              ) : payment === "card" ? (
                <>
                  <Lock className="size-4" />
                  {t.pay.replace("{amount}", formatRub(total))}
                </>
              ) : (
                t.placeOrder
              )}
            </button>

            <div className="flex items-center justify-center gap-4 opacity-80">
              <MirLogo className="text-sm" />
              <VisaLogo className="text-sm" />
              <MastercardLogo className="h-4" />
            </div>
          </aside>
        </form>
      </div>

      {/* Simulated bank 3-D Secure confirmation. */}
      {stage === "3ds" && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={confirmOtp}
            role="dialog"
            aria-modal="true"
            aria-labelledby="threeds-title"
            className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 px-6 py-4">
              <span className="flex items-center gap-2 text-sm font-medium text-neutral-700">
                <ShieldCheck className="size-4 text-teal-600" />
                {t.threeDsBank} · 3-D Secure
              </span>
              <BrandLogo brand={brand} className="text-sm" />
            </div>
            <div className="p-6">
              <h2 id="threeds-title" className="text-lg font-medium text-neutral-900">
                {t.threeDsTitle}
              </h2>
              <dl className="mt-4 space-y-1.5 rounded-2xl bg-neutral-50 p-4 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">{t.threeDsMerchant}</dt>
                  <dd className="font-medium text-neutral-900">CYNAPEPT</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">{t.threeDsAmount}</dt>
                  <dd className="font-medium tabular-nums text-neutral-900">{formatRub(total)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">{t.cardNumber}</dt>
                  <dd className="font-mono text-neutral-900">•••• {cardDigits.slice(-4)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-neutral-600">
                {t.threeDsBody.replace("{phone}", maskedPhone)}
              </p>
              <label className="mt-4 flex flex-col gap-1.5">
                <span className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                  {t.threeDsCode}
                </span>
                <input
                  autoFocus
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(e) => {
                    setOtp(digits(e.target.value).slice(0, 4));
                    setOtpError(false);
                  }}
                  placeholder="••••"
                  aria-invalid={otpError}
                  className={cn(
                    "h-12 w-full rounded-xl border bg-white px-4 text-center font-mono text-xl tracking-[0.5em] text-neutral-900 outline-none focus:border-teal-500",
                    otpError ? "border-red-300" : "border-neutral-200",
                  )}
                />
                {otpError && <span className="text-xs text-red-600">{t.errCode}</span>}
              </label>
              <p className="mt-2 text-xs text-amber-700">{t.threeDsHint}</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStage("form")}
                  className="h-11 rounded-full border border-neutral-200 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  {t.threeDsCancel}
                </button>
                <button
                  type="submit"
                  className="h-11 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-sm font-medium text-white"
                >
                  {t.threeDsConfirm}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

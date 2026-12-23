import type { Metadata } from "next";
import { Checkout } from "@/components/sections/checkout";

export const metadata: Metadata = {
  title: "Checkout | Cynapept",
  description: "Place your Cynapept order.",
  robots: { index: false },
};

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  return <Checkout productId={product} />;
}

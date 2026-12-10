import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { PracticeAreas } from "@/components/home/PracticeAreas";
import { Mission } from "@/components/home/Mission";
import { Values } from "@/components/home/Values";
import { CTA } from "@/components/CTA";

/* Canonical per page, never in the root layout: a layout's canonical is
   inherited by every page that does not set its own. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <PracticeAreas />
      <Mission />
      <Values />
      <CTA />
    </>
  );
}

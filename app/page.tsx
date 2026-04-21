import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import DualSplit from "@/components/sections/DualSplit";
import StatsStrip from "@/components/sections/StatsStrip";
import Testimonial from "@/components/sections/Testimonial";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Layar: Invoice Tokenization for Eastern Indonesia's Trade",
  description:
    "Layar tokenizes SME trade invoices on Solana, backed by real-time IoT cargo data from Indonesia's NLE. Working capital in 14 minutes. Investor yield from real shipments.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <DualSplit />
      <StatsStrip />
      <Testimonial />
      <CTASection />
    </>
  );
}

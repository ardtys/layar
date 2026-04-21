"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "IoT verifies the cargo",
    body: "Sensors on your shipment confirm weight, temperature, and GPS position. The NLE receives a verified cargo record before a single rupiah moves.",
    detail: "No sensor confirmation, no invoice.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="3" fill="#1A7F5A" />
        <circle cx="10" cy="10" r="6" stroke="#1A7F5A" strokeWidth="1" strokeOpacity="0.4" />
        <circle cx="10" cy="10" r="9" stroke="#1A7F5A" strokeWidth="0.75" strokeOpacity="0.2" />
        <path d="M10 2v2M10 16v2M2 10h2M16 10h2" stroke="#1A7F5A" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Invoice minted on Solana",
    body: "Your invoice becomes a token, a programmable, unforgeable record tied to the physical cargo. Investors trust it because the ledger cannot lie.",
    detail: "Minted in under 4 seconds.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2L17 14H3L10 2Z" fill="#1A7F5A" fillOpacity="0.8" />
        <path d="M10 7L14.5 14H5.5L10 7Z" fill="#22A673" fillOpacity="0.4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Capital in 14 minutes",
    body: "Investor liquidity funds 80% of face value. BI Fast transfers working capital directly to your account. The cargo is still at sea.",
    detail: "Directly to any Indonesian bank.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M3 10h14M13 6l4 4-4 4" stroke="#1A7F5A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="2" y="7" width="6" height="6" rx="1.5" stroke="#1A7F5A" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
    ),
  },
];

function ConnectorLine() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div ref={ref} className="hidden md:block absolute top-[22px] left-0 right-0 pointer-events-none">
      <svg className="w-full h-[2px]" viewBox="0 0 800 2" preserveAspectRatio="none">
        <line x1="0" y1="1" x2="800" y2="1" stroke="rgba(26,127,90,0.12)" strokeWidth="1.5" strokeDasharray="4 4" />
        <line
          x1="0" y1="1" x2="800" y2="1"
          stroke="#1A7F5A"
          strokeWidth="1.5"
          strokeDasharray="800"
          strokeDashoffset={inView && !prefersReducedMotion ? 0 : 800}
          style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1) 0.2s" }}
        />
      </svg>
    </div>
  );
}

export default function HowItWorks() {
  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  return (
    <section className="section-padding bg-[#FAFAF9] relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black 0%, transparent 100%)",
        }}
      />

      <div className="content-width relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-24">
          <div className="md:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
              className="text-xs font-medium text-[#1A7F5A] uppercase tracking-[0.1em] mb-4 font-mono"
            >
              How it works
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05, ease }}
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.022em]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              From loading dock
              <br />
              to bank account.
            </motion.h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 flex items-end">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
              className="text-[#6B7280] leading-relaxed text-[15px]"
            >
              Three steps connect physical trade to digital capital. No
              paperwork queues, no relationship banker, no waiting 60 days
              for buyers to pay first.
            </motion.p>
          </div>
        </div>

        {/* Steps */}
        <div className="relative">
          <ConnectorLine />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease }}
              >
                {/* Number bubble - glowing */}
                <div className="mb-6 md:mb-10 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="w-11 h-11 rounded-full flex items-center justify-center bg-[#FAFAF9] relative"
                    style={{
                      border: i === 0 ? "2px solid #1A7F5A" : "2px solid rgba(0,0,0,0.1)",
                      boxShadow: i === 0 ? "0 0 0 4px rgba(26,127,90,0.08), 0 0 20px rgba(26,127,90,0.2)" : "none",
                    }}
                  >
                    {/* Icon */}
                    <span className="flex items-center justify-center" style={{ color: i === 0 ? "#1A7F5A" : "#9CA3AF" }}>
                      {step.icon}
                    </span>
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.1), 0 0 0 1px rgba(26,127,90,0.12)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="rounded-[14px] p-6 bg-white border border-[rgba(0,0,0,0.06)]"
                  style={{
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                    transition: "box-shadow 0.3s ease, transform 0.3s ease",
                  }}
                >
                  {/* Step number */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[10px] font-medium font-mono uppercase tracking-[0.1em]"
                      style={{ color: i === 0 ? "#1A7F5A" : "#9CA3AF" }}
                    >
                      Step {step.number}
                    </span>
                    {i === 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] animate-pulse" />
                    )}
                  </div>

                  <h3 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-lg mb-3 leading-[1.28]">
                    {step.title}
                  </h3>
                  <p className="text-[#6B7280] leading-relaxed text-sm mb-5">
                    {step.body}
                  </p>

                  {/* Detail tag */}
                  <div className="flex items-center gap-2 pt-4 border-t border-[rgba(0,0,0,0.05)]">
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: i === 0 ? "#1A7F5A" : "#9CA3AF" }}
                    />
                    <span
                      className="text-[11px] font-medium font-mono"
                      style={{ color: i === 0 ? "#1A7F5A" : "#9CA3AF" }}
                    >
                      {step.detail}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease }}
          className="mt-16 pt-10 border-t border-[rgba(0,0,0,0.06)] flex items-center justify-between flex-wrap gap-4"
        >
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#1C1C1A] transition-colors group"
          >
            Full technical breakdown, 5 stages explained
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <span className="text-[11px] text-[#9CA3AF] font-mono">Average: 14 min end-to-end</span>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const flow = [
  {
    label: "Invoice face value",
    amount: "Rp 1,000M",
    note: "Buyer obligation, verified by NLE before funding",
    color: "rgba(0,0,0,0.12)",
    textColor: "#1C1C1A",
    bar: 100,
  },
  {
    label: "80% disbursed to SME",
    amount: "Rp 800M",
    note: "BI Fast transfer within 14 minutes of IoT confirmation",
    color: "#1A7F5A",
    textColor: "#1A7F5A",
    bar: 80,
  },
  {
    label: "20% buffer in escrow",
    amount: "Rp 200M",
    note: "Held in smart contract, released on buyer repayment",
    color: "#C17D3C",
    textColor: "#C17D3C",
    bar: 20,
  },
  {
    label: "On repayment: 92% to investors",
    amount: "Rp 920M+",
    note: "Principal + pro-rata interest distributed automatically",
    color: "#1A7F5A",
    textColor: "#1A7F5A",
    bar: 92,
  },
];

const distribution = [
  { label: "Investor pool", pct: 92, value: "Rp 920M", color: "#1A7F5A" },
  { label: "Protocol reserve", pct: 5, value: "Rp 50M", color: "#C17D3C" },
  { label: "IoT + NLE ops", pct: 3, value: "Rp 30M", color: "rgba(0,0,0,0.2)" },
];

export default function ReturnBreakdown() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-[#F5F5F3]">
      <div className="content-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* ── Left: text + flow list ── */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease }}
            >
              <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
                How returns work
              </p>
              <h2
                className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em] mb-5"
                style={{ fontSize: "clamp(26px, 3.5vw, 42px)" }}
              >
                Every rupiah is
                <br />accounted for.
              </h2>
              <p className="text-[#6B7280] leading-relaxed text-[14px] mb-10">
                The structure protects principal first, then delivers yield.
                No black-box math. The smart contract executes this split
                on-chain, exactly as written.
              </p>

              <div className="space-y-5">
                {flow.map((row, i) => (
                  <motion.div
                    key={row.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.08, ease }}
                    className="flex items-start gap-4"
                  >
                    <div
                      className="w-0.5 min-h-[48px] rounded-full flex-shrink-0 mt-1"
                      style={{ backgroundColor: row.color }}
                    />
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-3 mb-1">
                        <span className="text-sm font-medium text-[#1C1C1A] leading-snug">
                          {row.label}
                        </span>
                        <span
                          className="text-sm font-medium font-[var(--font-geist-sans)] whitespace-nowrap"
                          style={{ color: row.textColor }}
                        >
                          {row.amount}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] leading-relaxed">{row.note}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right: visual diagram ── */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.1, ease }}
              className="rounded-[16px] overflow-hidden"
              style={{
                background: "linear-gradient(155deg, #0D1A12 0%, #0B1410 100%)",
                border: "1px solid rgba(26,127,90,0.18)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.16)",
              }}
            >
              {/* Header bar */}
              <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.07em]">
                  Invoice lifecycle: Rp 1,000M example
                </span>
                <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
                  Smart contract
                </span>
              </div>

              <div className="p-6 space-y-6">
                {/* Invoice allocation bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-2.5">
                    <span className="text-[#6B7280]">Invoice value</span>
                    <span className="font-medium text-white font-[var(--font-geist-sans)]">Rp 1,000M</span>
                  </div>
                  <div className="h-10 rounded-[8px] overflow-hidden flex" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "80%" } : {}}
                      transition={{ duration: 1, delay: 0.5, ease }}
                      className="h-full flex items-center justify-center text-[11px] text-white font-medium relative overflow-hidden"
                      style={{ background: "linear-gradient(90deg, #1A7F5A 0%, #22A673 100%)" }}
                    >
                      <span className="relative z-10">80% → SME</span>
                    </motion.div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "20%" } : {}}
                      transition={{ duration: 1, delay: 0.7, ease }}
                      className="h-full flex items-center justify-center text-[11px] text-white font-medium"
                      style={{ background: "#C17D3C" }}
                    >
                      20%
                    </motion.div>
                  </div>
                  <div className="flex items-center justify-between mt-1.5 text-[10px]">
                    <span className="text-[#1A7F5A]">Rp 800M → BI Fast</span>
                    <span className="text-[#C17D3C]">Rp 200M → Escrow</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center gap-1">
                  <div className="w-px h-6 bg-[rgba(255,255,255,0.06)]" />
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M6 8L0 0h12L6 8z" fill="rgba(255,255,255,0.12)" />
                  </svg>
                  <span className="text-[10px] text-[#374151]">Buyer repays on delivery</span>
                </div>

                {/* Repayment bar */}
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-2.5">
                    <span className="text-[#6B7280]">Buyer repays full invoice</span>
                    <span className="font-medium text-white font-[var(--font-geist-sans)]">Rp 1,000M</span>
                  </div>
                  <div className="h-6 rounded-[8px] overflow-hidden" style={{ background: "rgba(26,127,90,0.08)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "100%" } : {}}
                      transition={{ duration: 1.1, delay: 0.9, ease }}
                      className="h-full rounded-[8px]"
                      style={{ background: "rgba(26,127,90,0.25)", border: "1px solid rgba(26,127,90,0.3)" }}
                    />
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex flex-col items-center gap-1">
                  <div className="w-px h-6 bg-[rgba(255,255,255,0.06)]" />
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M6 8L0 0h12L6 8z" fill="rgba(255,255,255,0.12)" />
                  </svg>
                  <span className="text-[10px] text-[#374151]">Contract distributes automatically</span>
                </div>

                {/* Distribution */}
                <div className="space-y-3">
                  {distribution.map((row, i) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="text-[#6B7280]">{row.label} ({row.pct}%)</span>
                        <span className="font-medium text-white font-[var(--font-geist-sans)]">{row.value}</span>
                      </div>
                      <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: row.color }}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${row.pct}%` } : {}}
                          transition={{ duration: 0.9, delay: 1.1 + i * 0.1, ease }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.05)] flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#4B5563] mb-1">Effective investor yield</div>
                  <div
                    className="font-[var(--font-geist-sans)] font-medium text-xl tracking-[-0.02em]"
                    style={{
                      background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    12.4% APY
                  </div>
                </div>
                <div className="text-[10px] text-[#374151] text-right max-w-[140px] leading-relaxed">
                  Locked at funding.
                  <br />Distributed on repayment.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

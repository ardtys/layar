"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

const stats = [
  {
    value: 4.2,
    prefix: "Rp ",
    suffix: "T+",
    decimals: 1,
    label: "financed to date",
    note: "Total invoice volume since launch",
    accent: "#1A7F5A",
  },
  {
    value: 420,
    prefix: "",
    suffix: "+",
    decimals: 0,
    label: "SMEs funded",
    note: "Active SME partners, Eastern Indonesia",
    accent: "#22A673",
  },
  {
    value: 14,
    prefix: "",
    suffix: " min",
    decimals: 0,
    label: "avg disbursement",
    note: "From IoT verification to bank transfer",
    accent: "#1A7F5A",
  },
  {
    value: 0.3,
    prefix: "",
    suffix: "%",
    decimals: 1,
    label: "default rate",
    note: "Across all funded invoices, all years",
    accent: "#22A673",
  },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function StatsStrip() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="scan-line bg-[#080908] relative overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1A7F5A] to-transparent opacity-50" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,127,90,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,127,90,0.04) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Aurora glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 110%, rgba(26,127,90,0.12) 0%, transparent 70%)",
        }}
      />
      {/* Left glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "50%",
          left: "-5%",
          transform: "translateY(-50%)",
          width: "30vw",
          height: "30vw",
          maxWidth: "300px",
          maxHeight: "300px",
          background: "radial-gradient(ellipse at center, rgba(26,127,90,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="content-width py-24 lg:py-32 relative z-10">
        {/* Eyebrow - terminal style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease }}
          className="flex items-center justify-center gap-3 mb-16"
        >
          <div className="h-px w-12 bg-[rgba(26,127,90,0.4)]" />
          <span className="text-[11px] font-medium text-[#1A7F5A] uppercase tracking-[0.14em] font-mono">
            Year one: live metrics
          </span>
          <div className="h-px w-12 bg-[rgba(26,127,90,0.4)]" />
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(26,127,90,0.06)]">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="relative px-6 py-8 lg:px-7 lg:py-10 bg-[#080908] group overflow-hidden flex flex-col"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse 80% 60% at 30% 0%, rgba(26,127,90,0.1) 0%, transparent 70%)",
                }}
              />

              {/* Top accent bar */}
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: "32px" } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease }}
                className="h-[2px] mb-5 rounded-full flex-shrink-0"
                style={{ background: `linear-gradient(to right, ${stat.accent}, transparent)` }}
              />

              {/* Big number - fixed height so all rows align */}
              <div
                className="font-[var(--font-geist-sans)] font-medium text-white leading-none tracking-[-0.04em] mb-4 whitespace-nowrap flex-shrink-0"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 58px)",
                  textShadow: `0 0 40px rgba(26,127,90,0.3)`,
                }}
              >
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  ariaLabel={`${stat.prefix}${stat.value}${stat.suffix}: ${stat.label}`}
                />
              </div>

              {/* Label */}
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-px flex-shrink-0" style={{ background: stat.accent }} />
                <span className="text-[10px] font-medium text-[#4B5563] uppercase tracking-[0.08em] font-mono">
                  {stat.label}
                </span>
              </div>

              {/* Note */}
              <p className="text-[11px] text-[#2D3748] leading-relaxed font-mono">{stat.note}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom tag line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6, ease }}
          className="mt-10 flex items-center justify-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] animate-pulse" />
          <span className="text-[11px] text-[#374151] font-mono">
            Audited · Updated daily · OJK reported
          </span>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.3)] to-transparent" />
    </section>
  );
}

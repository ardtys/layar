"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "@/components/shared/AnimatedCounter";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const stats = [
  {
    label: "Total value locked",
    value: 89.4,
    prefix: "Rp ",
    suffix: "M",
    decimals: 1,
    sub: "Actively deployed in invoices",
    highlight: false,
  },
  {
    label: "Current APY",
    value: 12.4,
    prefix: "",
    suffix: "%",
    decimals: 1,
    sub: "Locked at time of funding",
    highlight: true,
  },
  {
    label: "Avg loan duration",
    value: 28,
    prefix: "",
    suffix: " days",
    decimals: 0,
    sub: "Range: 14-45 days per invoice",
    highlight: false,
  },
  {
    label: "Default rate",
    value: 0.3,
    prefix: "",
    suffix: "%",
    decimals: 1,
    sub: "Across all funded invoices",
    highlight: false,
  },
  {
    label: "Active loans",
    value: 47,
    prefix: "",
    suffix: "",
    decimals: 0,
    sub: "Invoices currently in transit",
    highlight: false,
  },
  {
    label: "Total funded",
    value: 4.2,
    prefix: "Rp ",
    suffix: "T+",
    decimals: 1,
    sub: "Since platform launch",
    highlight: false,
  },
];

export default function PoolStats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="section-padding bg-[#FAFAF9]">
      <div className="content-width">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="flex items-end justify-between mb-12 gap-8 flex-wrap"
        >
          <div>
            <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-3">
              Current pool metrics
            </p>
            <h2
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em]"
              style={{ fontSize: "clamp(26px, 3.8vw, 44px)" }}
            >
              Where your capital works.
            </h2>
          </div>
          <div className="flex items-center gap-2 pb-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
              <span className="relative rounded-full h-2 w-2 bg-[#1A7F5A]" />
            </span>
            <span className="text-xs text-[#6B7280]">Updated in real time</span>
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: i * 0.07, ease }}
              className={`relative rounded-[14px] overflow-hidden p-7 ${
                stat.highlight
                  ? "bg-[#0D1F18]"
                  : "bg-white border border-[rgba(0,0,0,0.07)]"
              }`}
              style={
                stat.highlight
                  ? { boxShadow: "0 0 0 1px rgba(26,127,90,0.25), 0 4px 24px rgba(26,127,90,0.12)" }
                  : { boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }
              }
            >
              {stat.highlight && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(ellipse 80% 60% at 50% 120%, rgba(26,127,90,0.25) 0%, transparent 70%)",
                  }}
                />
              )}

              <div className="relative z-10">
                <div
                  className={`text-[11px] font-medium uppercase tracking-[0.06em] mb-4 ${
                    stat.highlight ? "text-[#1A7F5A]" : "text-[#9CA3AF]"
                  }`}
                >
                  {stat.label}
                </div>

                <div
                  className="font-[var(--font-geist-sans)] font-medium leading-none tracking-[-0.03em] mb-3"
                  style={{
                    fontSize: "clamp(32px, 4vw, 48px)",
                    color: stat.highlight ? "transparent" : "#1C1C1A",
                    ...(stat.highlight && {
                      background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                    }),
                  }}
                >
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    ariaLabel={`${stat.label}: ${stat.prefix}${stat.value}${stat.suffix}`}
                  />
                </div>

                <div className="h-px w-6 mb-3" style={{ background: stat.highlight ? "rgba(26,127,90,0.4)" : "rgba(0,0,0,0.1)" }} />

                <div
                  className={`text-[12px] leading-relaxed ${
                    stat.highlight ? "text-[#4B5563]" : "text-[#9CA3AF]"
                  }`}
                >
                  {stat.sub}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

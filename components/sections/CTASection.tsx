"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function CTASection() {
  return (
    <section className="bg-[#080908] relative overflow-hidden">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.5)] to-transparent" />

      {/* Aurora layer 1 */}
      <div
        className="absolute pointer-events-none animate-aurora"
        style={{
          top: "-10%",
          left: "-10%",
          width: "60vw",
          height: "60vw",
          maxWidth: "700px",
          maxHeight: "700px",
          background: "radial-gradient(ellipse at center, rgba(26,127,90,0.12) 0%, transparent 65%)",
          transformOrigin: "40% 50%",
        }}
      />
      {/* Aurora layer 2 */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "40vw",
          height: "40vw",
          maxWidth: "500px",
          maxHeight: "500px",
          background: "radial-gradient(ellipse at center, rgba(26,127,90,0.07) 0%, transparent 70%)",
          animation: "aurora-shift 14s ease-in-out infinite reverse",
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(26,127,90,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(26,127,90,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="content-width py-28 lg:py-36 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Headline */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease }}
              className="text-[11px] font-medium text-[#1A7F5A] uppercase tracking-[0.12em] mb-6 font-mono flex items-center gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-[#1A7F5A] animate-pulse" />
              Ready to start
            </motion.p>

            <h2
              className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.08] tracking-[-0.028em]"
              style={{ fontSize: "clamp(34px, 5.5vw, 68px)" }}
            >
              The sea doesn&apos;t wait
              <br />
              for paperwork.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 60%, #34D399 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Neither should you.
              </span>
            </h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease }}
              className="mt-8 flex items-center gap-4"
            >
              <div className="h-px flex-1 bg-gradient-to-r from-[rgba(26,127,90,0.5)] to-transparent" />
              <span className="text-[10px] font-mono text-[#1A7F5A] opacity-60 whitespace-nowrap">
                NLE · SOLANA · OJK
              </span>
            </motion.div>
          </div>

          {/* Right - CTAs */}
          <div className="lg:col-span-5">
            <p className="text-[#4B5563] text-sm leading-relaxed mb-8">
              Whether you ship cargo out of Ambon or manage a yield
              portfolio in Jakarta. Layar is built to work the moment
              you need it.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/demo"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[10px] text-sm font-medium text-white transition-all duration-[400ms] w-full sm:w-auto"
                  style={{
                    background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                    boxShadow: "0 1px 0 rgba(255,255,255,0.1) inset, 0 4px 20px rgba(26,127,90,0.4)",
                  }}
                >
                  Try the demo
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
              <Link
                href="/investors"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-[10px] text-sm font-medium text-[#6B7280] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.18)] hover:text-white transition-all duration-[400ms]"
              >
                Investor info
              </Link>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-[#374151] font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-[#1A7F5A]" />
                OJK Sandbox registered
              </span>
              <span className="text-[#1F2937]">·</span>
              <span>No financial advice</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.04)] to-transparent" />
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── 3D tilt wrapper ────────────────────────────────────────── */
function Card3D({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { stiffness: 180, damping: 26 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), spring);
  const glowX = useTransform(mouseX, [-0.5, 0.5], [20, 80]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [20, 80]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      style={{ perspective: "1100px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-full"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", ...style }}
        className={className}
      >
        {/* Dynamic follow glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[16px]"
          style={{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(26,127,90,0.14) 0%, transparent 60%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

/* ─── SME card ───────────────────────────────────────────────── */
function SMECard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, ease }}
      className="h-full"
    >
      <Card3D
        className="relative rounded-[16px] overflow-hidden h-full"
        style={{
          background: "linear-gradient(155deg, #0D1F18 0%, #0A1510 100%)",
          border: "1px solid rgba(26,127,90,0.22)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.2)",
        }}
      >
        {/* Inner top glow */}
        <div
          className="absolute top-0 left-0 right-0 h-[220px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 100% at 30% 0%, rgba(26,127,90,0.22) 0%, transparent 70%)",
          }}
        />

        {/* Grid texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(26,127,90,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,127,90,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Corner brackets */}
        <div className="absolute top-4 left-4 w-5 h-5 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-[rgba(26,127,90,0.5)]" />
          <div className="absolute top-0 left-0 h-full w-px bg-[rgba(26,127,90,0.5)]" />
        </div>
        <div className="absolute top-4 right-4 w-5 h-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-px bg-[rgba(26,127,90,0.5)]" />
          <div className="absolute top-0 right-0 h-full w-px bg-[rgba(26,127,90,0.5)]" />
        </div>

        <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.15)] border border-[rgba(26,127,90,0.25)] px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] animate-pulse" />
              For SMEs
            </span>
          </div>

          <h3
            className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.2] tracking-[-0.018em] mb-5"
            style={{ fontSize: "clamp(22px, 2.8vw, 32px)" }}
          >
            Stop waiting
            <br />
            for buyers to pay.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Capital flows now.
            </span>
          </h3>

          <p className="text-[rgba(255,255,255,0.4)] leading-relaxed text-sm mb-8">
            Shipment dispatched, IoT sensors confirmed. No more waiting
            30-90 days for buyer payment to clear before you see a rupiah.
          </p>

          <ul className="space-y-3 mb-10 flex-1">
            {[
              "14-minute disbursement from cargo verification",
              "No collateral. The cargo itself is the guarantee.",
              "Directly integrated with NLE",
              "Notifications via SMS and WhatsApp",
              "Available on all Tol Laut routes",
            ].map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="w-4 h-4 rounded-full bg-[rgba(26,127,90,0.2)] border border-[rgba(26,127,90,0.3)] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={9} className="text-[#1A7F5A]" />
                </span>
                <span className="text-[rgba(255,255,255,0.5)] text-sm leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#1A7F5A] hover:text-[#22A673] transition-colors"
          >
            Register as an SME partner
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>

          {/* Mini receipt */}
          <div
            className="mt-8 rounded-[10px] p-4 border border-[rgba(26,127,90,0.15)] bg-[rgba(26,127,90,0.06)]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-[rgba(255,255,255,0.28)] font-mono">Transfer receipt · BI Fast</span>
              <span className="text-[10px] text-[#1A7F5A]">✓ Confirmed</span>
            </div>
            <div className="font-[var(--font-geist-sans)] font-medium text-white text-lg tracking-[-0.015em] mb-1">
              Rp 677,800,000
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-[rgba(255,255,255,0.28)] font-mono">CV Berkah Bahari · Ternate</span>
              <span className="text-[10px] text-[rgba(255,255,255,0.22)] font-mono">11 min total</span>
            </div>
          </div>
        </div>
      </Card3D>
    </motion.div>
  );
}

/* ─── Investor card ──────────────────────────────────────────── */
function InvestorCard() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { stiffness: 180, damping: 26 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), spring);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay: 0.1, ease }}
      className="h-full"
    >
      <div
        style={{ perspective: "1100px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
        className="h-full"
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.07)",
          }}
          className="relative rounded-[16px] overflow-hidden h-full bg-white"
        >
          {/* Amber glow top-right */}
          <div
            className="absolute top-0 right-0 w-[320px] h-[220px] pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at top right, rgba(193,125,60,0.1) 0%, transparent 70%)",
            }}
          />

          {/* Subtle grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Corner brackets - amber */}
          <div className="absolute top-4 right-4 w-5 h-5 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-px bg-[rgba(193,125,60,0.4)]" />
            <div className="absolute top-0 right-0 h-full w-px bg-[rgba(193,125,60,0.4)]" />
          </div>

          <div className="relative z-10 p-8 lg:p-10 flex flex-col h-full">
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#C17D3C] bg-[rgba(193,125,60,0.09)] border border-[rgba(193,125,60,0.2)] px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C17D3C]" />
                For Investors
              </span>
            </div>

            <h3
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.2] tracking-[-0.018em] mb-5"
              style={{ fontSize: "clamp(22px, 2.8vw, 32px)" }}
            >
              Yield from
              <br />
              Indonesian trade.
              <br />
              <span className="text-[#C17D3C]">Not speculation.</span>
            </h3>

            <p className="text-[#6B7280] leading-relaxed text-sm mb-8">
              Every invoice is backed by an actual shipment verified by IoT
              sensors before your capital is deployed. 12.4% APY from spice
              routes, not from leverage.
            </p>

            {/* APY callout */}
            <div className="rounded-[12px] border border-[rgba(193,125,60,0.15)] bg-[rgba(193,125,60,0.04)] p-5 mb-8">
              <div className="flex items-end gap-3">
                <span
                  className="font-[var(--font-geist-sans)] font-medium text-[#C17D3C] leading-none tracking-[-0.04em]"
                  style={{ fontSize: "52px" }}
                >
                  12.4%
                </span>
                <div className="pb-2">
                  <div className="text-xs font-medium text-[#1C1C1A]">APY</div>
                  <div className="text-[11px] text-[#9CA3AF]">Locked at funding</div>
                </div>
              </div>
              <div className="h-px bg-[rgba(0,0,0,0.06)] my-4" />
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-[#9CA3AF] mb-1 font-mono text-[10px]">Default rate</div>
                  <div className="font-medium text-[#1C1C1A]">0.3%</div>
                </div>
                <div>
                  <div className="text-[#9CA3AF] mb-1 font-mono text-[10px]">Avg duration</div>
                  <div className="font-medium text-[#1C1C1A]">28 days</div>
                </div>
              </div>
            </div>

            <ul className="space-y-3 mb-10 flex-1">
              {[
                "20% reserve buffer on every invoice",
                "Smart contract settlement, no manual steps",
                "OJK Sandbox registered, license in progress",
                "Minimum investment: Rp 1,000,000",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="w-4 h-4 rounded-full bg-[rgba(193,125,60,0.1)] border border-[rgba(193,125,60,0.2)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={9} className="text-[#C17D3C]" />
                  </span>
                  <span className="text-[#6B7280] text-sm leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/investors"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#C17D3C] hover:text-[#A56830] transition-colors"
            >
              View investor details
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── Section ────────────────────────────────────────────────── */
export default function DualSplit() {
  return (
    <section className="section-padding bg-[#F4F4F2] relative overflow-hidden">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="content-width relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
          className="mb-14"
        >
          <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.1em] mb-3 font-mono">
            Who Layar is built for
          </p>
          <h2
            className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.022em]"
            style={{ fontSize: "clamp(28px, 4vw, 46px)" }}
          >
            Two audiences.
            <br className="hidden md:block" /> One infrastructure.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <SMECard />
          <InvestorCard />
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { ArrowRight } from "lucide-react";

/* ─── Live transaction ticker ────────────────────────────────── */
function LiveTicker() {
  const [tick, setTick] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const transactions = [
    { sme: "CV Berkah Bahari", route: "Ternate → Surabaya", amount: "Rp 847,250,000", commodity: "Fresh Tuna", time: "2 min" },
    { sme: "UD Harapan Maluku", route: "Ambon → Jakarta", amount: "Rp 1,240,000,000", commodity: "Cloves", time: "7 min" },
    { sme: "PT Sinar Timur", route: "Sorong → Jakarta", amount: "Rp 630,800,000", commodity: "Nutmeg", time: "11 min" },
    { sme: "Koperasi Tani Bitung", route: "Bitung → Surabaya", amount: "Rp 2,150,000,000", commodity: "Cocoa", time: "4 min" },
  ];

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => setTick((t) => (t + 1) % transactions.length), 3500);
    return () => clearInterval(id);
  }, [prefersReducedMotion, transactions.length]);

  const tx = transactions[tick];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="absolute -bottom-6 -left-8 w-[268px] rounded-[14px] overflow-hidden z-20"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.16), 0 4px 12px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.05)",
      }}
    >
      <div className="px-4 py-2.5 border-b border-[rgba(0,0,0,0.06)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1A7F5A] opacity-40" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1A7F5A]" />
          </span>
          <span className="text-[11px] font-medium text-[#1C1C1A]">Disbursed now</span>
        </div>
        <span className="text-[10px] text-[#9CA3AF] font-mono">{tx.time} ago</span>
      </div>
      <div className="px-4 py-3.5">
        <motion.div
          key={tick}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-[15px] leading-tight mb-1">
            {tx.amount}
          </div>
          <div className="text-[11px] text-[#9CA3AF]">{tx.sme}</div>
          <div className="flex items-center gap-2 mt-2.5">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(26,127,90,0.09)] text-[#1A7F5A] font-medium">
              {tx.commodity}
            </span>
            <span className="text-[10px] text-[#9CA3AF]">{tx.route}</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── IoT status card ────────────────────────────────────────── */
function IoTStatusCard() {
  const readings = [
    { label: "Temp", value: "-2.4°C", ok: true },
    { label: "Weight", value: "8.4T", ok: true },
    { label: "GPS", value: "On route", ok: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -10, y: -10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
      className="absolute -top-5 -right-6 w-[188px] rounded-[12px] p-4 z-20"
      style={{
        background: "rgba(10,16,13,0.92)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(26,127,90,0.2)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(26,127,90,0.08)",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] font-medium text-[#6B7280] uppercase tracking-[0.06em]">IoT Sensors</span>
        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[rgba(26,127,90,0.2)] text-[#1A7F5A] font-medium">
          Nominal
        </span>
      </div>
      <div className="space-y-2">
        {readings.map((r) => (
          <div key={r.label} className="flex items-center justify-between">
            <span className="text-[10px] text-[#374151]">{r.label}</span>
            <span className="text-[10px] font-medium text-white font-mono">{r.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 h-px bg-[rgba(26,127,90,0.15)]" />
      <div className="mt-2.5 flex items-center gap-1.5">
        <span className="w-1 h-1 rounded-full bg-[#1A7F5A] animate-pulse" />
        <span className="text-[9px] text-[#1A7F5A] font-mono">NLE · LIVE</span>
      </div>
    </motion.div>
  );
}

/* ─── Main hero visual card with 3D mouse tilt ───────────────── */
function HeroVisual() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springCfg = { stiffness: 140, damping: 22 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springCfg);
  const glowX = useTransform(mouseX, [-0.5, 0.5], [20, 80]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [20, 80]);
  const followGlow = useMotionTemplate`radial-gradient(38% 38% at ${glowX}% ${glowY}%, rgba(26,127,90,0.22) 0%, transparent 100%)`;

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
      className="relative h-[520px] w-full"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: "linear-gradient(145deg, #111412 0%, #0A100D 100%)",
          border: "1px solid rgba(26,127,90,0.18)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.32), 0 8px 24px rgba(0,0,0,0.14), 0 0 0 1px rgba(26,127,90,0.05)",
        }}
        className="absolute inset-0 rounded-[20px] overflow-hidden"
      >
        {/* Static base glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 40% at 70% 80%, rgba(26,127,90,0.2) 0%, transparent 70%)",
          }}
        />

        {/* Dynamic mouse-follow glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: followGlow }}
        />

        {/* Grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* Card header */}
        <div className="absolute top-0 left-0 right-0 px-5 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.05)]">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-[4px] bg-[#1A7F5A] flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M5 1L9 7.5H1L5 1Z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <span className="text-[11px] font-medium text-[rgba(255,255,255,0.5)] font-mono">
              Layar · INV-2025-0847
            </span>
          </div>
          <span className="text-[10px] px-2 py-1 rounded-full bg-[rgba(26,127,90,0.2)] text-[#1A7F5A] font-medium">
            Funded
          </span>
        </div>

        {/* Route SVG map */}
        <div className="absolute inset-0 mt-12">
          <svg className="w-full h-full" viewBox="0 0 400 380" fill="none">
            {/* Ocean grid lines */}
            {[0,1,2,3,4,5].map(i => (
              <line key={`h${i}`} x1="0" y1={60 + i*60} x2="400" y2={60 + i*60}
                stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            ))}
            {[0,1,2,3,4,5,6].map(i => (
              <line key={`v${i}`} x1={60 + i*56} y1="60" x2={60 + i*56} y2="380"
                stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
            ))}

            {/* Shipping route - dashed */}
            <path
              d="M 60 300 C 100 260, 140 220, 200 190 C 260 160, 320 130, 360 90"
              stroke="rgba(26,127,90,0.4)"
              strokeWidth="1.5"
              strokeDasharray="6 5"
            />
            {/* Route glow */}
            <path
              d="M 60 300 C 100 260, 140 220, 200 190 C 260 160, 320 130, 360 90"
              stroke="rgba(26,127,90,0.12)"
              strokeWidth="6"
            />

            {/* Animated ship dot */}
            <circle cx="200" cy="190" r="5" fill="#1A7F5A" opacity="0.95" />
            <circle cx="200" cy="190" r="11" fill="none" stroke="#1A7F5A" strokeWidth="1" opacity="0.3">
              <animate attributeName="r" values="6;16;6" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0;0.4" dur="2.5s" repeatCount="indefinite" />
            </circle>

            {/* Origin dot */}
            <circle cx="60" cy="300" r="4" fill="#C17D3C" />
            <circle cx="60" cy="300" r="9" fill="none" stroke="#C17D3C" strokeWidth="1" opacity="0.3" />
            <text x="72" y="305" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="monospace">Ambon</text>

            {/* Destination */}
            <circle cx="360" cy="90" r="4" fill="#1A7F5A" />
            <circle cx="360" cy="90" r="9" fill="none" stroke="#1A7F5A" strokeWidth="1" opacity="0.2" />
            <text x="308" y="84" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="monospace">Jakarta</text>

            {/* Waypoints */}
            <circle cx="130" cy="248" r="2.5" fill="rgba(255,255,255,0.18)" />
            <circle cx="290" cy="148" r="2.5" fill="rgba(255,255,255,0.18)" />

            {/* IoT data block */}
            <g transform="translate(22, 80)">
              <rect width="116" height="72" rx="8"
                fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
              <text x="10" y="20" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="monospace">SENSOR DATA</text>
              <text x="10" y="36" fill="rgba(255,255,255,0.65)" fontSize="10" fontFamily="monospace">-2.4°C / 85% RH</text>
              <text x="10" y="52" fill="rgba(255,255,255,0.25)" fontSize="8" fontFamily="monospace">Tuna · 8.4T</text>
              <rect x="7" y="58" width="44" height="3" rx="1.5" fill="rgba(26,127,90,0.55)" />
              <rect x="56" y="58" width="20" height="3" rx="1.5" fill="rgba(26,127,90,0.18)" />
            </g>

            {/* Token block */}
            <g transform="translate(238, 228)">
              <rect width="144" height="92" rx="8"
                fill="rgba(26,127,90,0.07)" stroke="rgba(26,127,90,0.22)" strokeWidth="1" />
              <text x="10" y="20" fill="rgba(26,127,90,0.75)" fontSize="8" fontFamily="monospace">LAYAR-INV-0847</text>
              <text x="10" y="38" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="monospace">Rp 847,250,000</text>
              <text x="10" y="54" fill="rgba(255,255,255,0.28)" fontSize="8" fontFamily="monospace">Disbursed: 80%</text>
              <text x="10" y="68" fill="rgba(255,255,255,0.28)" fontSize="8" fontFamily="monospace">APY: 12.4%</text>
              <rect x="10" y="76" width="8" height="8" rx="2" fill="rgba(26,127,90,0.5)" />
              <text x="22" y="84" fill="rgba(26,127,90,0.7)" fontSize="8" fontFamily="monospace">Solana · On-chain</text>
            </g>
          </svg>
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 px-5 py-3.5 border-t border-[rgba(255,255,255,0.05)] flex items-center justify-between">
          <div className="flex items-center gap-4">
            {[
              { label: "Disbursed", v: "Rp 677M" },
              { label: "APY", v: "12.4%" },
              { label: "ETA", v: "11 min" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[9px] text-[#374151] mb-0.5 uppercase tracking-[0.04em]">{s.label}</div>
                <div className="text-[12px] font-medium text-white font-mono">{s.v}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] animate-pulse" />
            <span className="text-[9px] text-[#1A7F5A] font-mono">NLE LIVE</span>
          </div>
        </div>
      </motion.div>

      {/* Floating cards */}
      <LiveTicker />
      <IoTStatusCard />
    </div>
  );
}

/* ─── Hero ───────────────────────────────────────────────────── */
export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };

  const item = {
    hidden: prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section className="grain-overlay relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#FAFAF9]">
      <div id="hero-sentinel" className="absolute top-0 h-1 w-full pointer-events-none" />

      {/* Aurora layer 1 */}
      <div
        className="absolute pointer-events-none animate-aurora"
        style={{
          top: "-30%",
          right: "-15%",
          width: "75vw",
          height: "75vw",
          maxWidth: "860px",
          maxHeight: "860px",
          background: "radial-gradient(ellipse at center, rgba(26,127,90,0.10) 0%, transparent 62%)",
          transformOrigin: "60% 40%",
        }}
      />
      {/* Aurora layer 2 */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "10%",
          left: "-20%",
          width: "50vw",
          height: "50vw",
          maxWidth: "600px",
          maxHeight: "600px",
          background: "radial-gradient(ellipse at center, rgba(26,127,90,0.05) 0%, transparent 70%)",
          animation: "aurora-shift 16s ease-in-out infinite reverse",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
        }}
      />

      <div className="content-width relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center min-h-[calc(100vh-64px)] pt-24 pb-20">

          {/* ── Left column: text ── */}
          <motion.div
            className="lg:col-span-6"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {/* Status badge */}
            <motion.div variants={item} className="mb-9">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.08)] px-3.5 py-1.5 rounded-full border border-[rgba(26,127,90,0.14)]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
                </span>
                NLE-integrated · OJK Sandbox · Solana
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.06] tracking-[-0.028em]"
              style={{ fontSize: "clamp(42px, 6.5vw, 76px)" }}
            >
              Your cargo is
              <br />
              already moving.
              <br />
              <em
                className="not-italic"
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 60%, #34D399 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Your money
              </em>
              <br />
              shouldn&apos;t wait.
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={item}
              className="mt-7 text-[17px] leading-[1.72] text-[#6B7280] max-w-[440px]"
            >
              Layar tokenizes SME trade invoices on Solana, backed by
              live IoT cargo data from Indonesia&apos;s NLE. Working capital
              in 14 minutes. Investor yield from real shipments.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={item} className="mt-10 flex items-center gap-5 flex-wrap">
              <Link
                href="/demo"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[10px] text-sm font-medium text-white transition-all duration-[400ms] hover:shadow-[0_6px_24px_rgba(26,127,90,0.5)]"
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                  boxShadow: "0 1px 0 rgba(255,255,255,0.12) inset, 0 4px 12px rgba(26,127,90,0.3)",
                }}
              >
                See the demo
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#1C1C1A] transition-colors group"
              >
                How it works
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform duration-200 opacity-60" />
              </Link>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              variants={item}
              className="mt-14 pt-8 border-t border-[rgba(0,0,0,0.07)] flex items-center gap-7 flex-wrap"
            >
              {[
                { icon: <NLEIcon />, label: "NLE Indonesia" },
                { icon: <OJKIcon />, label: "OJK Sandbox" },
                { icon: <SolanaIcon />, label: "Solana" },
              ].map((p) => (
                <div key={p.label} className="flex items-center gap-2.5">
                  {p.icon}
                  <span className="text-[11px] text-[#9CA3AF]">{p.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right column: visual ── */}
          <div className="lg:col-span-6 hidden lg:block">
            <div className="relative pl-8">
              <HeroVisual />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(250,250,249,0.8))" }}
      />
    </section>
  );
}

/* ─── Partner icon placeholders ──────────────────────────────── */
function NLEIcon() {
  return (
    <div className="w-7 h-7 rounded-[5px] bg-[rgba(0,0,0,0.05)] border border-[rgba(0,0,0,0.06)] flex items-center justify-center">
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
        <rect width="14" height="3" rx="1" fill="#9CA3AF" />
        <rect y="5.5" width="9" height="3" rx="1" fill="#9CA3AF" />
      </svg>
    </div>
  );
}
function OJKIcon() {
  return (
    <div className="w-7 h-7 rounded-[5px] bg-[rgba(0,0,0,0.05)] border border-[rgba(0,0,0,0.06)] flex items-center justify-center">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <circle cx="6" cy="6" r="4.5" stroke="#9CA3AF" strokeWidth="1.2" />
        <path d="M4 6h4M6 4v4" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
function SolanaIcon() {
  return (
    <div className="w-7 h-7 rounded-[5px] bg-[rgba(0,0,0,0.05)] border border-[rgba(0,0,0,0.06)] flex items-center justify-center">
      <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
        <path d="M1 8.5h9l2.5-2H3.5L1 8.5Z" fill="#9CA3AF" />
        <path d="M1 5h9l2.5-2H3.5L1 5Z" fill="#9CA3AF" />
        <path d="M1 1.5h9L12.5 4H3.5L1 1.5Z" fill="#9CA3AF" />
      </svg>
    </div>
  );
}

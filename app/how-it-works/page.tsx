import type { Metadata } from "next";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "The complete technical breakdown of how Layar tokenizes Indonesian trade invoices, from IoT cargo verification to investor yield distribution.",
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden pt-[60px]"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0D1710 50%, #0F0F0E 100%)" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.18) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black 20%, transparent 100%)",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-20%", right: "5%",
            width: "50vw", height: "50vw",
            maxWidth: "480px", maxHeight: "480px",
            background: "radial-gradient(ellipse at center, rgba(26,127,90,0.1) 0%, transparent 65%)",
          }}
        />
        <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.25)] to-transparent" />

        <div className="content-width pt-20 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] border border-[rgba(26,127,90,0.2)] px-3 py-1.5 rounded-full mb-7">
                  Full technical breakdown
                </div>
                <h1
                  className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.08] tracking-[-0.026em] mb-6"
                  style={{ fontSize: "clamp(34px, 5vw, 62px)" }}
                >
                  Five stages.
                  <br />One invoice.
                  <br />
                  <span style={{
                    background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                    Zero waiting.
                  </span>
                </h1>
                <p className="text-[#6B7280] text-[16px] leading-[1.72] max-w-lg">
                  Here is exactly what happens between the moment cargo is
                  loaded and the moment working capital lands in an SME&apos;s
                  account.
                </p>
              </ScrollReveal>
            </div>

            {/* Step count strip */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="flex items-end gap-3 pb-2">
                {["01", "02", "03", "04", "05"].map((n, i) => (
                  <div
                    key={n}
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div
                      className="w-full rounded-full"
                      style={{
                        height: `${20 + i * 10}px`,
                        background: i === 0 ? "rgba(26,127,90,0.6)" : `rgba(26,127,90,${0.12 - i * 0.015})`,
                      }}
                    />
                    <span className="text-[10px] font-mono" style={{ color: i === 0 ? "#1A7F5A" : "#374151" }}>
                      {n}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #FAFAF9)" }}
        />
      </div>

      {/* ── Stage sections ────────────────────────────────────── */}
      {HOW_IT_WORKS_STEPS.map((step, i) => (
        <section
          key={step.number}
          className={`section-padding ${i % 2 === 1 ? "bg-[#F5F5F3]" : "bg-[#FAFAF9]"}`}
        >
          <div className="content-width">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">

              {/* Text */}
              <div
                className={`lg:col-span-5 ${
                  i % 2 === 1 ? "lg:col-start-8 lg:row-start-1" : ""
                }`}
              >
                <ScrollReveal>
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className="font-[var(--font-geist-sans)] font-medium text-[11px] px-2.5 py-1 rounded-full"
                      style={{
                        background: "rgba(26,127,90,0.1)",
                        color: "#1A7F5A",
                      }}
                    >
                      {step.number}
                    </span>
                    <div className="h-px flex-1" style={{ background: "rgba(0,0,0,0.08)" }} />
                  </div>

                  <h2
                    className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.018em] mb-3"
                    style={{ fontSize: "clamp(22px, 3vw, 36px)" }}
                  >
                    {step.title}
                  </h2>
                  <p className="text-sm font-medium italic mb-5" style={{ color: "#C17D3C" }}>
                    {step.subtitle}
                  </p>
                  <p className="text-[#6B7280] leading-relaxed text-sm mb-8">
                    {step.body}
                  </p>

                  <ul className="space-y-3">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] mt-[7px] flex-shrink-0" />
                        <span className="text-sm text-[#6B7280] leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>

              {/* Diagram */}
              <div
                className={`lg:col-span-7 ${
                  i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                }`}
              >
                <ScrollReveal delay={0.12}>
                  <StepDiagram step={i} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── Timeline ──────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0D1710 50%, #0F0F0E 100%)" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.12) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%)",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.25)] to-transparent" />

        <div className="content-width section-padding relative z-10">
          <ScrollReveal>
            <p className="text-[11px] font-medium text-[#1A7F5A] uppercase tracking-[0.08em] mb-4">
              End-to-end timeline
            </p>
            <h2
              className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.18] tracking-[-0.02em] mb-14"
              style={{ fontSize: "clamp(24px, 3vw, 42px)" }}
            >
              One invoice, start to finish.
            </h2>
          </ScrollReveal>

          <InvoiceTimeline />
        </div>
      </section>
    </div>
  );
}

function StepDiagram({ step }: { step: number }) {
  const cardStyle = {
    background: "linear-gradient(145deg, #0D1A12 0%, #0A1410 100%)",
    border: "1px solid rgba(26,127,90,0.18)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
  };

  const diagrams = [
    // Step 0 - IoT Sensor Network
    <div key={0} className="rounded-[14px] overflow-hidden" style={cardStyle}>
      <div className="px-5 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.06em]">
          IoT Sensor Network
        </span>
        <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
          Live readings
        </span>
      </div>
      <div className="p-5" style={{ height: "300px" }}>
        <svg viewBox="0 0 340 240" fill="none" className="w-full h-full">
          {/* Sea background */}
          <rect width="340" height="240" fill="rgba(26,127,90,0.03)" rx="4" />

          {/* Ship hull */}
          <rect x="130" y="100" width="70" height="22" rx="4" fill="rgba(26,127,90,0.7)" />
          <rect x="148" y="80" width="34" height="20" rx="3" fill="rgba(26,127,90,0.45)" />
          <rect x="158" y="68" width="14" height="12" rx="2" fill="rgba(26,127,90,0.3)" />
          {/* Ship water line */}
          <path d="M 118 122 Q 160 128 202 122" stroke="rgba(26,127,90,0.2)" strokeWidth="1" />

          {/* Signal rings from mast */}
          <circle cx="165" cy="63" r="12" stroke="#C17D3C" strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
          <circle cx="165" cy="63" r="22" stroke="#C17D3C" strokeWidth="1" strokeDasharray="3 2" opacity="0.35" />
          <circle cx="165" cy="63" r="32" stroke="#C17D3C" strokeWidth="1" strokeDasharray="3 2" opacity="0.18" />

          {/* NLE cloud box */}
          <rect x="240" y="16" width="88" height="54" rx="8" fill="rgba(26,127,90,0.08)" stroke="rgba(26,127,90,0.22)" strokeWidth="1" />
          <text x="284" y="36" textAnchor="middle" fill="#1A7F5A" fontSize="10" fontWeight="600">NLE</text>
          <text x="284" y="52" textAnchor="middle" fill="#4B5563" fontSize="8">National Logistics</text>
          <text x="284" y="62" textAnchor="middle" fill="#4B5563" fontSize="8">Ecosystem</text>

          {/* Arrow ship → NLE */}
          <path d="M 198 68 Q 220 48, 238 42" stroke="rgba(26,127,90,0.5)" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arrowGreen)" />

          {/* Sensor badges */}
          {[
            { x: 8, y: 30, label: "Temp", value: "−2.4 °C", ok: true },
            { x: 8, y: 100, label: "Weight", value: "8.4 T", ok: true },
            { x: 8, y: 170, label: "GPS", value: "On route", ok: true },
          ].map((badge) => (
            <g key={badge.label} transform={`translate(${badge.x}, ${badge.y})`}>
              <rect width="90" height="40" rx="7" fill="rgba(255,255,255,0.04)" stroke="rgba(26,127,90,0.18)" strokeWidth="1" />
              <text x="10" y="16" fill="#4B5563" fontSize="8.5">{badge.label}</text>
              <text x="10" y="30" fill="white" fontSize="11" fontWeight="500">{badge.value}</text>
              {badge.ok && <circle cx="76" cy="12" r="4" fill="rgba(26,127,90,0.6)" />}
            </g>
          ))}

          <defs>
            <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 Z" fill="rgba(26,127,90,0.7)" />
            </marker>
          </defs>
        </svg>
      </div>
    </div>,

    // Step 1 - Token minting
    <div key={1} className="rounded-[14px] overflow-hidden" style={cardStyle}>
      <div className="px-5 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.06em]">
          Solana Invoice Token
        </span>
        <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
          SPL Token
        </span>
      </div>
      <div className="p-5 space-y-3" style={{ height: "300px", overflowY: "auto" }}>
        {/* Token header */}
        <div className="flex items-center gap-3 p-3 rounded-[8px]" style={{ background: "rgba(26,127,90,0.1)", border: "1px solid rgba(26,127,90,0.2)" }}>
          <div className="w-9 h-9 rounded-[7px] flex items-center justify-center flex-shrink-0" style={{ background: "#1A7F5A" }}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 2L14 12H2L8 2Z" fill="white" fillOpacity="0.9" />
            </svg>
          </div>
          <div>
            <div className="text-[13px] font-medium text-white">LAYAR-INV-0847</div>
            <div className="text-[10px]" style={{ color: "#4B5563" }}>SPL Token · Solana Mainnet</div>
          </div>
        </div>

        {[
          { k: "Cargo hash (SHA-256)", v: "a4f3c...8b21" },
          { k: "Invoice value", v: "Rp 847,250,000" },
          { k: "Route", v: "Ambon → Jakarta" },
          { k: "Buyer", v: "PT Sumber Makmur" },
          { k: "Maturity", v: "+30 days" },
          { k: "IoT verified", v: "✓ NLE confirmed" },
        ].map((row) => (
          <div
            key={row.k}
            className="flex items-center justify-between py-2 text-xs"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
          >
            <span style={{ color: "#4B5563" }}>{row.k}</span>
            <span className="font-medium text-white">{row.v}</span>
          </div>
        ))}
      </div>
    </div>,

    // Step 2 - Liquidity pool
    <div key={2} className="rounded-[14px] overflow-hidden" style={cardStyle}>
      <div className="px-5 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.06em]">
          Layar Liquidity Pool
        </span>
        <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
          Smart contract
        </span>
      </div>
      <div className="p-5 flex flex-col justify-center gap-5" style={{ height: "300px" }}>
        <div>
          <div className="flex items-center justify-between text-xs mb-2">
            <span style={{ color: "#4B5563" }}>Pool utilization</span>
            <span className="font-medium text-white">73%</span>
          </div>
          <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
            <div className="h-full rounded-full" style={{ width: "73%", background: "linear-gradient(90deg, #1A7F5A 0%, #22A673 100%)" }} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "TVL", value: "Rp 89.4M", color: "#1A7F5A" },
            { label: "APY", value: "12.4%", color: "#1A7F5A" },
            { label: "Investors", value: "1,240", color: "white" },
            { label: "Active loans", value: "47", color: "white" },
          ].map((s) => (
            <div
              key={s.label}
              className="p-3 rounded-[8px]"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="text-[10px] mb-1" style={{ color: "#4B5563" }}>{s.label}</div>
              <div className="font-[var(--font-geist-sans)] font-medium text-[15px]" style={{ color: s.color }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        <div className="text-[11px] text-center" style={{ color: "#374151" }}>
          Smart contract auto-matches invoices to available liquidity
        </div>
      </div>
    </div>,

    // Step 3 - BI Fast Disbursement
    <div key={3} className="rounded-[14px] overflow-hidden" style={cardStyle}>
      <div className="px-5 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.06em]">
          BI Fast Disbursement
        </span>
        <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
          &lt; 25s
        </span>
      </div>
      <div className="p-5 flex flex-col gap-5 justify-center" style={{ height: "300px" }}>
        {/* Amount */}
        <div className="text-center py-3">
          <div className="text-[11px] mb-1.5" style={{ color: "#4B5563" }}>Amount transferred</div>
          <div
            className="font-[var(--font-geist-sans)] font-medium tracking-[-0.03em]"
            style={{
              fontSize: "38px",
              background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Rp 677M
          </div>
          <div className="text-xs mt-1" style={{ color: "#4B5563" }}>80% of Rp 847M invoice</div>
        </div>

        {/* Transfer diagram */}
        <div className="flex items-center justify-between px-4">
          <div className="text-center">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-2"
              style={{ background: "rgba(26,127,90,0.15)", border: "1px solid rgba(26,127,90,0.3)" }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L14 12H2L8 2Z" fill="#1A7F5A" fillOpacity="0.8" />
              </svg>
            </div>
            <span className="text-[10px]" style={{ color: "#4B5563" }}>Layar Pool</span>
          </div>

          <div className="flex-1 mx-4 flex items-center gap-1.5">
            <div className="flex-1 h-px border-t border-dashed" style={{ borderColor: "rgba(26,127,90,0.4)" }} />
            <span
              className="text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap"
              style={{ color: "#1A7F5A", background: "rgba(26,127,90,0.1)" }}
            >
              BI Fast
            </span>
            <div className="flex-1 h-px border-t border-dashed" style={{ borderColor: "rgba(26,127,90,0.4)" }} />
          </div>

          <div className="text-center">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-2"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <span className="text-sm">🏦</span>
            </div>
            <span className="text-[10px]" style={{ color: "#4B5563" }}>SME Bank</span>
          </div>
        </div>

        {/* Note */}
        <div
          className="p-3 rounded-[8px] text-xs text-center"
          style={{ background: "rgba(26,127,90,0.06)", border: "1px solid rgba(26,127,90,0.12)", color: "#6B7280" }}
        >
          Cargo is still at sea. Working capital arrived in 14 minutes.
        </div>
      </div>
    </div>,

    // Step 4 - Repayment & yield
    <div key={4} className="rounded-[14px] overflow-hidden" style={cardStyle}>
      <div className="px-5 py-3.5 border-b border-[rgba(255,255,255,0.05)] flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#4B5563] uppercase tracking-[0.06em]">
          Repayment &amp; Yield Distribution
        </span>
        <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.12)] px-2 py-0.5 rounded-full">
          On-chain
        </span>
      </div>
      <div className="p-5 space-y-3" style={{ height: "300px" }}>
        {[
          { label: "Buyer pays invoice", amount: "Rp 847M", note: "Full face value", color: "white", top: true },
          { label: "Investor pool (92%)", amount: "Rp 779M", note: "Principal + pro-rata APY", color: "#1A7F5A", top: false },
          { label: "Protocol reserve (5%)", amount: "Rp 42M", note: "Ops + risk buffer", color: "#C17D3C", top: false },
          { label: "IoT + NLE costs (3%)", amount: "Rp 25M", note: "Sensor network", color: "#4B5563", top: false },
        ].map((row, i) => (
          <div key={row.label}>
            {i === 1 && <div className="h-px my-1" style={{ background: "rgba(255,255,255,0.06)" }} />}
            <div className="flex items-center justify-between text-xs">
              <div>
                <div style={{ color: "white" }} className="font-medium mb-0.5">{row.label}</div>
                <div style={{ color: "#4B5563" }}>{row.note}</div>
              </div>
              <div className="font-[var(--font-geist-sans)] font-medium text-[13px]" style={{ color: row.color }}>
                {row.amount}
              </div>
            </div>
          </div>
        ))}

        <div
          className="mt-2 p-3 rounded-[8px] text-xs"
          style={{ background: "rgba(255,255,255,0.04)", color: "#4B5563" }}
        >
          Invoice NFT burned on-chain. Cycle complete.
        </div>
      </div>
    </div>,
  ];

  return diagrams[step] || <div className="h-[320px] rounded-[14px]" style={cardStyle} />;
}

function InvoiceTimeline() {
  const events = [
    { time: "0:00", label: "Cargo loaded", detail: "IoT sensors activated, NLE record created", color: "#4B5563", phase: "start" },
    { time: "0:02", label: "Sensor readings complete", detail: "Temp, weight, GPS all nominal", color: "#C17D3C", phase: "verify" },
    { time: "0:04", label: "Invoice submitted", detail: "SME submits via Layar app or API", color: "#C17D3C", phase: "verify" },
    { time: "0:06", label: "Token minted", detail: "NFT created on Solana with cargo hash", color: "#1A7F5A", phase: "active" },
    { time: "0:09", label: "Pool funded", detail: "Smart contract matches to investor liquidity", color: "#1A7F5A", phase: "active" },
    { time: "0:14", label: "Disbursement complete", detail: "BI Fast transfer to SME account confirmed", color: "#22A673", phase: "done" },
    { time: "+30d", label: "Buyer repays", detail: "Invoice settled, NFT burned", color: "#4B5563", phase: "settle" },
    { time: "+30d", label: "Yield distributed", detail: "Investors receive principal + 12.4% APY", color: "#4B5563", phase: "settle" },
  ];

  return (
    <div className="relative">
      {/* Vertical line */}
      <div
        className="absolute top-0 bottom-0 w-px"
        style={{ left: "88px", background: "rgba(255,255,255,0.06)" }}
      />

      <div className="space-y-5">
        {events.map((event, i) => (
          <ScrollReveal key={i} delay={i * 0.05}>
            <div className="grid gap-6 items-start" style={{ gridTemplateColumns: "88px 1fr" }}>
              {/* Time */}
              <div className="text-right pr-1">
                <span className="font-mono text-xs" style={{ color: "#4B5563" }}>
                  {event.time}
                </span>
              </div>

              {/* Dot + content */}
              <div className="flex items-start gap-4">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1"
                  style={{
                    backgroundColor: event.color,
                    marginLeft: "-5px",
                    boxShadow: event.phase === "done" ? `0 0 8px ${event.color}60` : "none",
                  }}
                />
                <div>
                  <div
                    className="text-sm font-medium mb-0.5"
                    style={{ color: event.phase === "active" || event.phase === "done" ? "white" : "#6B7280" }}
                  >
                    {event.label}
                  </div>
                  <div className="text-xs" style={{ color: "#374151" }}>{event.detail}</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

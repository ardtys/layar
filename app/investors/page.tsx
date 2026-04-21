import type { Metadata } from "next";
import PoolStats from "@/components/investors/PoolStats";
import ReturnBreakdown from "@/components/investors/ReturnBreakdown";
import FAQAccordion from "@/components/investors/FAQAccordion";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = {
  title: "For Investors",
  description:
    "Earn 12.4% APY from IoT-verified Indonesian trade invoices. 0.3% default rate. OJK Sandbox registered. Real-world asset yield from Tol Laut shipments.",
};

export default function InvestorsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden pt-[60px]"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0D1710 40%, #0F0F0E 100%)" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.2) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 90% 70% at 60% 50%, black 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 60% 50%, black 30%, transparent 100%)",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-10%", right: "-5%", width: "60vw", height: "60vw",
            maxWidth: "600px", maxHeight: "600px",
            background: "radial-gradient(ellipse at center, rgba(26,127,90,0.12) 0%, transparent 65%)",
          }}
        />
        {/* Top accent */}
        <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.3)] to-transparent" />

        <div className="content-width py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* Left - headline */}
            <div className="lg:col-span-6">
              <ScrollReveal>
                <p className="text-[11px] font-medium text-[#1A7F5A] uppercase tracking-[0.1em] mb-6">
                  For institutional &amp; retail investors
                </p>
                <h1
                  className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.08] tracking-[-0.026em] mb-7"
                  style={{ fontSize: "clamp(36px, 5.5vw, 68px)" }}
                >
                  Yield from
                  <br />
                  <span style={{
                    background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                    real cargo.
                  </span>
                  <br />
                  Not speculation.
                </h1>
                <p className="text-[#6B7280] text-[16px] leading-[1.72] max-w-lg">
                  Every invoice is backed by a verified shipment. IoT sensors
                  confirm the cargo before a single rupiah is deployed. 12.4%
                  APY. 0.3% default rate.
                </p>
              </ScrollReveal>
            </div>

            {/* Right - live metrics */}
            <div className="lg:col-span-6">
              <ScrollReveal delay={0.1}>
                <div
                  className="rounded-[16px] overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {/* Card header */}
                  <div className="px-6 py-4 border-b border-[rgba(255,255,255,0.06)] flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#6B7280] uppercase tracking-[0.07em]">
                      Pool performance
                    </span>
                    <span className="flex items-center gap-1.5 text-[11px] text-[#1A7F5A]">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
                        <span className="relative rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
                      </span>
                      Live
                    </span>
                  </div>

                  {/* APY hero number */}
                  <div className="px-6 pt-8 pb-6 border-b border-[rgba(255,255,255,0.05)]">
                    <div className="text-[11px] text-[#4B5563] mb-2">Current APY</div>
                    <div
                      className="font-[var(--font-geist-sans)] font-medium tracking-[-0.04em] leading-none"
                      style={{
                        fontSize: "72px",
                        background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      12.4%
                    </div>
                    <div className="text-xs text-[#374151] mt-2">Locked at time of funding · not floating</div>
                  </div>

                  {/* Stats grid */}
                  <div className="grid grid-cols-3 divide-x divide-[rgba(255,255,255,0.05)]">
                    {[
                      { label: "Default rate", value: "0.3%", sub: "Historical" },
                      { label: "Avg duration", value: "28d", sub: "14-45 days" },
                      { label: "Min invest", value: "Rp 1M", sub: "~$65 USD" },
                    ].map((s) => (
                      <div key={s.label} className="px-4 py-5">
                        <div className="text-[10px] text-[#4B5563] mb-1.5">{s.label}</div>
                        <div className="font-[var(--font-geist-sans)] font-medium text-white text-lg tracking-[-0.015em]">
                          {s.value}
                        </div>
                        <div className="text-[10px] text-[#374151] mt-0.5">{s.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Bottom fade to white */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #FAFAF9)" }}
        />
      </div>

      {/* Pool stats */}
      <PoolStats />

      {/* Return breakdown */}
      <ReturnBreakdown />

      {/* ── Risk disclosure ───────────────────────────────────── */}
      <section className="section-padding bg-[#F5F5F3]">
        <div className="content-width">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
                  Risk disclosure
                </p>
                <h2
                  className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.2] tracking-[-0.015em] mb-4"
                  style={{ fontSize: "clamp(24px, 3vw, 36px)" }}
                >
                  What you should know before investing.
                </h2>
                <p className="text-xs text-[#9CA3AF] leading-relaxed">
                  Regulatory disclosure required under OJK Sandbox guidelines.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-5">
                {[
                  {
                    title: "Regulatory status",
                    body: "Layar operates under the OJK Sandbox Program for financial technology innovation. This does not constitute a full P2P lending license (POJK 10/2022). A license application is in progress.",
                  },
                  {
                    title: "Credit risk",
                    body: "Despite a 0.3% historical default rate, invoice defaults are possible. In a default scenario, the 20% escrow buffer is the first line of recovery, but principal loss cannot be excluded. This is not a guaranteed return instrument.",
                  },
                  {
                    title: "Liquidity",
                    body: "Pool shares are not freely tradeable on secondary markets. Liquidity is available on invoice maturity (14-45 days). Do not invest capital you may need before maturity.",
                  },
                  {
                    title: "Smart contract risk",
                    body: "Layar contracts on Solana have been audited. As with any on-chain system, contract vulnerabilities remain a residual risk. Audit report available on request.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-[12px] bg-white border border-[rgba(0,0,0,0.07)] flex gap-5"
                  >
                    <div className="w-0.5 rounded-full bg-[rgba(0,0,0,0.08)] flex-shrink-0 self-stretch" />
                    <div>
                      <div className="text-sm font-medium text-[#1C1C1A] mb-1.5">{item.title}</div>
                      <div className="text-sm text-[#6B7280] leading-relaxed">{item.body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion />

      {/* ── Invest CTA ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0F0F0E 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 20% 50%, rgba(26,127,90,0.08) 0%, transparent 65%)",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.25)] to-transparent" />

        <div className="content-width py-24 lg:py-32 relative z-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6">
                <h2
                  className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.1] tracking-[-0.022em] mb-5"
                  style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
                >
                  Ready to join
                  <br />
                  the liquidity pool?
                </h2>
                <p className="text-[#4B5563] text-sm leading-relaxed max-w-sm">
                  Institutional partners: contact us directly for large commitments,
                  custom tranche structures, and OJK documentation.
                </p>
              </div>

              <div className="lg:col-span-5 lg:col-start-8">
                <div className="flex flex-col gap-3">
                  <button
                    disabled
                    className="w-full py-4 px-6 rounded-[10px] border border-[rgba(255,255,255,0.08)] text-[#6B7280] text-sm font-medium cursor-not-allowed flex items-center justify-center gap-2.5"
                    aria-label="Connect wallet (coming soon)"
                  >
                    <svg width="18" height="16" viewBox="0 0 18 16" fill="none">
                      <rect x="0.5" y="2.5" width="17" height="13" rx="2.5" stroke="currentColor"/>
                      <path d="M0.5 5.5h17" stroke="currentColor"/>
                      <rect x="12" y="8.5" width="3" height="3" rx="1" fill="currentColor"/>
                    </svg>
                    Connect wallet
                    <span className="text-[10px] text-[#374151] bg-[rgba(255,255,255,0.06)] px-2 py-0.5 rounded-full">
                      coming soon
                    </span>
                  </button>

                  <a
                    href="mailto:investors@layar.id"
                    className="w-full py-4 px-6 rounded-[10px] text-white text-sm font-medium text-center transition-all duration-[400ms]"
                    style={{
                      background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                      boxShadow: "0 4px 16px rgba(26,127,90,0.3)",
                    }}
                  >
                    Contact investor relations →
                  </a>

                  <p className="text-center text-[11px] text-[#374151] mt-1">
                    OJK Sandbox registered · Not financial advice · Min Rp 1M
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

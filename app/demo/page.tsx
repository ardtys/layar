import type { Metadata } from "next";
import DemoFlow from "@/components/demo/DemoFlow";

export const metadata: Metadata = {
  title: "Interactive Demo",
  description:
    "Simulate the complete Layar invoice tokenization flow, from cargo verification to SME disbursement. No login required.",
};

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">

      {/* ── Header ───────────────────────────────────────────── */}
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
            maskImage: "radial-gradient(ellipse 100% 80% at 30% 50%, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 100% 80% at 30% 50%, black 0%, transparent 100%)",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-20%", left: "-10%",
            width: "55vw", height: "55vw",
            maxWidth: "500px", maxHeight: "500px",
            background: "radial-gradient(ellipse at center, rgba(26,127,90,0.1) 0%, transparent 65%)",
          }}
        />
        <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.25)] to-transparent" />

        <div className="content-width pt-16 pb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] border border-[rgba(26,127,90,0.2)] px-3 py-1.5 rounded-full mb-7">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
                  <span className="relative rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
                </span>
                Interactive demo · No login required
              </div>
              <h1
                className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.08] tracking-[-0.026em] mb-6"
                style={{ fontSize: "clamp(34px, 5vw, 60px)" }}
              >
                A shipment.
                <br />An invoice.
                <br />
                <span style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}>
                  14 minutes to cash.
                </span>
              </h1>
              <p className="text-[#6B7280] text-[15px] leading-[1.72] max-w-lg">
                Walk through the complete Layar flow, from invoice creation
                to disbursement receipt. All data is generated locally.
                No transactions, no wallet, no risk.
              </p>
            </div>

            {/* Step indicators */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="space-y-3">
                {[
                  { n: "01", label: "Create invoice", desc: "Enter shipment details" },
                  { n: "02", label: "IoT verification", desc: "Sensors validate the cargo" },
                  { n: "03", label: "Token minted", desc: "Invoice becomes an on-chain asset" },
                  { n: "04", label: "Funding progress", desc: "Investor pool fills to threshold" },
                  { n: "05", label: "Disbursement", desc: "Capital arrives in 14 minutes" },
                ].map((step, i) => (
                  <div
                    key={step.n}
                    className="flex items-center gap-4 px-4 py-3 rounded-[10px] transition-colors"
                    style={{
                      background: i === 0 ? "rgba(26,127,90,0.08)" : "rgba(255,255,255,0.03)",
                      border: i === 0 ? "1px solid rgba(26,127,90,0.18)" : "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <span
                      className="font-[var(--font-geist-sans)] text-xs font-medium w-7 flex-shrink-0"
                      style={{ color: i === 0 ? "#1A7F5A" : "#374151" }}
                    >
                      {step.n}
                    </span>
                    <div>
                      <div
                        className="text-[13px] font-medium"
                        style={{ color: i === 0 ? "white" : "#4B5563" }}
                      >
                        {step.label}
                      </div>
                      <div className="text-[11px]" style={{ color: i === 0 ? "#4B5563" : "#2D3748" }}>
                        {step.desc}
                      </div>
                    </div>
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

      {/* ── Demo flow ─────────────────────────────────────────── */}
      <div className="content-width section-padding">
        <DemoFlow />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { TEAM } from "@/lib/constants";
import RoadmapTimeline from "@/components/shared/RoadmapTimeline";
import ScrollReveal from "@/components/shared/ScrollReveal";

export const metadata: Metadata = {
  title: "About Layar",
  description:
    "We built Layar because Eastern Indonesia's trade economy deserves better than 60-day payment cycles. The team, the mission, the roadmap.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF9]">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden pt-[60px]"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0C1510 45%, #0F0F0E 100%)" }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.18) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage: "radial-gradient(ellipse 85% 75% at 20% 55%, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 20% 55%, black 0%, transparent 100%)",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-15%", left: "-8%",
            width: "55vw", height: "55vw",
            maxWidth: "520px", maxHeight: "520px",
            background: "radial-gradient(ellipse at center, rgba(26,127,90,0.1) 0%, transparent 65%)",
          }}
        />
        {/* Top accent */}
        <div className="absolute top-[60px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.25)] to-transparent" />

        <div className="content-width pt-20 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] border border-[rgba(26,127,90,0.2)] px-3 py-1.5 rounded-full mb-7">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
                    <span className="relative rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
                  </span>
                  Our purpose
                </div>
                <h1
                  className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.08] tracking-[-0.026em] mb-7"
                  style={{ fontSize: "clamp(32px, 5vw, 60px)" }}
                >
                  Eastern Indonesia
                  <br />ships the world&apos;s
                  <br />
                  <span style={{
                    background: "linear-gradient(135deg, #C17D3C 0%, #D4924E 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                    spices, fish, cocoa.
                  </span>
                  <br />
                  The money shouldn&apos;t
                  <br />arrive last.
                </h1>
                <p className="text-[#6B7280] text-[16px] leading-[1.72] max-w-xl">
                  We built Layar because the gap between when cargo leaves a
                  port in Ambon and when an SME gets paid is not a technical
                  problem. IoT sensors, Solana,
                  and the NLE exist. We connected them.
                </p>
              </ScrollReveal>
            </div>

            {/* Right: stat cards */}
            <div className="lg:col-span-5 hidden lg:flex flex-col gap-3">
              {[
                { value: "Rp 8.4T", label: "Eastern maritime trade annually", color: "#1A7F5A" },
                { value: "30-90 days", label: "Average SME payment wait", color: "#C17D3C" },
                { value: "14 min", label: "Layar disbursement time", color: "#1A7F5A" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 px-5 py-4 rounded-[12px]"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <span
                    className="font-[var(--font-geist-sans)] font-medium text-[22px] tracking-[-0.02em] flex-shrink-0"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-[13px] text-[#6B7280] leading-snug">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #FAFAF9)" }}
        />
      </div>

      {/* ── Mission ───────────────────────────────────────────── */}
      <section className="section-padding bg-[#FAFAF9]">
        <div className="content-width">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            <div className="lg:col-span-4">
              <ScrollReveal>
                <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
                  Mission
                </p>
                <h2
                  className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em] mb-6"
                  style={{ fontSize: "clamp(24px, 3vw, 38px)" }}
                >
                  Make trade finance
                  <br />as fast as the trade.
                </h2>
                <p className="text-[#6B7280] leading-relaxed text-sm mb-4">
                  Indonesia processes Rp 8.4 trillion in Eastern maritime
                  trade annually. More than 70% is carried by SME operators
                  who wait 30-90 days for payment on each shipment.
                  That&apos;s capital trapped at sea.
                </p>
                <p className="text-[#6B7280] leading-relaxed text-sm">
                  Layar takes the cargo data that already exists in the NLE,
                  including sensor readings, GPS waypoints, weight logs, and converts
                  it into a financial primitive. An invoice you can settle
                  today. Backed by a shipment you can track in real time.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-8">
              <ScrollReveal delay={0.1}>
                <div className="space-y-4">
                  {[
                    {
                      title: "We are not a bank.",
                      body: "Banks require collateral, credit history, and relationship bankers. Most SMEs in Eastern Indonesia have cargo, buyers, and a track record, but none of the paperwork a bank wants. Layar uses what they already have.",
                      accent: "#1A7F5A",
                    },
                    {
                      title: "We are not a crypto project.",
                      body: "Solana is infrastructure, not the product. The product is 14-minute working capital for the person loading tuna in Ternate at 4am. The blockchain is just the settlement layer that doesn't require a clearing house.",
                      accent: "#C17D3C",
                    },
                    {
                      title: "We are from here.",
                      body: "Our founding team grew up along these shipping lanes. We know what it means when a boat comes back empty. Return cargo is a real problem with a real economic cost. We built the solution with that in mind.",
                      accent: "#1A7F5A",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex gap-5 p-6 rounded-[14px] bg-white"
                      style={{
                        border: "1px solid rgba(0,0,0,0.07)",
                        boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                      }}
                    >
                      <div
                        className="w-0.5 rounded-full flex-shrink-0 self-stretch"
                        style={{ backgroundColor: item.accent, opacity: 0.5 }}
                      />
                      <div>
                        <h3 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] mb-2 text-[15px]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#6B7280] leading-relaxed">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────── */}
      <section className="section-padding bg-[#F5F5F3]">
        <div className="content-width">
          <ScrollReveal>
            <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
              The team
            </p>
            <h2
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em] mb-12"
              style={{ fontSize: "clamp(24px, 3vw, 42px)" }}
            >
              Built by people from the route.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.08}>
                <div
                  className="rounded-[14px] overflow-hidden group"
                  style={{
                    background: "linear-gradient(145deg, #0D1F18 0%, #0A1610 100%)",
                    border: "1px solid rgba(26,127,90,0.18)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  }}
                >
                  {/* Top accent strip */}
                  <div
                    className="h-0.5 w-full"
                    style={{ background: "linear-gradient(90deg, #1A7F5A 0%, rgba(26,127,90,0.2) 100%)" }}
                  />

                  <div className="p-6">
                    {/* Avatar */}
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center mb-5"
                      style={{
                        background: "rgba(26,127,90,0.15)",
                        border: "1px solid rgba(26,127,90,0.3)",
                      }}
                    >
                      <span
                        className="font-[var(--font-geist-sans)] font-medium text-sm"
                        style={{ color: "#1A7F5A" }}
                      >
                        {member.name
                          .split(" ")
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>

                    {/* Name & role */}
                    <h3 className="font-[var(--font-geist-sans)] font-medium text-white text-[14px] mb-0.5">
                      {member.name}
                    </h3>
                    <p className="text-[12px] font-medium mb-4" style={{ color: "#1A7F5A" }}>
                      {member.role}
                    </p>

                    {/* Divider */}
                    <div className="h-px mb-4" style={{ background: "rgba(255,255,255,0.06)" }} />

                    {/* Bio */}
                    <p className="text-[12px] text-[#6B7280] leading-relaxed mb-4">
                      {member.bio}
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-[11px]" style={{ color: "#374151" }}>
                      <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                        <circle cx="5" cy="4" r="2" stroke="currentColor" strokeWidth="1" />
                        <path
                          d="M5 11C5 11 1 7.5 1 4a4 4 0 018 0C9 7.5 5 11 5 11z"
                          stroke="currentColor"
                          strokeWidth="1"
                          fill="none"
                        />
                      </svg>
                      {member.location}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ───────────────────────────────────────────── */}
      <section className="section-padding bg-[#FAFAF9]">
        <div className="content-width">
          <ScrollReveal>
            <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
              Where we&apos;re going
            </p>
            <h2
              className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em] mb-14"
              style={{ fontSize: "clamp(24px, 3vw, 42px)" }}
            >
              From pilot to national infrastructure.
            </h2>
          </ScrollReveal>

          <RoadmapTimeline />
        </div>
      </section>

      {/* ── Partners ──────────────────────────────────────────── */}
      <section className="section-padding bg-[#F5F5F3]">
        <div className="content-width">
          <ScrollReveal>
            <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-10 text-center">
              Built with and for
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: "NLE Indonesia", abbr: "NLE" },
              { name: "Kemenhub RI", abbr: "KM" },
              { name: "OJK Sandbox", abbr: "OJK" },
              { name: "Solana Foundation", abbr: "SOL" },
              { name: "Bank Indonesia", abbr: "BI" },
              { name: "HIPMI Maluku", abbr: "HM" },
            ].map((partner, i) => (
              <ScrollReveal key={partner.name} delay={i * 0.05}>
                <div
                  className="flex flex-col items-center gap-3 p-5 rounded-[14px]"
                  style={{
                    background: "white",
                    border: "1px solid rgba(0,0,0,0.07)",
                    boxShadow: "0 1px 6px rgba(0,0,0,0.04)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center"
                    style={{ background: "rgba(26,127,90,0.07)" }}
                  >
                    <span
                      className="font-[var(--font-geist-sans)] font-medium text-[10px]"
                      style={{ color: "#1A7F5A" }}
                    >
                      {partner.abbr}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#9CA3AF] text-center leading-tight">
                    {partner.name}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #0A0F0C 0%, #0F0F0E 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 50% 70% at 50% 50%, rgba(26,127,90,0.07) 0%, transparent 65%)",
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(26,127,90,0.2)] to-transparent" />

        <div className="content-width py-20 relative z-10 text-center">
          <ScrollReveal>
            <p className="text-[11px] font-medium text-[#1A7F5A] uppercase tracking-[0.1em] mb-5">
              Join us
            </p>
            <h2
              className="font-[var(--font-geist-sans)] font-medium text-white leading-[1.1] tracking-[-0.022em] mb-5"
              style={{ fontSize: "clamp(26px, 4vw, 48px)" }}
            >
              We&apos;re still early.
              <br />There&apos;s room for you.
            </h2>
            <p className="text-[#4B5563] text-sm leading-relaxed max-w-md mx-auto mb-8">
              Whether you&apos;re a shipper, an investor, a port authority, or just
              someone who cares about Eastern Indonesia&apos;s economy, we&apos;d like
              to hear from you.
            </p>
            <a
              href="mailto:hello@layar.id"
              className="inline-flex items-center gap-2 py-3.5 px-7 rounded-[10px] text-white text-sm font-medium transition-all duration-[400ms] hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                boxShadow: "0 4px 20px rgba(26,127,90,0.28)",
              }}
            >
              Get in touch →
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const secondaryTestimonials = [
  {
    initials: "SR",
    name: "Siti Rahayu",
    role: "Director, PT Bintang Timur · Sorong",
    quote:
      "Our investors trusted us immediately because the invoice is on the blockchain, not just paper.",
  },
  {
    initials: "AK",
    name: "Ahmad Kurniawan",
    role: "Finance Manager, Koperasi Tani Bitung",
    quote:
      "The 14-minute disbursement is not a promise. We have experienced it four times in the past month.",
  },
  {
    initials: "FN",
    name: "Fatimah Nasution",
    role: "Owner, CV Sumber Rejeki · Ambon",
    quote:
      "No special bank relationship needed. As long as the cargo is verified, the capital flows.",
  },
];

export default function Testimonial() {
  return (
    <section className="bg-[#FAFAF9] relative overflow-hidden">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(0,0,0,0.07)] to-transparent" />
      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(0,0,0,0.07)] to-transparent" />

      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.08) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 100%)",
        }}
      />

      {/* Background watermark text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span
          className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-none whitespace-nowrap"
          style={{ fontSize: "clamp(120px, 18vw, 240px)", opacity: 0.03, letterSpacing: "-0.04em" }}
        >
          Layar
        </span>
      </div>

      <div className="content-width py-24 lg:py-32 relative z-10">

        {/* ── Eyebrow ── */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-16 text-center"
        >
          From our partners
        </motion.p>

        {/* ── Primary quote ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20"
        >
          {/* Left - attribution vertical bar */}
          <div className="lg:col-span-1 hidden lg:flex flex-col items-center pt-2">
            <div className="w-px flex-1 bg-gradient-to-b from-[#1A7F5A] to-transparent max-h-[180px]" />
          </div>

          {/* Center - quote */}
          <div className="lg:col-span-8">
            {/* Opening mark */}
            <div
              className="font-[var(--font-geist-sans)] text-[#1A7F5A] leading-none mb-6 select-none"
              style={{ fontSize: "72px", lineHeight: "0.7" }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <blockquote>
              <p
                className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.38] tracking-[-0.014em] mb-10"
                style={{ fontSize: "clamp(20px, 2.8vw, 32px)" }}
              >
                We used to wait 60 days for payment from buyers in
                Jakarta. Now, the moment the ship leaves Ternate, the
                money is already in our account. I can immediately buy{" "}
                <em className="not-italic text-[#9CA3AF]">
                  return cargo
                </em>{" "}
                . The ship no longer comes back empty.
              </p>

              <footer className="flex items-center gap-5">
                {/* Avatar */}
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-medium text-[#1A7F5A]"
                  style={{
                    background: "linear-gradient(135deg, rgba(26,127,90,0.12) 0%, rgba(26,127,90,0.06) 100%)",
                    border: "1px solid rgba(26,127,90,0.2)",
                  }}
                >
                  BH
                </div>

                <div>
                  <div className="text-sm font-medium text-[#1C1C1A]">
                    Hasan Mahmud
                  </div>
                  <div className="text-xs text-[#9CA3AF] mt-0.5">
                    Owner, UD Harapan Maluku · Ternate, North Maluku
                  </div>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-6 bg-[rgba(0,0,0,0.08)] ml-2" />

                {/* Partner tag */}
                <div className="hidden md:flex items-center gap-1.5 ml-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A]" />
                  <span className="text-[11px] text-[#9CA3AF]">Layar partner since Feb 2025</span>
                </div>
              </footer>
            </blockquote>
          </div>

          {/* Right - context card */}
          <div className="lg:col-span-3 hidden lg:flex items-center justify-end">
            <div
              className="w-full rounded-[12px] p-5 border border-[rgba(0,0,0,0.07)] bg-white"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
            >
              <div className="text-[10px] text-[#9CA3AF] uppercase tracking-[0.06em] mb-4">
                This invoice
              </div>
              {[
                { k: "Value", v: "Rp 920M" },
                { k: "Disbursed", v: "Rp 736M" },
                { k: "Time", v: "13 min" },
                { k: "Route", v: "Ternate → SBY" },
                { k: "APY locked", v: "12.4%" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between py-2 border-b border-[rgba(0,0,0,0.04)] last:border-0 text-xs"
                >
                  <span className="text-[#9CA3AF]">{row.k}</span>
                  <span className="font-medium text-[#1C1C1A]">{row.v}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Secondary testimonials grid ── */}
        <div
          className="pt-12 border-t border-[rgba(0,0,0,0.06)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {secondaryTestimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease }}
                className="rounded-[12px] p-5 border border-[rgba(0,0,0,0.07)] bg-white"
                style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.04)" }}
              >
                {/* Mini quote mark */}
                <div
                  className="text-[#1A7F5A] font-[var(--font-geist-sans)] leading-none mb-3 select-none"
                  style={{ fontSize: "32px", lineHeight: "0.8", opacity: 0.5 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed mb-5">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-medium text-[#1A7F5A]"
                    style={{
                      background: "rgba(26,127,90,0.08)",
                      border: "1px solid rgba(26,127,90,0.15)",
                    }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#1C1C1A]">{t.name}</div>
                    <div className="text-[11px] text-[#9CA3AF]">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

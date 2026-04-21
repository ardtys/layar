import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

function LayarLogoSVG({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Layar logo"
    >
      {/* Left triangle - green */}
      <polygon points="50,5 10,78 50,78" fill="#1A7F5A" />
      {/* Right triangle - amber */}
      <polygon points="50,5 88,62 50,78" fill="#C17D3C" />
      {/* Trunk */}
      <rect x="45" y="78" width="10" height="16" rx="2" fill="#1A7F5A" />
      {/* Base line */}
      <line x1="30" y1="94" x2="70" y2="94" stroke="#1A7F5A" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.35" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0A0A09] relative overflow-hidden">
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.07)] to-transparent" />

      {/* Ambient glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 100% at 15% 100%, rgba(26,127,90,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="content-width pt-16 pb-10 relative z-10">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand - 5 cols */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <span className="flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.06]">
                <LayarLogoSVG size={34} />
              </span>
              <span className="font-[var(--font-geist-sans)] font-medium text-[15px] tracking-[-0.012em] text-white">
                Layar
              </span>
            </Link>

            <p className="text-[#4B5563] text-sm leading-relaxed max-w-[280px] mb-6">
              Tokenizing Eastern Indonesia&apos;s trade invoices. Working
              capital in 14 minutes, backed by real cargo on the NLE.
            </p>

            {/* Status pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(26,127,90,0.2)] bg-[rgba(26,127,90,0.06)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1A7F5A] opacity-50" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
              </span>
              <span className="text-[11px] text-[#1A7F5A] font-medium">
                OJK Sandbox · NLE Live
              </span>
            </div>
          </div>

          {/* Nav - 3 cols */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[10px] font-medium text-[#374151] uppercase tracking-[0.1em] mb-5">
              Platform
            </p>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[13px] text-[#6B7280] hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal - 2 cols */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-medium text-[#374151] uppercase tracking-[0.1em] mb-5">
              Legal
            </p>
            <div className="flex flex-col gap-3">
              {["Privacy Policy", "Terms of Service", "Risk Disclosure", "OJK Registration"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-[13px] text-[#4B5563] cursor-default select-none flex items-center gap-1.5"
                  >
                    {item}
                    <span className="text-[10px] text-[#374151] bg-[rgba(255,255,255,0.05)] px-1.5 py-[3px] rounded-full leading-none">
                      soon
                    </span>
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[rgba(255,255,255,0.05)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[11px] text-[#374151]">
            © 2025 PT Layar Teknologi Nusantara. All rights reserved.
          </p>
          <p className="text-[11px] text-[#4B5563] max-w-sm text-left md:text-right leading-relaxed">
            Layar operates under the OJK Sandbox Program. Investments carry
            risk. Past performance does not guarantee future returns.
          </p>
        </div>
      </div>
    </footer>
  );
}

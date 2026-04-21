"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) { setScrolled(true); return; }

    const sentinel = document.getElementById("hero-sentinel");
    if (!sentinel) { setScrolled(true); return; }

    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navBg = scrolled || !isHome
    ? "bg-[rgba(250,250,249,0.92)] backdrop-blur-md border-b border-[rgba(0,0,0,0.07)] shadow-[0_1px_0_rgba(0,0,0,0.04)]"
    : "bg-transparent border-b border-transparent";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="content-width">
          <div className="flex items-center justify-between h-[60px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0" aria-label="Layar home">
              {/* Mark */}
              <Image
                src="/layar-logo.png"
                alt="Layar logo"
                width={34}
                height={34}
                className="w-[34px] h-[34px] object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-[1.06]"
                priority
              />
              {/* Wordmark */}
              <span className="font-[var(--font-geist-sans)] font-medium text-[15px] tracking-[-0.012em] text-[#1C1C1A]">
                Layar
              </span>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-0.5" role="list">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    role="listitem"
                    className={`relative px-3.5 py-2 rounded-[7px] text-[13.5px] transition-colors duration-200 ${
                      active
                        ? "text-[#1C1C1A] bg-[rgba(0,0,0,0.06)]"
                        : "text-[#6B7280] hover:text-[#1C1C1A] hover:bg-[rgba(0,0,0,0.04)]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1A7F5A]" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA + mobile toggle */}
            <div className="flex items-center gap-2">
              <Link
                href="/demo"
                className="hidden md:inline-flex items-center px-4 py-2 rounded-[8px] text-[13px] font-medium text-[#1C1C1A] border border-[rgba(0,0,0,0.15)] hover:border-[rgba(0,0,0,0.3)] hover:bg-[rgba(0,0,0,0.03)] transition-all duration-200"
              >
                Get early access
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden p-2 rounded-[7px] text-[#6B7280] hover:text-[#1C1C1A] hover:bg-[rgba(0,0,0,0.05)] transition-colors"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 bg-[#FAFAF9]"
          style={{ paddingTop: "60px" }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="content-width py-8 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3.5 rounded-[10px] text-base transition-colors ${
                  pathname === link.href
                    ? "text-[#1C1C1A] bg-[rgba(0,0,0,0.05)] font-medium"
                    : "text-[#6B7280] hover:text-[#1C1C1A] hover:bg-[rgba(0,0,0,0.03)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-5 border-t border-[rgba(0,0,0,0.07)]">
              <Link
                href="/demo"
                onClick={() => setMobileOpen(false)}
                className="block w-full px-4 py-3.5 rounded-[10px] text-base font-medium text-center text-white transition-colors"
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                }}
              >
                Get early access
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

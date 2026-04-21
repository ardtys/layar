"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";
import ScrollReveal from "@/components/shared/ScrollReveal";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-padding bg-[#FAFAF9]">
      <div className="content-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* ── Sticky header ── */}
          <div className="lg:col-span-4">
            <ScrollReveal>
              <p className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-[0.08em] mb-4">
                Common questions
              </p>
              <h2
                className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] leading-[1.18] tracking-[-0.02em] mb-5"
                style={{ fontSize: "clamp(26px, 3.5vw, 42px)" }}
              >
                What investors
                <br />actually ask.
              </h2>
              <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
                Real questions from partners considering the liquidity pool.
                Answered directly. No sales language.
              </p>

              {/* Navigation dots */}
              <div className="hidden lg:flex flex-col gap-2">
                {FAQ_ITEMS.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex items-center gap-3 text-left group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300"
                      style={{
                        backgroundColor: open === i ? "#1A7F5A" : "rgba(0,0,0,0.12)",
                        transform: open === i ? "scale(1.3)" : "scale(1)",
                      }}
                    />
                    <span
                      className="text-[12px] leading-snug transition-colors duration-200"
                      style={{ color: open === i ? "#1C1C1A" : "#9CA3AF" }}
                    >
                      {item.question.split("?")[0].slice(0, 40)}…
                    </span>
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* ── Accordion items ── */}
          <div className="lg:col-span-8">
            <div className="space-y-2">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <ScrollReveal key={i} delay={i * 0.04}>
                    <div
                      className="rounded-[12px] overflow-hidden transition-all duration-300"
                      style={{
                        border: isOpen
                          ? "1px solid rgba(26,127,90,0.2)"
                          : "1px solid rgba(0,0,0,0.07)",
                        background: isOpen ? "rgba(26,127,90,0.02)" : "white",
                        boxShadow: isOpen
                          ? "0 4px 20px rgba(26,127,90,0.06)"
                          : "0 1px 4px rgba(0,0,0,0.03)",
                      }}
                    >
                      <button
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                      >
                        <span
                          className="font-medium text-[14px] leading-snug pr-4 transition-colors duration-200"
                          style={{ color: isOpen ? "#1A7F5A" : "#1C1C1A" }}
                        >
                          {item.question}
                        </span>
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                          style={{
                            background: isOpen ? "rgba(26,127,90,0.12)" : "rgba(0,0,0,0.05)",
                            transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                          }}
                        >
                          <Plus
                            size={13}
                            style={{ color: isOpen ? "#1A7F5A" : "#9CA3AF" }}
                          />
                        </div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-${i}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.38, ease }}
                            style={{ overflow: "hidden" }}
                            role="region"
                          >
                            <div className="px-6 pb-6">
                              <div className="h-px bg-[rgba(26,127,90,0.12)] mb-5" />
                              <p className="text-sm text-[#6B7280] leading-[1.75]">
                                {item.answer}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

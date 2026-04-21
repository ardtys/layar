"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ROADMAP } from "@/lib/constants";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function RoadmapTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      {/* Desktop: horizontal cards */}
      <div className="hidden lg:block">
        {/* Track line */}
        <div className="relative mb-8">
          <div className="h-px w-full" style={{ background: "rgba(0,0,0,0.07)" }} />
          <motion.div
            className="absolute top-0 left-0 h-px"
            style={{ background: "linear-gradient(90deg, #1A7F5A 0%, rgba(26,127,90,0.2) 100%)" }}
            initial={{ width: 0 }}
            animate={inView ? { width: "38%" } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease }}
          />
        </div>

        <div className="grid grid-cols-3 gap-6">
          {ROADMAP.map((phase, i) => {
            const isActive = phase.status === "active";
            const isUpcoming = phase.status === "upcoming";

            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.65, delay: 0.15 + i * 0.12, ease }}
              >
                <div
                  className="relative rounded-[16px] overflow-hidden p-7 h-full"
                  style={
                    isActive
                      ? {
                          background: "linear-gradient(145deg, #0D1F18 0%, #0A1610 100%)",
                          border: "1px solid rgba(26,127,90,0.25)",
                          boxShadow: "0 0 0 1px rgba(26,127,90,0.12), 0 8px 32px rgba(26,127,90,0.12)",
                        }
                      : isUpcoming
                      ? {
                          background: "white",
                          border: "1px solid rgba(193,125,60,0.2)",
                          boxShadow: "0 2px 16px rgba(193,125,60,0.06)",
                        }
                      : {
                          background: "white",
                          border: "1px solid rgba(0,0,0,0.07)",
                          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                        }
                  }
                >
                  {isActive && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(26,127,90,0.18) 0%, transparent 70%)",
                      }}
                    />
                  )}

                  <div className="relative z-10">
                    {/* Phase badge + dot */}
                    <div className="flex items-center gap-3 mb-6">
                      <div className="relative">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: isActive ? "#1A7F5A" : isUpcoming ? "#C17D3C" : "rgba(0,0,0,0.15)",
                          }}
                        />
                        {isActive && (
                          <span className="absolute inset-0 rounded-full bg-[#1A7F5A] animate-ping opacity-40" />
                        )}
                      </div>
                      <span
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                        style={
                          isActive
                            ? { background: "rgba(26,127,90,0.15)", color: "#1A7F5A" }
                            : isUpcoming
                            ? { background: "rgba(193,125,60,0.1)", color: "#C17D3C" }
                            : { background: "rgba(0,0,0,0.05)", color: "#9CA3AF" }
                        }
                      >
                        {phase.phase}
                      </span>
                      <span
                        className="text-[11px]"
                        style={{ color: isActive ? "#4B5563" : "#9CA3AF" }}
                      >
                        {phase.year}
                      </span>
                    </div>

                    <h3
                      className="font-[var(--font-geist-sans)] font-medium text-[18px] leading-snug mb-5"
                      style={{ color: isActive ? "white" : isUpcoming ? "#1C1C1A" : "#9CA3AF" }}
                    >
                      {phase.title}
                    </h3>

                    <div
                      className="h-px w-8 mb-5"
                      style={{
                        background: isActive ? "rgba(26,127,90,0.4)" : isUpcoming ? "rgba(193,125,60,0.3)" : "rgba(0,0,0,0.1)",
                      }}
                    />

                    <ul className="space-y-3">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-[6px] flex-shrink-0"
                            style={{
                              backgroundColor: isActive ? "#1A7F5A" : isUpcoming ? "#C17D3C" : "rgba(0,0,0,0.2)",
                            }}
                          />
                          <span
                            className="text-[13px] leading-relaxed"
                            style={{ color: isActive ? "#9CA3AF" : isUpcoming ? "#6B7280" : "#C4C9D4" }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile: vertical */}
      <div className="lg:hidden">
        <div className="relative pl-8">
          {/* Vertical line */}
          <div
            className="absolute left-[5px] top-3 bottom-3 w-px"
            style={{ background: "rgba(0,0,0,0.08)" }}
          />
          <motion.div
            className="absolute left-[5px] top-3 w-px origin-top"
            style={{ background: "linear-gradient(to bottom, #1A7F5A, rgba(26,127,90,0.15))", height: "38%" }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.4, ease }}
          />

          <div className="space-y-6">
            {ROADMAP.map((phase, i) => {
              const isActive = phase.status === "active";
              const isUpcoming = phase.status === "upcoming";

              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease }}
                  className="relative"
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-[35px] top-2 w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: isActive ? "#1A7F5A" : isUpcoming ? "#C17D3C" : "rgba(0,0,0,0.15)",
                    }}
                  >
                    {isActive && (
                      <span className="absolute inset-0 rounded-full bg-[#1A7F5A] animate-ping opacity-40" />
                    )}
                  </div>

                  <div
                    className="rounded-[14px] overflow-hidden p-6"
                    style={
                      isActive
                        ? {
                            background: "linear-gradient(145deg, #0D1F18 0%, #0A1610 100%)",
                            border: "1px solid rgba(26,127,90,0.25)",
                            boxShadow: "0 4px 20px rgba(26,127,90,0.1)",
                          }
                        : isUpcoming
                        ? {
                            background: "white",
                            border: "1px solid rgba(193,125,60,0.2)",
                          }
                        : {
                            background: "white",
                            border: "1px solid rgba(0,0,0,0.07)",
                          }
                    }
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="text-[11px] font-medium px-2.5 py-1 rounded-full"
                        style={
                          isActive
                            ? { background: "rgba(26,127,90,0.15)", color: "#1A7F5A" }
                            : isUpcoming
                            ? { background: "rgba(193,125,60,0.1)", color: "#C17D3C" }
                            : { background: "rgba(0,0,0,0.05)", color: "#9CA3AF" }
                        }
                      >
                        {phase.phase}
                      </span>
                      <span className="text-[11px]" style={{ color: isActive ? "#4B5563" : "#9CA3AF" }}>
                        {phase.year}
                      </span>
                    </div>

                    <h3
                      className="font-[var(--font-geist-sans)] font-medium text-[17px] mb-4"
                      style={{ color: isActive ? "white" : isUpcoming ? "#1C1C1A" : "#9CA3AF" }}
                    >
                      {phase.title}
                    </h3>

                    <ul className="space-y-2.5">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-[6px] flex-shrink-0"
                            style={{
                              backgroundColor: isActive ? "#1A7F5A" : isUpcoming ? "#C17D3C" : "rgba(0,0,0,0.2)",
                            }}
                          />
                          <span
                            className="text-[13px] leading-relaxed"
                            style={{ color: isActive ? "#9CA3AF" : isUpcoming ? "#6B7280" : "#C4C9D4" }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

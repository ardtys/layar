"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DemoState, DemoAction } from "@/lib/demo-machine";

interface FundingProgressProps {
  state: DemoState;
  dispatch: React.Dispatch<DemoAction>;
  onNext: () => void;
}

export default function FundingProgress({ state, dispatch, onNext }: FundingProgressProps) {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"filling" | "threshold" | "ready">("filling");
  const animStarted = useRef(false);
  const { invoice } = state;

  useEffect(() => {
    if (animStarted.current) return;
    animStarted.current = true;

    const duration = 2500;
    const startTime = performance.now();
    const targetPct = 80;

    function animate(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * targetPct;

      setPct(current);
      dispatch({ type: "SET_FUNDING_PCT", pct: current });

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setPct(targetPct);
        dispatch({ type: "SET_FUNDING_PCT", pct: targetPct });
        setPhase("threshold");
        setTimeout(() => setPhase("ready"), 800);
      }
    }

    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const displayPct = Math.min(Math.round(pct), 80);

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#C17D3C] bg-[rgba(193,125,60,0.1)] px-2 py-0.5 rounded-full">
            Step 4 of 5
          </span>
        </div>
        <h2 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-2xl mb-2">
          Funding progress
        </h2>
        <p className="text-[#6B7280] text-sm leading-relaxed">
          Investor capital from the liquidity pool is filling this invoice.
          Disbursement triggers automatically at 80%.
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-[#1C1C1A]">
            {phase === "filling" ? "Investor pool filling..." : "Funding threshold reached"}
          </span>
          <span className="font-[var(--font-geist-sans)] font-medium text-sm text-[#1C1C1A]">
            {displayPct}%
          </span>
        </div>

        {/* Bar track */}
        <div className="h-3 rounded-full bg-[rgba(0,0,0,0.06)] overflow-hidden relative">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              width: `${pct}%`,
              backgroundColor: phase === "threshold" || phase === "ready" ? "#1A7F5A" : "#C17D3C",
              transition: "background-color 0.4s ease",
            }}
          />

          {/* Threshold marker at 80% */}
          <div
            className="absolute top-0 bottom-0 w-px bg-white opacity-60"
            style={{ left: "80%" }}
          />
        </div>

        {/* Labels */}
        <div className="flex items-center justify-between mt-2 text-[11px] text-[#9CA3AF]">
          <span>Rp 0</span>
          <span className="text-[#C17D3C]">80% threshold</span>
          <span>Rp {invoice.value.toLocaleString("en-US")}M</span>
        </div>
      </div>

      {/* Investor contributors */}
      <div className="rounded-[8px] border border-[rgba(0,0,0,0.08)] bg-white p-4 mb-5">
        <div className="text-xs font-medium text-[#9CA3AF] mb-3">Pool contributors</div>
        <div className="space-y-2.5">
          {[
            { label: "Institutional Pool A", pct: 45, color: "#1A7F5A" },
            { label: "Retail Investors (82 participants)", pct: 28, color: "#C17D3C" },
            { label: "Buffer Reserve", pct: 20, color: "rgba(0,0,0,0.15)" },
          ].map((contributor) => (
            <div key={contributor.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] text-[#6B7280]">{contributor.label}</span>
                <span className="text-[11px] font-medium text-[#1C1C1A]">
                  {contributor.pct}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[rgba(0,0,0,0.05)] overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: phase !== "filling" ? `${contributor.pct / 80 * 100}%` : `${(pct / 80) * contributor.pct / 80 * 100}%` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: contributor.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Threshold notification */}
      <AnimatePresence>
        {(phase === "threshold" || phase === "ready") && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[8px] border border-[rgba(26,127,90,0.25)] bg-[rgba(26,127,90,0.05)] p-4 mb-6"
            role="status"
            aria-live="polite"
          >
            <div className="text-sm font-medium text-[#1A7F5A] mb-1">
              Funding threshold reached. Disbursement unlocked.
            </div>
            <div className="text-xs text-[#6B7280]">
              Rp {Math.floor(invoice.value * 0.8).toLocaleString("en-US")}M locked and ready
              for BI Fast transfer. APY of 12.4% locked for investors.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onNext}
        disabled={phase !== "ready"}
        className="w-full py-3 px-6 bg-[#1A7F5A] text-white text-sm font-medium rounded-[8px] hover:bg-[#166347] disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-[400ms]"
      >
        {phase === "ready"
          ? "Trigger disbursement →"
          : "Waiting for threshold..."}
      </button>
    </div>
  );
}

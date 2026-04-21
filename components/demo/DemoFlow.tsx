"use client";

import { useReducer } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { demoReducer, DEFAULT_STATE, DemoStep } from "@/lib/demo-machine";
import InvoiceForm from "./InvoiceForm";
import IoTVerification from "./IoTVerification";
import TokenMinted from "./TokenMinted";
import FundingProgress from "./FundingProgress";
import DisbursementReceipt from "./DisbursementReceipt";

const STEP_LABELS: Record<DemoStep, string> = {
  idle: "Start",
  invoice: "Invoice",
  iot: "IoT verify",
  minted: "Token minted",
  funding: "Funding",
  disbursed: "Disbursed",
};

const STEP_ORDER: DemoStep[] = ["idle", "invoice", "iot", "minted", "funding", "disbursed"];
const ACTIVE_STEPS = STEP_ORDER.filter((s) => s !== "idle");

/* 3D slide variants - rotate + translate on Z */
const slide3D = {
  enter: {
    opacity: 0,
    y: 28,
    rotateX: 10,
    scale: 0.97,
    filter: "blur(2px)",
  },
  center: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: "blur(0px)",
  },
  exit: {
    opacity: 0,
    y: -20,
    rotateX: -6,
    scale: 0.97,
    filter: "blur(2px)",
  },
};

/* ─── Idle card with 3D mouse-follow tilt ────────────────────── */
function IdleCard({ onStart }: { onStart: () => void }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { stiffness: 140, damping: 22 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), spring);
  const glowX = useTransform(mouseX, [-0.5, 0.5], [20, 80]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [20, 80]);
  const followGlow = useMotionTemplate`radial-gradient(40% 40% at ${glowX}% ${glowY}%, rgba(26,127,90,0.22) 0%, transparent 100%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      style={{ perspective: "1400px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-[20px] overflow-hidden"
      >
        {/* Dark base */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(155deg, #0D1A12 0%, #0A1210 100%)",
            border: "1px solid rgba(26,127,90,0.22)",
            boxShadow: "0 8px 50px rgba(0,0,0,0.3), 0 0 0 1px rgba(26,127,90,0.06)",
            borderRadius: "20px",
          }}
        />

        {/* Mouse-follow glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none rounded-[20px]"
          style={{ background: followGlow }}
        />

        {/* Grid dots */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(26,127,90,0.22) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
          }}
        />

        {/* Corner brackets */}
        <div className="absolute top-5 left-5 w-6 h-6 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-px bg-[rgba(26,127,90,0.5)]" />
          <div className="absolute top-0 left-0 h-full w-px bg-[rgba(26,127,90,0.5)]" />
        </div>
        <div className="absolute top-5 right-5 w-6 h-6 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-px bg-[rgba(26,127,90,0.5)]" />
          <div className="absolute top-0 right-0 h-full w-px bg-[rgba(26,127,90,0.5)]" />
        </div>
        <div className="absolute bottom-5 left-5 w-6 h-6 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-px bg-[rgba(26,127,90,0.3)]" />
          <div className="absolute bottom-0 left-0 h-full w-px bg-[rgba(26,127,90,0.3)]" />
        </div>
        <div className="absolute bottom-5 right-5 w-6 h-6 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-full h-px bg-[rgba(26,127,90,0.3)]" />
          <div className="absolute bottom-0 right-0 h-full w-px bg-[rgba(26,127,90,0.3)]" />
        </div>

        <div className="relative z-10 px-5 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="max-w-lg mx-auto">
            {/* Badge */}
            <div className="flex justify-center mb-8">
              <motion.div
                animate={{ opacity: [0.75, 1, 0.75] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-medium text-[#1A7F5A]"
                style={{ background: "rgba(26,127,90,0.12)", border: "1px solid rgba(26,127,90,0.25)" }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute h-full w-full rounded-full bg-[#1A7F5A] opacity-60" />
                  <span className="relative rounded-full h-1.5 w-1.5 bg-[#1A7F5A]" />
                </span>
                Interactive simulation · No login required
              </motion.div>
            </div>

            <h2
              className="font-[var(--font-geist-sans)] font-medium text-white text-center leading-[1.1] tracking-[-0.024em] mb-4"
              style={{ fontSize: "clamp(22px, 4vw, 42px)" }}
            >
              Simulate the complete
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 60%, #34D399 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Layar invoice flow
              </span>
            </h2>
            <p className="text-[#4B5563] text-sm leading-relaxed text-center mb-10">
              From invoice creation to BI Fast disbursement. All data
              generated locally. No wallet, no transactions, no risk.
            </p>

            {/* Steps flow */}
            <div className="grid grid-cols-5 gap-2 mb-10">
              {ACTIVE_STEPS.map((step, i) => (
                <div key={step} className="flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.06, type: "spring", stiffness: 300 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-medium font-mono"
                    style={{
                      background: i === 0 ? "rgba(26,127,90,0.25)" : "rgba(255,255,255,0.04)",
                      border: i === 0 ? "1px solid rgba(26,127,90,0.5)" : "1px solid rgba(255,255,255,0.07)",
                      color: i === 0 ? "#22A673" : "#374151",
                      boxShadow: i === 0 ? "0 0 14px rgba(26,127,90,0.35)" : "none",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.div>
                  <span
                    className="text-[10px] text-center leading-tight font-mono"
                    style={{ color: i === 0 ? "#4B5563" : "#2D3748" }}
                  >
                    {STEP_LABELS[step]}
                  </span>
                </div>
              ))}
            </div>

            {/* Live stats */}
            <div className="grid grid-cols-3 gap-3 mb-10">
              {[
                { label: "Avg disbursement", value: "14 min" },
                { label: "Current APY", value: "12.4%" },
                { label: "Default rate", value: "0.3%" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="text-center p-3 rounded-[10px]"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="font-[var(--font-geist-sans)] font-medium text-white text-base tracking-[-0.02em]">
                    {s.value}
                  </div>
                  <div className="text-[10px] text-[#374151] mt-0.5 font-mono">{s.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center">
              <motion.button
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 1px 0 rgba(255,255,255,0.15) inset, 0 12px 32px rgba(26,127,90,0.55)",
                }}
                whileTap={{ scale: 0.97 }}
                onClick={onStart}
                className="inline-flex items-center gap-2.5 px-10 py-4 rounded-[12px] text-sm font-medium text-white"
                style={{
                  background: "linear-gradient(135deg, #1A7F5A 0%, #165F44 100%)",
                  boxShadow: "0 1px 0 rgba(255,255,255,0.12) inset, 0 6px 24px rgba(26,127,90,0.45)",
                }}
              >
                Start the demo
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 8h10M9 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Main DemoFlow ──────────────────────────────────────────── */
export default function DemoFlow() {
  const [state, dispatch] = useReducer(demoReducer, { ...DEFAULT_STATE });

  const currentStepIdx = STEP_ORDER.indexOf(state.step);

  const handleNext = () => dispatch({ type: "NEXT_STEP" });
  const handleReset = () => dispatch({ type: "RESET" });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">

      {/* ── Progress sidebar ── */}
      <aside className="lg:col-span-3 lg:sticky lg:top-[88px]">
        {/* Desktop sidebar */}
        <div
          className="hidden lg:block rounded-[14px] p-5"
          style={{
            background: "linear-gradient(160deg, #0D1A12 0%, #0A1210 100%)",
            border: "1px solid rgba(26,127,90,0.18)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
          }}
        >
          <p className="text-[10px] font-medium text-[#1A7F5A] uppercase tracking-[0.1em] mb-5 font-mono">
            Progress
          </p>

          <div className="relative">
            {/* Track */}
            <div
              className="absolute left-[13px] top-3 bottom-3 w-px"
              style={{ background: "rgba(26,127,90,0.12)" }}
            />
            {/* Fill */}
            <div
              className="absolute left-[13px] top-3 w-px transition-all duration-700"
              style={{
                background: "linear-gradient(to bottom, #1A7F5A, rgba(26,127,90,0.15))",
                height:
                  state.step === "idle"
                    ? "0%"
                    : `${((currentStepIdx - 1) / (ACTIVE_STEPS.length - 1)) * 100}%`,
              }}
            />

            <div className="space-y-1">
              {ACTIVE_STEPS.map((step, i) => {
                const stepIdx = STEP_ORDER.indexOf(step);
                const isPast = currentStepIdx > stepIdx;
                const isCurrent = state.step === step;

                return (
                  <div key={step} className="flex items-center gap-3 py-2 relative z-10">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-400"
                      style={{
                        background: isPast
                          ? "#1A7F5A"
                          : isCurrent
                          ? "rgba(26,127,90,0.15)"
                          : "rgba(255,255,255,0.04)",
                        border: isPast
                          ? "2px solid #1A7F5A"
                          : isCurrent
                          ? "2px solid #1A7F5A"
                          : "2px solid rgba(255,255,255,0.08)",
                        boxShadow: isCurrent ? "0 0 10px rgba(26,127,90,0.3)" : "none",
                      }}
                    >
                      {isPast ? (
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path
                            d="M1 4L3.5 6.5L9 1"
                            stroke="white"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <span
                          className="text-[9px] font-medium font-mono"
                          style={{ color: isCurrent ? "#1A7F5A" : "#374151" }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      )}
                    </div>

                    <span
                      className="text-[13px] leading-snug transition-colors duration-300"
                      style={{
                        color: isCurrent ? "white" : isPast ? "#4B5563" : "#2D3748",
                        fontWeight: isCurrent ? 500 : 400,
                      }}
                    >
                      {STEP_LABELS[step]}
                    </span>

                    {isCurrent && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#1A7F5A] animate-pulse flex-shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="mt-5 pt-4 flex items-center justify-between"
            style={{ borderTop: "1px solid rgba(26,127,90,0.1)" }}
          >
            <span className="text-[11px] text-[#374151] font-mono">
              {state.step === "idle"
                ? "Not started"
                : `Step ${currentStepIdx} of ${ACTIVE_STEPS.length}`}
            </span>
            {state.step !== "idle" && (
              <button
                onClick={handleReset}
                className="text-[11px] text-[#374151] hover:text-[#1A7F5A] transition-colors font-mono"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Mobile: horizontal pills */}
        <div className="lg:hidden">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {ACTIVE_STEPS.map((step) => {
              const stepIdx = STEP_ORDER.indexOf(step);
              const isPast = currentStepIdx > stepIdx;
              const isCurrent = state.step === step;

              return (
                <div
                  key={step}
                  className="flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-all duration-300"
                  style={{
                    background: isCurrent
                      ? "rgba(26,127,90,0.1)"
                      : isPast
                      ? "rgba(26,127,90,0.06)"
                      : "rgba(0,0,0,0.04)",
                    color: isCurrent ? "#1A7F5A" : isPast ? "#6B7280" : "#9CA3AF",
                    border: isCurrent ? "1px solid rgba(26,127,90,0.2)" : "1px solid transparent",
                  }}
                >
                  {isPast && (
                    <svg width="8" height="6" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="#1A7F5A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {STEP_LABELS[step]}
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* ── Main panel ── */}
      <div className="lg:col-span-9">
        {state.step === "idle" ? (
          <IdleCard onStart={handleNext} />
        ) : (
          /* Active step panel with dark chrome */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[16px] overflow-hidden"
            style={{
              border: "1px solid rgba(26,127,90,0.18)",
              boxShadow: "0 4px 40px rgba(0,0,0,0.18)",
            }}
            role="region"
            aria-live="polite"
            aria-label={`Demo step: ${STEP_LABELS[state.step]}`}
          >
            {/* Dark chrome header */}
            <div
              className="px-6 py-3.5 flex items-center justify-between"
              style={{
                background: "linear-gradient(90deg, #0D1A12 0%, #0A1410 100%)",
                borderBottom: "1px solid rgba(26,127,90,0.12)",
              }}
            >
              {/* macOS-style dots */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.08)]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[rgba(255,255,255,0.08)]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1A7F5A] animate-pulse" />
                </div>
                <div className="w-px h-4 bg-[rgba(26,127,90,0.2)]" />
                <span className="text-[11px] font-medium text-[#4B5563] font-mono">
                  layar.demo · {STEP_LABELS[state.step].toLowerCase().replace(" ", "_")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[10px] text-[#1A7F5A] font-mono">
                  {currentStepIdx}/{ACTIVE_STEPS.length}
                </span>
                <button
                  onClick={handleReset}
                  className="text-[10px] text-[#374151] hover:text-[#1A7F5A] transition-colors lg:hidden font-mono"
                >
                  reset
                </button>
              </div>
            </div>

            {/* Content with 3D perspective transitions */}
            <div className="bg-[#FAFAF9] p-6 lg:p-8">
              <div style={{ perspective: "1400px" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={state.step}
                    variants={slide3D}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                  >
                    {state.step === "invoice" && (
                      <InvoiceForm state={state} dispatch={dispatch} onNext={handleNext} />
                    )}
                    {state.step === "iot" && (
                      <IoTVerification state={state} dispatch={dispatch} onNext={handleNext} />
                    )}
                    {state.step === "minted" && (
                      <TokenMinted state={state} onNext={handleNext} />
                    )}
                    {state.step === "funding" && (
                      <FundingProgress state={state} dispatch={dispatch} onNext={handleNext} />
                    )}
                    {state.step === "disbursed" && (
                      <DisbursementReceipt state={state} onReset={handleReset} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

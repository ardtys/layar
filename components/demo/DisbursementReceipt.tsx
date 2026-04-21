"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { DemoState } from "@/lib/demo-machine";
import { CARGO_ROUTES } from "@/lib/constants";

interface DisbursementReceiptProps {
  state: DemoState;
  onReset: () => void;
}

export default function DisbursementReceipt({ state, onReset }: DisbursementReceiptProps) {
  const { invoice, invoiceNumber } = state;
  const routeLabel = CARGO_ROUTES.find((r) => r.value === invoice.route)?.label || "";

  const disbursed = invoice.value * 0.8;
  const buffer = invoice.value * 0.2;
  const investorAPY = 12.4;

  const maturityDate = new Date();
  maturityDate.setDate(maturityDate.getDate() + 30);

  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] px-2 py-0.5 rounded-full">
            Step 5 of 5 · Complete
          </span>
        </div>
        <h2 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-2xl mb-2">
          Disbursement confirmed
        </h2>
        <p className="text-[#6B7280] text-sm leading-relaxed">
          Funds transferred via BI Fast. The cargo is still at sea. Your
          working capital arrived first.
        </p>
      </div>

      {/* Success card */}
      <motion.div
        initial={{ scale: 0.97, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[16px] overflow-hidden mb-5"
        style={{
          background: "linear-gradient(150deg, #0D1F18 0%, #0A1410 100%)",
          border: "1px solid rgba(26,127,90,0.25)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Glow */}
        <div className="absolute pointer-events-none inset-0"
          style={{ background: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(26,127,90,0.18) 0%, transparent 70%)" }} />

        {/* Header */}
        <div className="relative px-5 py-4 border-b border-[rgba(26,127,90,0.12)] flex items-center gap-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 18 }}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(26,127,90,0.2)", border: "1px solid rgba(26,127,90,0.35)" }}
          >
            <CheckCircle2 size={20} className="text-[#22A673]" />
          </motion.div>
          <div>
            <div className="text-sm font-medium text-white">BI Fast transfer confirmed</div>
            <div className="text-[11px] text-[#4B5563]">
              {now.toLocaleDateString("en-GB")} · {timeStr}
            </div>
          </div>
          <div className="ml-auto">
            <span className="text-[10px] font-medium px-2.5 py-1 rounded-full"
              style={{ background: "rgba(26,127,90,0.2)", color: "#22A673", border: "1px solid rgba(26,127,90,0.3)" }}>
              Success
            </span>
          </div>
        </div>

        {/* Amount */}
        <div className="relative px-5 py-6 border-b border-[rgba(26,127,90,0.08)] text-center">
          <div className="text-[11px] text-[#4B5563] uppercase tracking-[0.06em] mb-2">
            Disbursed to {invoice.sme}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-[var(--font-geist-sans)] font-medium tracking-[-0.03em] leading-none"
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              background: "linear-gradient(135deg, #1A7F5A 0%, #22A673 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Rp {(disbursed * 1_000_000).toLocaleString("en-US")}
          </motion.div>
          <div className="text-xs text-[#4B5563] mt-2">
            80% of Rp {(invoice.value * 1_000_000).toLocaleString("en-US")} invoice
          </div>
        </div>

        {/* Breakdown */}
        <div className="relative px-5 py-4 space-y-3">
          {[
            {
              label: "Disbursed to SME",
              value: `Rp ${(disbursed * 1_000_000).toLocaleString("en-US")}`,
              sub: "80% via BI Fast",
              color: "#22A673",
            },
            {
              label: "Buffer in escrow",
              value: `Rp ${(buffer * 1_000_000).toLocaleString("en-US")}`,
              sub: "20%, released on buyer repayment",
              color: "#C17D3C",
            },
            {
              label: "Investor APY locked",
              value: `${investorAPY}%`,
              sub: `Matures ${maturityDate.toLocaleDateString("en-GB")}`,
              color: "#6B7280",
            },
          ].map((row, i) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
              className="flex items-center justify-between py-2.5 border-b border-[rgba(255,255,255,0.04)] last:border-0"
            >
              <div>
                <div className="text-sm text-white font-medium">{row.label}</div>
                <div className="text-[11px] text-[#4B5563]">{row.sub}</div>
              </div>
              <div className="text-sm font-medium font-[var(--font-geist-sans)]" style={{ color: row.color }}>
                {row.value}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="relative px-5 py-3 border-t border-[rgba(255,255,255,0.05)] flex items-center justify-between">
          <span className="text-[11px] text-[#374151]">{invoiceNumber} · {routeLabel}</span>
          <span className="text-[10px] text-[#1A7F5A]">NLE confirmed</span>
        </div>
      </motion.div>

      {/* What happens next */}
      <div className="rounded-[12px] border border-[rgba(0,0,0,0.07)] bg-white p-4 mb-5">
        <div className="text-[10px] font-medium text-[#9CA3AF] uppercase tracking-[0.06em] mb-3">What happens next</div>
        <ul className="space-y-2.5">
          {[
            "Cargo continues to destination. IoT monitors in transit.",
            "Buyer receives goods and pays the invoice.",
            "Smart contract receives repayment and burns the invoice NFT.",
            "Principal + interest distributed pro-rata to investors.",
            "20% buffer released back to reserve pool.",
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.06 }}
              className="flex items-start gap-2.5 text-xs text-[#6B7280]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A7F5A] opacity-40 mt-1 flex-shrink-0" />
              {item}
            </motion.li>
          ))}
        </ul>
      </div>

      <button
        onClick={onReset}
        className="w-full py-3 px-6 text-[#6B7280] text-sm font-medium rounded-[10px] border border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,0,0,0.22)] hover:text-[#1C1C1A] transition-colors duration-[400ms]"
      >
        Start a new invoice
      </button>
    </div>
  );
}

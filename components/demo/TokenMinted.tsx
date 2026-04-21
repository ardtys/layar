"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, CheckCheck, ExternalLink } from "lucide-react";
import { DemoState } from "@/lib/demo-machine";
import { COMMODITIES, CARGO_ROUTES } from "@/lib/constants";

interface TokenMintedProps {
  state: DemoState;
  onNext: () => void;
}

export default function TokenMinted({ state, onNext }: TokenMintedProps) {
  const [copied, setCopied] = useState(false);
  const { invoice, txHash, invoiceNumber } = state;

  const maturityDate = new Date();
  maturityDate.setDate(maturityDate.getDate() + 30);
  const maturityStr = maturityDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const tokenSymbol = `LAYAR-INV-${invoiceNumber.split("-").pop()}`;
  const commodityLabel =
    COMMODITIES.find((c) => c.value === invoice.commodity)?.label || "";
  const routeLabel =
    CARGO_ROUTES.find((r) => r.value === invoice.route)?.label || "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(txHash);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] px-2 py-0.5 rounded-full">
            Step 3 of 5
          </span>
        </div>
        <h2 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-2xl mb-2">
          Token minted
        </h2>
        <p className="text-[#6B7280] text-sm leading-relaxed">
          Your invoice is now a programmable asset on Solana. The token cannot
          be altered. The ledger is the record of truth.
        </p>
      </div>

      {/* Token card - dark NFT treatment */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[16px] overflow-hidden mb-6"
        style={{
          background: "linear-gradient(150deg, #0D1F18 0%, #0A1410 100%)",
          border: "1px solid rgba(26,127,90,0.25)",
          boxShadow: "0 0 0 1px rgba(26,127,90,0.08), 0 12px 40px rgba(0,0,0,0.28)",
        }}
      >
        {/* Ambient glow */}
        <div className="absolute pointer-events-none"
          style={{
            top: 0, left: "50%", transform: "translateX(-50%)",
            width: "80%", height: "60%",
            background: "radial-gradient(ellipse at top, rgba(26,127,90,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Card header */}
        <div className="relative px-5 py-4 border-b border-[rgba(26,127,90,0.12)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] flex items-center justify-center"
              style={{ background: "rgba(26,127,90,0.2)", border: "1px solid rgba(26,127,90,0.3)" }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L14 12H2L8 2Z" fill="#1A7F5A" fillOpacity="0.9" />
                <path d="M8 6L12 12H4L8 6Z" fill="#22A673" fillOpacity="0.5" />
              </svg>
            </div>
            <div>
              <div className="font-[var(--font-geist-sans)] font-medium text-white text-sm tracking-[-0.01em]">
                {tokenSymbol}
              </div>
              <div className="text-[11px] text-[#4B5563]">SPL Token · Solana Mainnet</div>
            </div>
          </div>
          <motion.span
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            className="text-[10px] px-2.5 py-1 rounded-full font-medium"
            style={{ background: "rgba(26,127,90,0.2)", color: "#22A673", border: "1px solid rgba(26,127,90,0.3)" }}
          >
            ✓ Minted
          </motion.span>
        </div>

        {/* Metadata grid */}
        <div className="relative px-5 py-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 mb-5">
            {[
              { label: "Commodity", value: commodityLabel.split(" (")[0] },
              { label: "Weight", value: `${invoice.weight}T` },
              { label: "Route", value: routeLabel },
              { label: "Maturity", value: maturityStr },
            ].map((row) => (
              <div key={row.label}>
                <div className="text-[10px] text-[#4B5563] uppercase tracking-[0.05em] mb-1">{row.label}</div>
                <div className="text-sm font-medium text-white">{row.value}</div>
              </div>
            ))}
          </div>

          {/* Invoice value - prominent */}
          <div className="rounded-[10px] p-4 mb-5"
            style={{ background: "rgba(26,127,90,0.08)", border: "1px solid rgba(26,127,90,0.15)" }}>
            <div className="text-[10px] text-[#4B5563] uppercase tracking-[0.05em] mb-1">Invoice value</div>
            <div className="font-[var(--font-geist-sans)] font-medium text-white text-xl tracking-[-0.02em]">
              Rp {invoice.value.toLocaleString("en-US")}M
            </div>
          </div>

          {/* TX Hash */}
          <div>
            <div className="text-[10px] text-[#4B5563] uppercase tracking-[0.05em] mb-2">
              Solana transaction hash
            </div>
            <div className="flex items-center gap-2 rounded-[8px] px-3 py-2.5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              <code className="text-[11px] text-[#6B7280] font-mono flex-1 truncate">
                {txHash}
              </code>
              <button
                onClick={handleCopy}
                className="flex-shrink-0 p-1 rounded transition-colors"
                style={{ color: copied ? "#1A7F5A" : "#4B5563" }}
                aria-label="Copy transaction hash"
              >
                {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
              </button>
            </div>
            {copied && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[11px] text-[#1A7F5A] mt-1.5"
              >
                Copied to clipboard
              </motion.p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-[rgba(255,255,255,0.05)] flex items-center justify-between">
          <button className="flex items-center gap-1.5 text-[11px] text-[#374151] hover:text-[#4B5563] transition-colors">
            <ExternalLink size={10} />
            View on Solana Explorer (demo)
          </button>
          <span className="text-[10px] text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] px-2 py-0.5 rounded-full">
            On-chain
          </span>
        </div>
      </motion.div>

      <button
        onClick={onNext}
        className="w-full py-3 px-6 bg-[#1A7F5A] text-white text-sm font-medium rounded-[8px] hover:bg-[#166347] transition-colors duration-[400ms]"
      >
        Watch investor pool fund this invoice →
      </button>
    </div>
  );
}

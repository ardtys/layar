"use client";

import { DemoState, DemoAction } from "@/lib/demo-machine";
import { CARGO_ROUTES, COMMODITIES } from "@/lib/constants";

interface InvoiceFormProps {
  state: DemoState;
  dispatch: React.Dispatch<DemoAction>;
  onNext: () => void;
}

export default function InvoiceForm({ state, dispatch, onNext }: InvoiceFormProps) {
  const { invoice } = state;

  const isValid =
    invoice.sme.trim().length > 0 &&
    invoice.commodity.length > 0 &&
    invoice.weight > 0 &&
    invoice.value > 0 &&
    invoice.route.length > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValid) onNext();
  };

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#1A7F5A] bg-[rgba(26,127,90,0.1)] px-2 py-0.5 rounded-full">
            Step 1 of 5
          </span>
        </div>
        <h2 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-2xl mb-2">
          Create invoice
        </h2>
        <p className="text-[#6B7280] text-sm leading-relaxed">
          Enter your shipment details. This information will be verified against
          IoT sensor data and NLE records.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* SME Name */}
        <div>
          <label
            htmlFor="sme-name"
            className="block text-sm font-medium text-[#1C1C1A] mb-2"
          >
            Business name (SME)
          </label>
          <input
            id="sme-name"
            type="text"
            placeholder="e.g. CV Berkah Bahari"
            value={invoice.sme}
            onChange={(e) =>
              dispatch({ type: "SET_FIELD", field: "sme", value: e.target.value })
            }
            className="w-full px-4 py-3 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-white text-[#1C1C1A] text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A7F5A] focus:ring-1 focus:ring-[#1A7F5A] transition-colors"
            required
          />
        </div>

        {/* Commodity */}
        <div>
          <label
            htmlFor="commodity"
            className="block text-sm font-medium text-[#1C1C1A] mb-2"
          >
            Commodity
          </label>
          <div className="relative">
            <select
              id="commodity"
              value={invoice.commodity}
              onChange={(e) =>
                dispatch({ type: "SET_FIELD", field: "commodity", value: e.target.value })
              }
              className="w-full px-4 py-3 pr-10 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-white text-[#1C1C1A] text-sm focus:outline-none focus:border-[#1A7F5A] focus:ring-1 focus:ring-[#1A7F5A] transition-colors appearance-none cursor-pointer"
              required
            >
              <option value="">Select commodity</option>
              {COMMODITIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Weight & Value - 2 column */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="weight"
              className="block text-sm font-medium text-[#1C1C1A] mb-2"
            >
              Weight (tonnes)
            </label>
            <input
              id="weight"
              type="number"
              min="0.1"
              step="0.1"
              placeholder="e.g. 8.4"
              value={invoice.weight || ""}
              onChange={(e) =>
                dispatch({
                  type: "SET_FIELD",
                  field: "weight",
                  value: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-3 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-white text-[#1C1C1A] text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A7F5A] focus:ring-1 focus:ring-[#1A7F5A] transition-colors"
              required
            />
          </div>

          <div>
            <label
              htmlFor="value"
              className="block text-sm font-medium text-[#1C1C1A] mb-2"
            >
              Invoice value (Rp million)
            </label>
            <input
              id="value"
              type="number"
              min="1"
              step="1"
              placeholder="e.g. 847"
              value={invoice.value || ""}
              onChange={(e) =>
                dispatch({
                  type: "SET_FIELD",
                  field: "value",
                  value: parseFloat(e.target.value) || 0,
                })
              }
              className="w-full px-4 py-3 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-white text-[#1C1C1A] text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A7F5A] focus:ring-1 focus:ring-[#1A7F5A] transition-colors"
              required
            />
          </div>
        </div>

        {/* Route */}
        <div>
          <label
            htmlFor="route"
            className="block text-sm font-medium text-[#1C1C1A] mb-2"
          >
            Shipping route
          </label>
          <div className="relative">
            <select
              id="route"
              value={invoice.route}
              onChange={(e) =>
                dispatch({ type: "SET_FIELD", field: "route", value: e.target.value })
              }
              className="w-full px-4 py-3 pr-10 rounded-[8px] border border-[rgba(0,0,0,0.12)] bg-white text-[#1C1C1A] text-sm focus:outline-none focus:border-[#1A7F5A] focus:ring-1 focus:ring-[#1A7F5A] transition-colors appearance-none cursor-pointer"
              required
            >
              <option value="">Select Tol Laut route</option>
              {CARGO_ROUTES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2.5 4.5L6 8L9.5 4.5" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Invoice preview */}
        {isValid && (
          <div className="rounded-[8px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F3] p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#9CA3AF]">Invoice preview</span>
              <span className="text-xs text-[#1A7F5A]">{state.invoiceNumber}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-[11px] text-[#9CA3AF]">SME</div>
                <div className="font-medium text-[#1C1C1A] text-xs truncate">{invoice.sme}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#9CA3AF]">Value</div>
                <div className="font-medium text-[#1C1C1A] text-xs">
                  Rp {invoice.value.toLocaleString("en-US")}M
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#9CA3AF]">Commodity</div>
                <div className="font-medium text-[#1C1C1A] text-xs">
                  {COMMODITIES.find((c) => c.value === invoice.commodity)?.label.split(" (")[0]}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#9CA3AF]">Weight</div>
                <div className="font-medium text-[#1C1C1A] text-xs">{invoice.weight}T</div>
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!isValid}
          className="w-full py-3 px-6 bg-[#1A7F5A] text-white text-sm font-medium rounded-[8px] hover:bg-[#166347] disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-[400ms] mt-2"
        >
          Submit invoice for IoT verification →
        </button>
      </form>
    </div>
  );
}

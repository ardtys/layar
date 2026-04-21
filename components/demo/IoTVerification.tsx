"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Thermometer, Droplets, MapPin, Scale, CheckCircle2 } from "lucide-react";
import { DemoState, DemoAction } from "@/lib/demo-machine";
import { COMMODITIES, CARGO_ROUTES } from "@/lib/constants";

interface SensorReading {
  id: string;
  label: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  status: "scanning" | "nominal" | "warning";
}

interface IoTVerificationProps {
  state: DemoState;
  dispatch: React.Dispatch<DemoAction>;
  onNext: () => void;
}

export default function IoTVerification({ state, dispatch, onNext }: IoTVerificationProps) {
  const { invoice, iotReadings } = state;
  const [visibleSensors, setVisibleSensors] = useState<number>(0);
  const [allNominal, setAllNominal] = useState(false);
  const [phase, setPhase] = useState<"scanning" | "complete">("scanning");

  const isFresh = invoice.commodity === "tuna" || invoice.commodity === "udang";
  const commodityLabel = COMMODITIES.find((c) => c.value === invoice.commodity)?.label || "";
  const routeLabel = CARGO_ROUTES.find((r) => r.value === invoice.route)?.label || "";

  const sensors: SensorReading[] = [
    {
      id: "temp",
      label: "Temperature",
      value: isFresh ? "-2.4" : "24.1",
      unit: "°C",
      icon: <Thermometer size={16} />,
      status: "nominal",
    },
    {
      id: "humidity",
      label: "Humidity",
      value: isFresh ? "85" : "68",
      unit: "% RH",
      icon: <Droplets size={16} />,
      status: "nominal",
    },
    {
      id: "gps",
      label: "GPS Position",
      value: iotReadings.gps,
      unit: "",
      icon: <MapPin size={16} />,
      status: "nominal",
    },
    {
      id: "weight",
      label: "Cargo weight",
      value: iotReadings.weight.toFixed(1),
      unit: "T",
      icon: <Scale size={16} />,
      status: "nominal",
    },
  ];

  // Auto-play sensor reveal sequence
  useEffect(() => {
    if (phase !== "scanning") return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    sensors.forEach((_, i) => {
      timers.push(
        setTimeout(() => {
          setVisibleSensors(i + 1);
        }, i * 600 + 400)
      );
    });

    timers.push(
      setTimeout(() => {
        setAllNominal(true);
        setPhase("complete");
        dispatch({ type: "SET_IOT_VERIFIED" });
      }, sensors.length * 600 + 800)
    );

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-medium text-[#C17D3C] bg-[rgba(193,125,60,0.1)] px-2 py-0.5 rounded-full">
            Step 2 of 5
          </span>
          <span className="text-xs text-[#9CA3AF]">Live sensor data</span>
        </div>
        <h2 className="font-[var(--font-geist-sans)] font-medium text-[#1C1C1A] text-2xl mb-2">
          IoT verification
        </h2>
        <p className="text-[#6B7280] text-sm leading-relaxed">
          Sensors aboard the vessel are transmitting to the NLE. Each reading
          is validated against declared shipment parameters.
        </p>
      </div>

      {/* Invoice summary */}
      <div className="rounded-[8px] border border-[rgba(0,0,0,0.08)] bg-[#F5F5F3] p-3 mb-6 flex items-center justify-between">
        <div className="text-xs text-[#6B7280]">
          <span className="font-medium text-[#1C1C1A]">{invoice.sme}</span>
          {" · "}
          {commodityLabel.split(" (")[0]}
          {" · "}
          {routeLabel}
        </div>
        <span className="text-xs text-[#9CA3AF] font-mono">{state.invoiceNumber}</span>
      </div>

      {/* Sensor readings */}
      <div className="space-y-3 mb-6" role="region" aria-live="polite" aria-label="Sensor readings">
        {sensors.map((sensor, i) => (
          <AnimatePresence key={sensor.id}>
            {i < visibleSensors && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className={`flex items-center justify-between p-4 rounded-[8px] border transition-colors ${
                    phase === "complete"
                      ? "border-[rgba(26,127,90,0.2)] bg-[rgba(26,127,90,0.03)]"
                      : "border-[rgba(0,0,0,0.08)] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-[6px] flex items-center justify-center ${
                        phase === "complete"
                          ? "text-[#1A7F5A] bg-[rgba(26,127,90,0.1)]"
                          : "text-[#9CA3AF] bg-[rgba(0,0,0,0.05)]"
                      }`}
                    >
                      {sensor.icon}
                    </div>
                    <div>
                      <div className="text-xs text-[#9CA3AF]">{sensor.label}</div>
                      <div className="font-[var(--font-geist-sans)] font-medium text-sm text-[#1C1C1A]">
                        {sensor.value}
                        {sensor.unit}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {phase === "complete" ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      >
                        <CheckCircle2 size={16} className="text-[#1A7F5A]" />
                      </motion.div>
                    ) : (
                      <span className="text-[10px] text-[#C17D3C] font-medium">
                        Scanning...
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        ))}

        {/* Scanning placeholder for sensors not yet shown */}
        {visibleSensors < sensors.length && (
          <div className="flex items-center gap-3 p-4">
            <div className="w-2 h-2 rounded-full bg-[#C17D3C] animate-pulse" />
            <span className="text-xs text-[#9CA3AF]">
              Reading sensor {visibleSensors + 1} of {sensors.length}...
            </span>
          </div>
        )}
      </div>

      {/* All nominal confirmation */}
      <AnimatePresence>
        {allNominal && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[8px] border border-[rgba(26,127,90,0.25)] bg-[rgba(26,127,90,0.05)] p-4 mb-6"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 size={18} className="text-[#1A7F5A]" />
              <span className="font-medium text-[#1A7F5A] text-sm">
                All sensors nominal
              </span>
            </div>
            <p className="text-xs text-[#6B7280] ml-[30px]">
              Cargo verified against declared parameters. NLE record updated.
              Invoice is eligible for minting.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onNext}
        disabled={!allNominal}
        className="w-full py-3 px-6 bg-[#1A7F5A] text-white text-sm font-medium rounded-[8px] hover:bg-[#166347] disabled:opacity-30 disabled:cursor-not-allowed transition-colors duration-[400ms]"
      >
        {allNominal ? "Mint invoice token on Solana →" : "Verifying sensors..."}
      </button>
    </div>
  );
}

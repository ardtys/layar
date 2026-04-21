export type DemoStep = "idle" | "invoice" | "iot" | "minted" | "funding" | "disbursed";

export interface DemoInvoice {
  sme: string;
  commodity: string;
  weight: number;
  value: number;
  route: string;
}

export interface DemoIoTReadings {
  temp: number;
  humidity: number;
  gps: string;
  weight: number;
  verified: boolean;
}

export interface DemoState {
  step: DemoStep;
  invoice: DemoInvoice;
  iotReadings: DemoIoTReadings;
  txHash: string;
  fundingPct: number;
  disbursed: boolean;
  invoiceNumber: string;
}

export type DemoAction =
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "RESET" }
  | { type: "SET_FIELD"; field: keyof DemoInvoice; value: string | number }
  | { type: "SET_IOT_VERIFIED" }
  | { type: "SET_TX_HASH"; hash: string }
  | { type: "SET_FUNDING_PCT"; pct: number }
  | { type: "SET_DISBURSED" };

const STEP_ORDER: DemoStep[] = ["idle", "invoice", "iot", "minted", "funding", "disbursed"];

const DEFAULT_STATE: DemoState = {
  step: "idle",
  invoice: {
    sme: "",
    commodity: "",
    weight: 0,
    value: 0,
    route: "",
  },
  iotReadings: {
    temp: 0,
    humidity: 0,
    gps: "",
    weight: 0,
    verified: false,
  },
  txHash: "",
  fundingPct: 0,
  disbursed: false,
  invoiceNumber: "",
};

function generateInvoiceNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `INV-${year}-${rand}`;
}

export function generateBase58Hash(): string {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < 44; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

export function generateIoTReadings(invoice: DemoInvoice): DemoIoTReadings {
  const routeGPS: Record<string, string> = {
    "ambon-jakarta": "-3.6954, 128.1814",
    "makassar-surabaya": "-5.1477, 119.4327",
    "sorong-jakarta": "-0.8763, 131.2562",
    "ternate-surabaya": "0.7890, 127.3801",
    "kupang-jakarta": "-10.1771, 123.6070",
    "manokwari-makassar": "-0.8615, 134.0622",
    "bitung-surabaya": "1.4406, 125.1906",
  };

  const isFresh = invoice.commodity === "tuna" || invoice.commodity === "udang";

  return {
    temp: isFresh ? -2.4 : 24.1,
    humidity: isFresh ? 85 : 68,
    gps: routeGPS[invoice.route] || "-5.1477, 119.4327",
    weight: invoice.weight * 0.98, // slight variance from declared
    verified: false,
  };
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "NEXT_STEP": {
      const currentIdx = STEP_ORDER.indexOf(state.step);
      const nextStep = STEP_ORDER[Math.min(currentIdx + 1, STEP_ORDER.length - 1)];

      if (state.step === "idle") {
        return { ...state, step: "invoice", invoiceNumber: generateInvoiceNumber() };
      }

      if (state.step === "invoice") {
        return {
          ...state,
          step: "iot",
          iotReadings: generateIoTReadings(state.invoice),
        };
      }

      if (state.step === "iot") {
        return {
          ...state,
          step: "minted",
          txHash: generateBase58Hash(),
        };
      }

      return { ...state, step: nextStep };
    }

    case "PREV_STEP": {
      const currentIdx = STEP_ORDER.indexOf(state.step);
      const prevStep = STEP_ORDER[Math.max(currentIdx - 1, 0)];
      return { ...state, step: prevStep };
    }

    case "RESET":
      return { ...DEFAULT_STATE, invoiceNumber: generateInvoiceNumber() };

    case "SET_FIELD":
      return {
        ...state,
        invoice: { ...state.invoice, [action.field]: action.value },
      };

    case "SET_IOT_VERIFIED":
      return {
        ...state,
        iotReadings: { ...state.iotReadings, verified: true },
      };

    case "SET_TX_HASH":
      return { ...state, txHash: action.hash };

    case "SET_FUNDING_PCT":
      return { ...state, fundingPct: action.pct };

    case "SET_DISBURSED":
      return { ...state, disbursed: true };

    default:
      return state;
  }
}

export { DEFAULT_STATE };

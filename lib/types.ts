export interface Invoice {
  id: string;
  sme: string;
  commodity: string;
  weight: number;
  value: number;
  route: string;
  maturityDate: string;
  status: "pending" | "verified" | "minted" | "funded" | "disbursed" | "repaid";
}

export interface CargoSensor {
  type: "temperature" | "humidity" | "gps" | "weight";
  label: string;
  value: string;
  unit: string;
  status: "scanning" | "nominal" | "warning" | "error";
}

export interface IoTReadings {
  temp: number;
  humidity: number;
  gps: string;
  weight: number;
  verified: boolean;
}

export interface TokenMetadata {
  symbol: string;
  txHash: string;
  commodity: string;
  weight: number;
  route: string;
  maturityDate: string;
  invoiceNumber: string;
}

export interface PoolStats {
  tvl: string;
  apy: string;
  avgDuration: string;
  defaultRate: string;
  activeLoans: number;
  totalFunded: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  location: string;
}

export interface RoadmapPhase {
  phase: string;
  year: string;
  title: string;
  status: "active" | "upcoming" | "future";
  items: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

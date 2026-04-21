export const NAV_LINKS = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Demo", href: "/demo" },
  { label: "For Investors", href: "/investors" },
  { label: "About", href: "/about" },
];

export const ROUTES = {
  home: "/",
  howItWorks: "/how-it-works",
  demo: "/demo",
  investors: "/investors",
  about: "/about",
};

export const STATS = [
  { value: 4200000000000, prefix: "Rp", suffix: "T+", display: "4.2T+", label: "financed to date" },
  { value: 420, prefix: "", suffix: "+", display: "420+", label: "SMEs funded" },
  { value: 14, prefix: "", suffix: " min", display: "14 min", label: "avg disbursement" },
  { value: 0.3, prefix: "", suffix: "%", display: "0.3%", label: "default rate" },
];

export const CARGO_ROUTES = [
  { value: "ambon-jakarta", label: "Ambon → Jakarta" },
  { value: "makassar-surabaya", label: "Makassar → Surabaya" },
  { value: "sorong-jakarta", label: "Sorong → Jakarta" },
  { value: "ternate-surabaya", label: "Ternate → Surabaya" },
  { value: "kupang-jakarta", label: "Kupang → Jakarta" },
  { value: "manokwari-makassar", label: "Manokwari → Makassar" },
  { value: "bitung-surabaya", label: "Bitung → Surabaya" },
];

export const COMMODITIES = [
  { value: "tuna", label: "Fresh Tuna" },
  { value: "kakao", label: "Cocoa" },
  { value: "cengkeh", label: "Cloves" },
  { value: "pala", label: "Nutmeg" },
  { value: "kopra", label: "Copra" },
  { value: "rumput-laut", label: "Seaweed" },
  { value: "udang", label: "Vannamei Shrimp" },
];

export const POOL_STATS = {
  tvl: "Rp 89.4M",
  apy: "12.4%",
  avgDuration: "28 days",
  defaultRate: "0.3%",
  activeLoans: 47,
  totalFunded: "Rp 4.2T+",
};

export const TEAM = [
  {
    name: "Rizky Pratama",
    role: "Co-Founder & CEO",
    bio: "Former NLE integration lead at Kemenhub. Built logistics infrastructure for 6 years.",
    location: "Ambon, Maluku Province",
  },
  {
    name: "Sari Wijayanti",
    role: "Co-Founder & CTO",
    bio: "Solana core contributor. Previously at Tokopedia infrastructure team.",
    location: "Jakarta",
  },
  {
    name: "Ahmad Fauzan",
    role: "Head of Risk",
    bio: "10 years in SME lending at Bank Mandiri. Designed the 0.3% default model.",
    location: "Makassar, South Sulawesi",
  },
  {
    name: "Diana Kusuma",
    role: "Head of Partnerships",
    bio: "Built relationships with 12 Eastern Indonesia shipping cooperatives.",
    location: "Surabaya, East Java",
  },
];

export const ROADMAP = [
  {
    phase: "Phase 1",
    year: "2025",
    title: "MVP & Early Adopters",
    status: "active" as const,
    items: [
      "IoT cargo sensor integration",
      "Solana invoice minting",
      "10 SME pilot partners",
      "NLE API connection",
    ],
  },
  {
    phase: "Phase 2",
    year: "2027",
    title: "OJK License & Scale",
    status: "upcoming" as const,
    items: [
      "OJK P2P lending license",
      "Retail investor onboarding",
      "500+ SME network",
      "Automated risk scoring",
    ],
  },
  {
    phase: "Phase 3",
    year: "2030",
    title: "Sovereign Logistics 5.0",
    status: "future" as const,
    items: [
      "Integration with Tol Laut expansion",
      "Cross-border ASEAN invoices",
      "Institutional DeFi liquidity",
      "Real-time settlement rails",
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: "How is my capital protected against cargo loss or default?",
    answer: "Each invoice is backed by a 20% reserve buffer held in escrow until buyer repayment. IoT verification ensures the cargo exists and is in transit before any capital is deployed. Our underwriting model, built on 4 years of Eastern Indonesia shipping data, has maintained a 0.3% default rate.",
  },
  {
    question: "What is the minimum investment amount?",
    answer: "The liquidity pool accepts contributions from Rp 1,000,000 (approximately $65 USD). Institutional partners typically commit Rp 500M-5B per tranche. Both flow through the same smart contract infrastructure.",
  },
  {
    question: "How are returns distributed?",
    answer: "When a buyer repays the invoice, the principal is returned plus interest. 92% flows to the liquidity pool (distributed pro-rata to investors), 5% goes to the Layar protocol reserve, and 3% covers IoT verification and NLE integration costs.",
  },
  {
    question: "Is this regulated by OJK?",
    answer: "Layar currently operates under the OJK sandbox program for financial technology innovation. We are in active license application for a full P2P lending license (POJK 10/2022). The sandbox status is disclosed on every investment and does not limit investor participation.",
  },
  {
    question: "What happens if IoT sensors show anomalous readings mid-voyage?",
    answer: "The smart contract monitors sensor telemetry via NLE data feeds. If temperature, weight, or GPS readings fall outside acceptable thresholds, the contract flags the invoice and pauses disbursement until a manual review by our risk team completes within 4 hours.",
  },
  {
    question: "Can international investors participate?",
    answer: "Currently, the liquidity pool requires an Indonesian bank account and KYC verification under BI (Bank Indonesia) regulations. We are building a cross-border structure for Singapore and UAE-based institutional investors, targeted for Q3 2026.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "IoT Cargo Verification",
    subtitle: "The cargo speaks before the paperwork does.",
    body: "A Layar sensor node, installed at the point of origin, reads temperature, weight, GPS coordinates, and container seal integrity. These readings are transmitted to the NLE (National Logistics Ecosystem) in real time. No sensor confirmation, no invoice. The physical world gates the digital one.",
    details: [
      "Temperature monitoring for perishables (±0.5°C accuracy)",
      "Weight verification against purchase order (±2% tolerance)",
      "GPS waypoint tracking via Tol Laut shipping lanes",
      "Container seal tamper detection",
      "NLE API write: creates verified cargo record",
    ],
  },
  {
    number: "02",
    title: "Invoice Minting on Solana",
    subtitle: "A paper invoice becomes a programmable asset.",
    body: "Once IoT data is verified, the Layar protocol mints a non-fungible token (NFT) on Solana representing the invoice. The token contains the cargo hash, invoice value, route, buyer identity, and maturity date. It cannot be altered. The ledger is the record of truth.",
    details: [
      "SPL token minted with cargo metadata embedded",
      "Buyer wallet (or NLE corporate ID) cryptographically linked",
      "Maturity date encoded: typically 14-45 days",
      "Token transferred to liquidity pool escrow",
      "On-chain timestamp anchors the invoice to NLE record",
    ],
  },
  {
    number: "03",
    title: "Liquidity Pool Funding",
    subtitle: "Investor capital meets verified trade.",
    body: "The minted invoice token enters the Layar liquidity pool. Investor capital, contributed by institutional and retail participants, funds the invoice up to 80% of face value. The remaining 20% is held as a buffer. Funding typically completes within minutes during active trading hours.",
    details: [
      "Smart contract auto-matches invoice to available pool liquidity",
      "80% of invoice value disbursed, 20% buffer held in escrow",
      "APY rate locked at time of funding (not fluctuating)",
      "Investor position tracked as pool share tokens",
      "Funding threshold: 80%, triggers disbursement automatically",
    ],
  },
  {
    number: "04",
    title: "Instant SME Disbursement",
    subtitle: "14 minutes from verified cargo to cash in account.",
    body: "When funding threshold is reached, the smart contract triggers transfer directly to the SME's registered bank account via BI Fast (Bank Indonesia's real-time payment rail). The SME receives working capital while the cargo is still at sea. No waiting for the buyer to pay first.",
    details: [
      "BI Fast integration: sub-25 second settlement",
      "Transfer to any Indonesian bank account",
      "Automated disbursement receipt generated",
      "NLE record updated with funding confirmation",
      "SMS and WhatsApp notification to SME owner",
    ],
  },
  {
    number: "05",
    title: "Buyer Repayment → Investor Yield",
    subtitle: "The cycle closes. Returns flow.",
    body: "When the cargo arrives and the buyer pays the invoice, the repayment flows back through the smart contract. Principal is returned to the liquidity pool, interest is distributed pro-rata to investors, and the invoice NFT is burned. The 20% buffer, if unused, returns to pool reserves.",
    details: [
      "Buyer payment triggers automatic contract execution",
      "92% of proceeds returned to investor pool",
      "Interest distributed pro-rata by pool share",
      "Invoice NFT burned. Cycle complete.",
      "Default scenario: 20% buffer covers initial exposure",
    ],
  },
];

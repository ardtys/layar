# Layar

**Invoice tokenization for Eastern Indonesia's trade.** SMEs get working capital in 14 minutes. Investors earn 12.4% APY from real-world cargo shipments, not speculation.

Built on Solana. Integrated with Indonesia's National Logistics Ecosystem (NLE). Registered under OJK Sandbox Program.

---

## What it does

Layar connects physical trade to digital capital in three steps:

1. **IoT verifies the cargo** — sensors confirm weight, temperature, and GPS before any capital moves
2. **Invoice minted on Solana** — a programmable, unforgeable token tied to the physical shipment
3. **Capital in 14 minutes** — investor liquidity funds 80% of face value via BI Fast transfer

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Geist Sans, Geist Mono, Inter |
| Blockchain | Solana (SPL Token) |
| Settlement | BI Fast |
| Data | NLE Indonesia (IoT integration) |
| Deployment | Vercel |

---

## Project structure

```
layar-app/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles, animations, utilities
│   ├── about/              # About page
│   ├── demo/               # Interactive demo page
│   ├── how-it-works/       # Technical breakdown page
│   └── investors/          # Investor information page
│
├── components/
│   ├── sections/           # Landing page sections
│   │   ├── Hero.tsx        # Hero with 3D mouse-tilt visual card
│   │   ├── StatsStrip.tsx  # Live metrics (terminal aesthetic)
│   │   ├── HowItWorks.tsx  # 3-step process with glowing cards
│   │   ├── DualSplit.tsx   # SME vs Investor split (3D hover)
│   │   ├── Testimonial.tsx # Partner quotes
│   │   └── CTASection.tsx  # Call to action with aurora effects
│   │
│   ├── demo/               # Interactive demo flow
│   │   ├── DemoFlow.tsx    # Main flow controller + 3D transitions
│   │   ├── InvoiceForm.tsx # Step 1: invoice creation form
│   │   ├── IoTVerification.tsx  # Step 2: sensor verification
│   │   ├── TokenMinted.tsx      # Step 3: on-chain token card
│   │   ├── FundingProgress.tsx  # Step 4: investor pool fill
│   │   └── DisbursementReceipt.tsx  # Step 5: BI Fast receipt
│   │
│   ├── ui/
│   │   ├── Navbar.tsx      # Sticky navigation
│   │   └── Footer.tsx      # Footer with inline SVG logo
│   │
│   └── shared/
│       ├── AnimatedCounter.tsx  # Smooth number counter
│       └── Badge.tsx
│
└── lib/
    ├── constants.ts        # NAV_LINKS, COMMODITIES, CARGO_ROUTES, FAQs
    └── demo-machine.ts     # Demo state machine (useReducer)
```

---

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
# Clone the repo
git clone https://github.com/your-username/layar-app.git
cd layar-app

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page with hero, stats, how-it-works, testimonials |
| `/demo` | Interactive 5-step demo (invoice → disbursement) |
| `/how-it-works` | Full technical breakdown of the 5-stage pipeline |
| `/about` | Team, mission, and problem statement |
| `/investors` | Yield breakdown, risk model, FAQ, pool stats |

---

## Demo flow

The `/demo` page simulates the complete Layar pipeline with no wallet or real transactions required. All data is generated locally.

```
[Invoice Form] → [IoT Verification] → [Token Minted] → [Funding Progress] → [Disbursement]
     Step 1            Step 2              Step 3             Step 4              Step 5
```

Each step transition uses a 3D perspective animation (`rotateX` flip). The idle card uses real-time mouse-follow tilt via Framer Motion `useMotionValue` + `useSpring`.

---

## Design system

- **Primary green:** `#1A7F5A`
- **Accent amber:** `#C17D3C`
- **Background light:** `#FAFAF9`
- **Background dark:** `#080908`
- **Text primary:** `#1C1C1A`
- **Text secondary:** `#6B7280`

Key patterns used throughout:
- **Aurora gradients** — slow-shifting radial glows on dark sections
- **Grid lines** — subtle `rgba(26,127,90,0.04)` grid on dark backgrounds
- **3D mouse tilt** — `perspective` + `rotateX/Y` springs on interactive cards
- **Glassmorphism** — `backdrop-blur` with semi-transparent borders
- **Monospace data labels** — `font-mono` for metrics and terminal-style text

---

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional | Your production URL for OG metadata. Defaults to `https://layar.vercel.app` |

Create a `.env.local` file for local overrides:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

---

## Deploy to Vercel

The simplest path — Vercel auto-detects Next.js with zero config.

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. Leave all settings as default (build command: `npm run build`)
4. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom domain in **Environment Variables**
5. Click **Deploy**

Security headers (CSP, X-Frame-Options, etc.) are pre-configured in `next.config.mjs`.

---

## License

Private. All rights reserved — PT Layar Teknologi Nusantara.

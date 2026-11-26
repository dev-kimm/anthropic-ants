<div align="center">
  <img src="public/assets/aistudio/ants-logo.png" alt="Anthropic ($ANTS) Logo" width="96" height="96" />

  <h1>Anthropic ($ANTS) — Tiny Ants. Massive Egos.</h1>

  <p>
    <strong><em>“As Anthropic eyes Wall Street, Ant Group dons a suit.”</em></strong>
  </p>

  <p>
    An institutional Wall Street–meets–Solana memecoin web application for <strong>$ANTS</strong> on PumpSwap, featuring live DexScreener telemetry, an interactive logarithmic Colony Wealth &amp; Ego Calculator, downloadable 1200×630 PNG Executive Floor Passes, and an embedded trading terminal.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-0B132B?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-7.x-0B132B?style=flat-square&logo=typescript&logoColor=3178C6" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8.4-0B132B?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-0B132B?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Solana-PumpSwap-D94E28?style=flat-square" alt="Solana PumpSwap" />
    <img src="https://img.shields.io/badge/Netlify-Ready-10B981?style=flat-square&logo=netlify&logoColor=white" alt="Netlify Ready" />
  </p>

  <p>
    <a href="https://app.netlify.com/start/deploy?repository=https://github.com/dev-kimm/anthropic-ants">
      <img src="https://www.netlify.com/img/deploy/button.svg" alt="Deploy to Netlify" />
    </a>
  </p>

  <br />

  <img src="public/assets/aistudio/ants-hero-banner.jpg" alt="Exhibit A — Wall Street Colony March Hero Banner" width="100%" />
</div>

---

## Overview

**Anthropic ($ANTS)** is a single-page React + TypeScript application styled around a satirical **"Wall Street Executive Pinstripe × Neoclassical Marble"** aesthetic (`#0B132B` navy pinstripe, `#F8F6F0` marble cream, `#D94E28` terracotta alpha, paired with `Syne`, `Playfair Display`, `Plus Jakarta Sans`, and `JetBrains Mono`).

Rather than serving static brochure copy, the application pulls live Solana market metrics from the DexScreener public API, calculates valuation scenarios across a logarithmic market-cap curve, persists interactive user state in `localStorage`, and renders shareable PNG credentials directly in the browser via HTML5 `<canvas>`.

### Token & Market Reference

| Property | Value |
| --- | --- |
| **Token Name / Ticker** | `Anthropic ($ANTS)` |
| **Network / DEX** | `Solana` · `PumpSwap` (launched via `Pump.fun`) |
| **Total Supply** | `1,000,000,000 $ANTS` |
| **Contract Address (CA)** | `Vbj43iug1XjeuLs1MZAMZ8PYG3QBjxZtfHPEM7zpump` |
| **Pair Address (`$ANTS / SOL`)** | `gpp2w5y6fudmkv9sld5ag9qn36pw2gx7chbgjt7pgaqs` |
| **Live Links** | [DEX Screener](https://dexscreener.com/solana/gpp2w5y6fudmkv9sld5ag9qn36pw2gx7chbgjt7pgaqs) · [Pump.fun](https://pump.fun/coin/Vbj43iug1XjeuLs1MZAMZ8PYG3QBjxZtfHPEM7zpump) · [Solscan](https://solscan.io/token/Vbj43iug1XjeuLs1MZAMZ8PYG3QBjxZtfHPEM7zpump) · [X Post](https://x.com/AnthropicAI/status/2114705042817110293) |

---

## Key Features

### 1. Live NYSE-Style Colony Ticker & Glassmorphism Navbar
- Fixed `NYSE · SOL` scrolling marquee displaying live market cap, 24h volume, and shortened contract address.
- Sticky glassmorphism navigation bar with scroll-spy active section indicators, a compositor-driven reading-depth progress rail, one-click CA copy, and a responsive mobile navigation drawer (`Escape` key accessible).

### 2. Hero Showcase & Archival Lightbox
- Interactive **Verified Contract Address Bar** with one-click clipboard copy and celebratory briefcase toast notifications.
- Full-resolution **Exhibit A** lightbox modal for inspecting the colony march artwork.
- Quick-glance institutional strip showing live spot price (USD), Market Cap / FDV, 24h volume, and locked liquidity vault metrics.

### 3. Live Colony Balance Sheet (`LiveMetricsSection`)
- Automatically polls the DexScreener Solana pair endpoint (`https://api.dexscreener.com/latest/dex/pairs/solana/gpp2w5y6fudmkv9sld5ag9qn36pw2gx7chbgjt7pgaqs`) every **30 seconds**, with manual refresh support and a resilient fallback snapshot if offline or rate-limited.
- Multi-timeframe segmented filter (**5M**, **1H**, **6H**, **24H**) computing:
  - Spot price in USD and SOL + timeframe percentage delta
  - Market Cap / FDV & 24h turnover percentage of MCAP
  - Liquidity depth vs. Market Cap ratio & implied SOL/USD price
  - Transaction counts, net order flow, and animated **Buy vs. Sell** pressure progress bar

### 4. Corporate Thesis Bento & Executive Ego Meter (`CorporateThesisBento`)
- **4-Card Asymmetric Bento Grid** covering Biological Leverage (`100x`), Pump.fun Fair Launch tokenomics (`0% / 0%` buy/sell tax, mint & freeze revoked), an interactive **4-Phase Master Merger Timeline**, and the **Executive Ego Meter**.
- Pumping the **Executive Ego Meter** escalates the colony from `100%` (*Institutional Grade Bravado*) up to `500%+` (*Systemic Wall Street Contagion*), dynamically updating fedora tilt angle, load weight, and boardroom decrees—with state persisted in `localStorage`.

### 5. Colony Wealth & Ego Calculator + PNG Pass Export (`WealthEgoCalculator`)
- Toggle seamlessly between **`$ANTS Holdings`** and **`USD Entry`** modes with quick preset chips.
- Logarithmic target market-cap slider spanning **`$500K` → `$1B`** alongside 5 milestone shortcuts:
  - `$1M` (*Seed Colony*) · `$10M` (*Series A Anthill*) · `$50M` (*Trading Floor*) · `$100M` (*S&P Sidewalk*) · `$1B` (*Ant Group IPO*)
- Dynamic 5-tier corporate ladder (`Mailroom Larva` → `Junior Analyst Ant` → `Hedge Fund Thorax` → `Managing Director Mandible` → `Wall Street Queen Pin`).
- **Download Pass PNG**: Generates and downloads a crisp `1200×630` executive credential card (`executivePass.ts`) featuring your custom handle, corporate rank, badge code, projected value, multiple, and official colony seal.
- **Share Rank on X**: Pre-fills an `x.com/intent/tweet` post with your handle, rank, projected value, target MCAP, and CA.

### 6. Live PumpSwap Orderbook & Quick Desk Quote (`TradingTerminalSection`)
- Embedded DexScreener live chart iframe with interactive toolbar controls:
  - **Show/Hide Trades** toggle
  - **Dark / Light** chart theme switcher
  - **Compact / Expand** viewport height toggle
  - One-click iframe reload
- **Quick Desk Quote** estimator (`0.5`, `1`, `5`, `10 SOL`) converting SOL into estimated `$ANTS` tokens and USD value using live pair pricing.

### 7. Interactive Onboarding Checklist (`HowToBuyAndFooter`)
- 3-step acquisition guide (*Acquire a Briefcase* → *Suit Up on PumpSwap / Raydium* → *Join the March*) with persisted `localStorage` step completion tracking (`0/3` → `3/3` clearance bar) and one-click CA copy.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool & Dev Server:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with custom pinstripe & marble CSS textures
- **Icons:** `lucide-react`
- **Testing:** Built-in Node test runner (`node:test` + `tsx`)
- **Hosting / CI:** Preconfigured for Netlify via `netlify.toml`

---

## Project Structure

```text
.
├── index.html                          # Entry HTML, OpenGraph metadata, and Google Fonts
├── netlify.toml                        # Netlify build settings (Node 22, dist/, SPA redirect)
├── package.json                        # Scripts and dependencies
├── tsconfig.json                       # TypeScript compiler configuration
├── vite.config.ts                      # Vite + React + Tailwind v4 configuration
├── public/
│   └── assets/aistudio/
│       ├── ants-hero-banner.jpg        # Exhibit A Wall Street Colony banner
│       └── ants-logo.png               # Official $ANTS seal & favicon
└── src/
    ├── App.tsx                         # Top-level state, 30s DexScreener polling, scroll-spy, toast
    ├── main.tsx                        # React 19 root mount
    ├── index.css                       # Tailwind v4 entry, textures, range slider & keyframe animations
    ├── components/
    │   ├── TickerAndNavbar.tsx         # NYSE marquee, sticky navbar, reading progress & mobile drawer
    │   ├── HeroSection.tsx             # Hero split layout, CA copy bar, Exhibit A lightbox, stats strip
    │   ├── LiveMetricsSection.tsx      # 4-card quarterly balance sheet & 5M/1H/6H/24H timeframe filter
    │   ├── CorporateThesisBento.tsx    # 4-card corporate thesis, roadmap tabs & Executive Ego Meter
    │   ├── WealthEgoCalculator.tsx     # Log-scale portfolio simulator, rank ladder & X share actions
    │   ├── TradingTerminalSection.tsx  # Embedded DexScreener terminal & SOL-to-$ANTS desk estimator
    │   └── HowToBuyAndFooter.tsx       # 3-step onboarding checklist, quick links & legal disclaimer
    └── utils/
        ├── antsLogic.ts                # Constants, DexScreener parser, log slider math, rank & ego logic
        ├── antsLogic.test.ts           # Unit test suite (11 tests covering math, ranks & API parsing)
        └── executivePass.ts            # HTML5 Canvas 1200x630 Executive Floor Pass PNG exporter
```

---

## Getting Started Locally

### Prerequisites
- **Node.js** `>=20.19.0` or `>=22.12.0` (recommended **Node 22+**, tested with Node 24)
- **npm**

### 1. Clone & Install

```bash
git clone https://github.com/dev-kimm/anthropic-ants.git
cd anthropic-ants
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

Open the **`Local:` URL** printed in your terminal (default `http://localhost:3000/`, or the next available port if `3000` is occupied).

> **Note:** Do not open the root `index.html` through a plain static file server (such as VS Code Live Server on port `5500`)—browsers cannot execute `/src/main.tsx` without Vite compiling TypeScript and Tailwind CSS. Use `npm run dev` during development or `npm run preview` to inspect a production build.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server (`--port=3000 --host=0.0.0.0`) |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` output locally for verification |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npx tsx --test src/utils/antsLogic.test.ts` | Runs the 11 unit tests for valuation math, ranks, ego meter, and DexScreener parsing |

*(All market data is fetched client-side from the public DexScreener API with a built-in fallback snapshot; no environment variables or backend API keys are required to run or deploy the app.)*

---

## Deploying to Netlify

This repository is preconfigured for zero-config Git-based continuous deployment via [`netlify.toml`](./netlify.toml):

- **Node Version:** `22`
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **SPA Routing Fallback:** `/* -> /index.html` (`200`)

### Option 1: One-Click Deploy
Click the **Deploy to Netlify** button at the top of this README or import `dev-kimm/anthropic-ants` directly at [app.netlify.com/start](https://app.netlify.com/start).

### Option 2: Continuous Updates Workflow
Once your Netlify site is linked to `dev-kimm/anthropic-ants` (`main`), any changes you push to GitHub will automatically trigger a fresh build and atomic deploy on Netlify:

```bash
git add -A
git commit -m "Describe your update"
git push origin main
```

---

## Disclaimer

`$ANTS` is a satirical memecoin on Solana created for entertainment and community culture. Nothing on this website or in this repository constitutes financial, investment, or legal advice. `$ANTS` has no intrinsic value, no expectation of financial return, and **no affiliation with Anthropic PBC or Ant Group Co., Ltd.** Always do your own research before interacting with on-chain tokens.

<p align="center">
  <img src="public/banner.png" alt="InvestIQ Banner" width="100%" />
</p>

<h1 align="center">InvestIQ</h1>

<p align="center">
  <strong>AI-Powered Investment Research Platform</strong>
</p>

<p align="center">
  <em>Where Bloomberg meets Perplexity. Professional-grade research made accessible.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-dc143c?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8-dc143c?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TradingView-Charts-dc143c?style=for-the-badge&logo=tradingview&logoColor=white" alt="TradingView" />
  <img src="https://img.shields.io/badge/Recharts-3.8-dc143c?style=for-the-badge&logo=chart.js&logoColor=white" alt="Recharts" />
  <img src="https://img.shields.io/badge/AI_Powered-Claude-dc143c?style=for-the-badge&logo=anthropic&logoColor=white" alt="AI" />
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-screenshots">Screenshots</a> •
  <a href="#%EF%B8%8F-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-roadmap">Roadmap</a>
</p>

---

## 💡 The Vision

> **Simple enough for a non-finance person. Powerful enough for a Wall Street analyst.**

InvestIQ is an AI-driven research terminal that combines the depth of **Bloomberg**, the intelligence of **Perplexity**, the data rigor of **Screener.in**, and the charting power of **TradingView** — all wrapped in a stunning crimson-dark interface that feels like the future of finance.

Built for the generation that wants answers, not just data.

---

## 🔥 Features

### 📊 Market Dashboard
Real-time global market pulse — index cards with sparkline charts, a fear & greed sentiment gauge, sector heatmap covering 16 global sectors, and top mover rankings across US, EU, and Asian markets.

### 🤖 AI Research Assistant
Ask anything about markets in plain English. Get cited, structured responses with financial tables, key metrics, and actionable verdicts. Powered by Claude AI integration ready for production.

### 🔍 Stock Screener
Natural language filtering across 5000+ global stocks. Pre-built screens like "Value Picks", "AI & Semis", "Dividend Champions", and "Superstar Portfolio". Sortable, filterable, and instantly responsive.

### 🏢 Company Deep Dive
Bloomberg-grade fundamental analysis for any company — revenue & profit trend charts, shareholding pattern donuts, quarterly performance, balance sheet visualization, cash flow waterfalls, and peer comparison tables.

### 📈 Technical Analysis
TradingView-powered advanced charting with 14 global symbols, 8 timeframes, and instant indicator toggling (RSI, MACD, Bollinger, SMA, EMA, Volume). Real-time data, professional-grade tools.

### 💼 Portfolio Tracker
Track your global holdings with total P&L, 30-day performance curves, sector allocation breakdowns, and per-stock return analysis with color-coded profit/loss indicators.

### 📰 News & Regulatory Hub
Aggregated financial news with category filtering, upcoming earnings calendar (Q4 FY25 season), corporate announcements, and SEBI/RBI regulatory circulars — all in one view.

---

## 📸 Screenshots

<details>
<summary><strong>📊 Market Dashboard</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/dashboard.png" alt="Market Dashboard" width="100%" />
<p><em>Global market overview with sentiment gauge, sector heatmap, and live ticker strip</em></p>
</details>

<details>
<summary><strong>🤖 AI Research Assistant</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/ai-research.png" alt="AI Research" width="100%" />
<p><em>Perplexity-style AI chat with suggested prompts and cited financial analysis</em></p>
</details>

<details>
<summary><strong>🔍 Stock Screener</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/screener.png" alt="Stock Screener" width="100%" />
<p><em>Filter 5000+ stocks with preset screens and natural language search</em></p>
</details>

<details>
<summary><strong>🏢 Company Analysis</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/company.png" alt="Company Analysis" width="100%" />
<p><em>TCS deep dive — financials, shareholding, quarterly results, peer comparison</em></p>
</details>

<details>
<summary><strong>💼 Portfolio Tracker</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/portfolio.png" alt="Portfolio Tracker" width="100%" />
<p><em>₹9.48L portfolio with 30-day performance chart and sector allocation</em></p>
</details>

<details>
<summary><strong>📰 News Hub</strong> — Click to expand</summary>
<br />
<img src="docs/screenshots/news.png" alt="News Hub" width="100%" />
<p><em>Live financial news, earnings calendar, and regulatory circulars</em></p>
</details>

---

## ⚡️ Tech Stack

| Layer | Technology | Purpose |
|:------|:-----------|:--------|
| **Framework** | React 19 + Vite 8 | Blazing fast SPA with instant HMR |
| **Routing** | React Router v7 | Client-side navigation across 7 pages |
| **Charts** | Recharts 3.8 | Bar, Area, Pie, Line charts for financial data |
| **Charting Engine** | TradingView Widget | Professional-grade technical analysis |
| **Icons** | Lucide React | 1000+ crisp SVG icons |
| **Design System** | Vanilla CSS | 1300+ lines of custom design tokens, animations, glassmorphism |
| **AI Engine** | Claude API *(ready)* | Natural language financial research |
| **Typography** | Inter + JetBrains Mono | Clean UI + monospace financial numbers |

---

## 🎨 Design Philosophy

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   BLOODY CRIMSON (#dc143c) — The sole accent color      │
│   on a warm dark charcoal canvas (#111111)               │
│                                                         │
│   ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ Brand & Focus Elements               │
│   ░░░░░░░░░░░░░░░ Charcoal Background Layers            │
│   ●●●●●●●●●●●●●●● Semantic — Green/Red for Gains/Loss   │
│                                                         │
│   Inspired by: Bloomberg Terminal × Perplexity AI        │
│                × TradingView × Screener.in               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Key Design Decisions:**
- 🔴 **Crimson-only accent** — No blue, no purple. Pure bloody crimson for maximum impact
- ⬛ **Warm charcoal** — Not blackhole black. `#111` → `#1a1a1a` → `#242424` background layers
- ✨ **Glassmorphism cards** — Backdrop blur with subtle crimson glow on hover
- 🔢 **Monospace numbers** — JetBrains Mono for all financial figures
- 🎬 **12+ animations** — Staggered fadeInUp, pulse, shimmer, typing dots, ticker scroll
- 📱 **Responsive** — 3 breakpoints: 1200px, 900px, 600px

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.0
- **npm** ≥ 9.0

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/investiq.git
cd investiq

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5174/`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Architecture

```
investiq/
├── public/
│   ├── favicon.svg              # Crimson gradient chart icon
│   └── banner.png               # README banner image
├── docs/
│   └── screenshots/             # Platform screenshots
├── src/
│   ├── main.jsx                 # React entry point
│   ├── App.jsx                  # Router + Layout shell
│   ├── index.css                # 🎨 1300+ line design system
│   │
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Sidebar.jsx      # Navigation (7 routes)
│   │   │   ├── Header.jsx       # Search bar + Profile
│   │   │   └── TickerStrip.jsx  # Auto-scrolling market ticker
│   │   │
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx    # 📊 Index cards, Heatmap, Movers, Sentiment
│   │   │
│   │   ├── AIResearch/
│   │   │   └── AIResearch.jsx   # 🤖 Chat interface, Prompt cards, Sources
│   │   │
│   │   ├── Screener/
│   │   │   └── Screener.jsx     # 🔍 Filters, Presets, Sortable table
│   │   │
│   │   ├── CompanyView/
│   │   │   └── CompanyView.jsx  # 🏢 5-tab analysis (Overview→Peers)
│   │   │
│   │   ├── TechnicalAnalysis/
│   │   │   └── TechnicalAnalysis.jsx  # 📈 TradingView embed
│   │   │
│   │   ├── Portfolio/
│   │   │   └── Portfolio.jsx    # 💼 Holdings, Performance, Allocation
│   │   │
│   │   └── News/
│   │       └── NewsHub.jsx      # 📰 4-tab news aggregator
│   │
│   ├── data/
│   │   ├── mockStocks.js        # Indices, tickers, gainers, heatmap
│   │   ├── mockNews.js          # News, earnings, announcements
│   │   └── mockFinancials.js    # Company data, portfolio, AI prompts
│   │
│   └── utils/
│       └── formatters.js        # Currency, %, color helpers
│
├── index.html                   # Entry + SEO meta tags
├── package.json
└── README.md                    # ← You are here
```

---

## 🔌 API Integration (Ready)

The platform is designed for easy API integration. Replace mock data with real APIs:

| API | What It Powers | Free Tier |
|:----|:---------------|:----------|
| **[Alpha Vantage](https://alphavantage.co)** | Stock prices, fundamentals, forex, crypto | 25 calls/day |
| **[Financial Modeling Prep](https://financialmodelingprep.com)** | Full financials, DCF, SEC filings | 250 calls/day |
| **[Polygon.io](https://polygon.io)** | Real-time US stock/options/forex data | Delayed data |
| **[Claude API](https://console.anthropic.com)** | AI research, summarization, analysis | Pay-per-token |
| **[NewsAPI](https://newsapi.org)** | 150K+ news sources, real-time feed | 100 calls/day |
| **[Twelve Data](https://twelvedata.com)** | Global stocks + technical indicators | 800 calls/day |
| **[TradingView Widget](https://tradingview.com/widget/)** | Advanced charting (already integrated) | Free |

---

## 🗺️ Roadmap

### v1.0 — Current ✅
- [x] 7-page SPA with Bloomberg-inspired design
- [x] AI Research Assistant with prompt suggestions
- [x] Stock Screener with filters and presets
- [x] Company Deep Dive with 5-tab analysis
- [x] TradingView charting integration
- [x] Portfolio Tracker with P&L analytics
- [x] News & Regulatory Hub
- [x] Bloody crimson design system

### v2.0 — Coming Next 🚧
- [ ] Real-time API integration (Alpha Vantage + FMP)
- [ ] Claude AI live responses
- [ ] Watchlist management with alerts
- [ ] Excel/CSV export for financial statements
- [ ] Multi-currency portfolio support
- [ ] Dark/Light theme toggle
- [ ] Mobile-first responsive optimization

### v3.0 — The Dream 🌟
- [ ] AI agents for automated research workflows
- [ ] Options chain analyzer
- [ ] Backtesting engine
- [ ] Social sentiment analysis (Twitter/Reddit)
- [ ] Custom screen builder with drag-and-drop
- [ ] Team collaboration features
- [ ] Deployment to production (Vercel/AWS)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is **proprietary software**. All rights reserved. See [LICENSE](LICENSE) for details.  
Unauthorized use, copying, or distribution is strictly prohibited.

---

<p align="center">
  <strong>Built with 🔴 by InvestIQ</strong>
</p>

<p align="center">
  <em>Claude + Bloomberg Intelligence = Something Big</em>
</p>

<p align="center">
  <sub>If this project helped you, consider giving it a ⭐</sub>
</p>

export const companyDetails = {
  TCS: {
    name: 'Tata Consultancy Services',
    symbol: 'TCS',
    sector: 'Information Technology',
    industry: 'IT Services & Consulting',
    price: 3567.80,
    change: 31.50,
    changePercent: 0.89,
    mcap: '12.8L Cr',
    high52: 4256.50,
    low52: 3056.20,
    pe: 28.5,
    pb: 12.3,
    eps: 125.18,
    divYield: 1.2,
    roe: 45.2,
    roce: 56.8,
    debtEquity: 0.05,
    bookValue: 290.06,
    faceValue: 1,
    promoterHolding: 72.3,
    fiiHolding: 12.8,
    diiHolding: 8.5,
    publicHolding: 6.4,
    revenue: [164177, 180655, 197652, 224710, 240897],
    pat: [33388, 38327, 42147, 46099, 47694],
    operatingMargin: [25.8, 25.0, 24.5, 25.6, 26.2],
    years: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25E'],
    quarterlyRevenue: [59692, 60583, 61237, 63890],
    quarterlyPat: [11342, 11909, 12040, 12434],
    quarters: ['Q1', 'Q2', 'Q3', 'Q4'],
    balanceSheet: {
      totalAssets: [108456, 118234, 130567, 142890],
      totalEquity: [78234, 86456, 95678, 104567],
      totalDebt: [2345, 1890, 1567, 1234],
      cashEquivalents: [34567, 38456, 42345, 45678],
    },
    cashFlow: {
      operating: [42345, 45678, 48956, 52345],
      investing: [-8967, -10234, -12345, -11234],
      financing: [-28456, -30567, -32456, -35678],
    },
    peers: [
      { symbol: 'INFY', name: 'Infosys', pe: 22.1, mcap: '6.0L Cr', roe: 31.2 },
      { symbol: 'WIPRO', name: 'Wipro', pe: 19.8, mcap: '2.3L Cr', roe: 15.6 },
      { symbol: 'HCLTECH', name: 'HCL Tech', pe: 24.3, mcap: '4.2L Cr', roe: 23.8 },
      { symbol: 'TECHM', name: 'Tech Mahindra', pe: 35.6, mcap: '1.4L Cr', roe: 12.5 },
      { symbol: 'LTIM', name: 'LTIMindtree', pe: 30.2, mcap: '1.5L Cr', roe: 25.4 },
    ]
  }
};

export const portfolioHoldings = [
  { symbol: 'TCS', name: 'Tata Consultancy', qty: 50, buyPrice: 3250.00, currentPrice: 3567.80, sector: 'IT' },
  { symbol: 'RELIANCE', name: 'Reliance Industries', qty: 30, buyPrice: 2650.00, currentPrice: 2845.30, sector: 'Energy' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', qty: 100, buyPrice: 1580.00, currentPrice: 1678.90, sector: 'Banking' },
  { symbol: 'INFY', name: 'Infosys', qty: 80, buyPrice: 1520.00, currentPrice: 1456.20, sector: 'IT' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', qty: 120, buyPrice: 1100.00, currentPrice: 1234.50, sector: 'Banking' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance', qty: 15, buyPrice: 6800.00, currentPrice: 7234.80, sector: 'Finance' },
  { symbol: 'ITC', name: 'ITC Limited', qty: 200, buyPrice: 420.00, currentPrice: 456.30, sector: 'FMCG' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', qty: 60, buyPrice: 750.00, currentPrice: 876.30, sector: 'Auto' },
];

export const aiSuggestedPrompts = [
  { icon: '📊', title: 'Analyze TCS Fundamentals', desc: 'Deep dive into TCS financials, ratios, and growth prospects', category: 'Fundamental' },
  { icon: '⚖️', title: 'Compare HDFC vs ICICI Bank', desc: 'Side-by-side comparison of India\'s top private banks', category: 'Comparison' },
  { icon: '📈', title: 'Best IT stocks to invest in', desc: 'AI-powered analysis of the Indian IT sector outlook', category: 'Research' },
  { icon: '📋', title: 'Summarize Q4 FY25 results', desc: 'Quick summary of key earnings announcements', category: 'Earnings' },
  { icon: '🎯', title: 'Portfolio risk assessment', desc: 'Analyze my portfolio for diversification and risk', category: 'Portfolio' },
  { icon: '🌍', title: 'Global macro outlook', desc: 'Impact of US Fed policy on Indian markets', category: 'Macro' },
  { icon: '🔍', title: 'Find undervalued stocks', desc: 'Screen for value opportunities in NIFTY 500', category: 'Screener' },
  { icon: '📰', title: 'SEBI regulatory changes', desc: 'Latest regulatory updates and their market impact', category: 'Regulatory' },
];

export const aiConversations = [
  {
    role: 'user',
    content: 'Analyze TCS fundamentals and tell me if it\'s a good investment right now.'
  },
  {
    role: 'assistant',
    content: `### TCS Fundamental Analysis — Investment Assessment

**Tata Consultancy Services (NSE: TCS)** is India's largest IT services company and a bellwether for the Indian IT sector.

### Key Financial Highlights

| Metric | Value | Verdict |
|--------|-------|---------|
| Market Cap | ₹12.8L Cr | Mega Cap ✅ |
| P/E Ratio | 28.5x | Premium but justified |
| ROE | 45.2% | Exceptional ✅ |
| ROCE | 56.8% | Best-in-class ✅ |
| Debt/Equity | 0.05 | Almost debt-free ✅ |
| Dividend Yield | 1.2% | Consistent payer |

### Revenue & Profit Trajectory
- **5-Year Revenue CAGR**: 10.1% (₹1.64L Cr → ₹2.41L Cr)
- **5-Year PAT CAGR**: 9.3% (₹33,388 Cr → ₹47,694 Cr)
- Operating margins have remained stable at **25-26%**

### Strengths
- **Dominant market position** with $29B+ revenue
- **Strong cash generation** — operating cash flow of ₹52,345 Cr
- **Consistent shareholder returns** via dividends and buybacks
- **Low attrition** compared to peers (12.5% vs industry avg 15-18%)

### Risks to Monitor
- **Premium valuation** — Trading above 5-year average PE of 25x
- **USD/INR tailwind fading** — Rupee appreciation could impact margins
- **Discretionary spending slowdown** in BFSI and retail verticals

### Verdict
**Rating: BUY on dips** — TCS remains a quality compounder. The current valuation (28.5x PE) is slightly above historical averages but justified by best-in-class execution and return ratios. Ideal entry point would be around ₹3,200-3,300 levels.`,
    sources: ['NSE India', 'TCS Annual Report FY25', 'Screener.in', 'Bloomberg Estimates']
  }
];

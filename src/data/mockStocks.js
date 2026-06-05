export const marketIndices = [
  { name: 'S&P 500', value: 5842.30, change: 68.50, changePercent: 1.19, data: [5700, 5720, 5750, 5730, 5780, 5800, 5790, 5820, 5842] },
  { name: 'NASDAQ 100', value: 18456.20, change: 234.10, changePercent: 1.29, data: [17800, 17900, 18100, 18000, 18200, 18300, 18250, 18400, 18456] },
  { name: 'DOW JONES', value: 42345.60, change: 312.40, changePercent: 0.74, data: [41600, 41700, 41900, 41800, 42000, 42100, 42050, 42200, 42345] },
  { name: 'NIFTY 50', value: 23847.55, change: 287.40, changePercent: 1.22, data: [23100, 23200, 23450, 23300, 23500, 23650, 23560, 23700, 23847] },
  { name: 'FTSE 100', value: 8456.30, change: -42.80, changePercent: -0.50, data: [8500, 8520, 8490, 8510, 8480, 8470, 8460, 8455, 8456] },
  { name: 'DAX 40', value: 22134.50, change: 178.90, changePercent: 0.82, data: [21700, 21800, 21900, 21850, 22000, 22050, 22100, 22120, 22134] },
  { name: 'NIKKEI 225', value: 38567.80, change: -234.50, changePercent: -0.60, data: [38900, 38850, 38800, 38750, 38700, 38650, 38600, 38580, 38567] },
  { name: 'HANG SENG', value: 21234.60, change: 345.20, changePercent: 1.65, data: [20600, 20700, 20850, 20900, 21000, 21100, 21150, 21200, 21234] },
];

export const tickerData = [
  { symbol: 'S&P 500', price: '5,842.30', change: '+1.19%', up: true },
  { symbol: 'NASDAQ', price: '18,456.20', change: '+1.29%', up: true },
  { symbol: 'DOW', price: '42,345.60', change: '+0.74%', up: true },
  { symbol: 'NIFTY', price: '23,847.55', change: '+1.22%', up: true },
  { symbol: 'FTSE', price: '8,456.30', change: '-0.50%', up: false },
  { symbol: 'DAX', price: '22,134.50', change: '+0.82%', up: true },
  { symbol: 'NIKKEI', price: '38,567.80', change: '-0.60%', up: false },
  { symbol: 'HANG SENG', price: '21,234.60', change: '+1.65%', up: true },
  { symbol: 'GOLD', price: '$4,823.40', change: '+0.85%', up: true },
  { symbol: 'CRUDE OIL', price: '$68.45', change: '-1.23%', up: false },
  { symbol: 'BTC', price: '$82,456', change: '+2.45%', up: true },
  { symbol: 'ETH', price: '$3,245', change: '+1.87%', up: true },
  { symbol: 'EUR/USD', price: '1.0845', change: '+0.32%', up: true },
  { symbol: 'USD/JPY', price: '152.34', change: '-0.18%', up: false },
  { symbol: 'GBP/USD', price: '1.2678', change: '+0.15%', up: true },
  { symbol: 'US 10Y', price: '4.28%', change: '-0.05%', up: false },
  { symbol: 'VIX', price: '14.32', change: '-5.40%', up: false },
  { symbol: 'AAPL', price: '$218.24', change: '+1.34%', up: true },
  { symbol: 'MSFT', price: '$428.50', change: '+0.89%', up: true },
  { symbol: 'NVDA', price: '$875.30', change: '+3.56%', up: true },
];

export const topGainers = [
  { symbol: 'NVDA', name: 'NVIDIA Corp', price: 875.30, change: 3.56, volume: '142.4M', sector: 'Technology' },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 245.80, change: 4.23, volume: '98.6M', sector: 'Auto/EV' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', price: 178.40, change: 3.89, volume: '45.2M', sector: 'Semiconductors' },
  { symbol: 'META', name: 'Meta Platforms', price: 512.30, change: 2.87, volume: '28.9M', sector: 'Technology' },
  { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 3245.50, change: 5.67, volume: '12.4M', sector: 'Conglomerate' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 876.30, change: 4.23, volume: '28.6M', sector: 'Automobile' },
  { symbol: 'SAP', name: 'SAP SE', price: 215.60, change: 2.34, volume: '8.1M', sector: 'Enterprise SW' },
  { symbol: 'ASML', name: 'ASML Holding', price: 924.50, change: 3.12, volume: '5.2M', sector: 'Semiconductors' },
];

export const topLosers = [
  { symbol: 'PFE', name: 'Pfizer Inc', price: 26.80, change: -3.45, volume: '56.7M', sector: 'Pharma' },
  { symbol: 'BA', name: 'Boeing Company', price: 178.30, change: -2.89, volume: '19.1M', sector: 'Aerospace' },
  { symbol: 'NKE', name: 'Nike Inc', price: 78.40, change: -2.56, volume: '13.4M', sector: 'Consumer' },
  { symbol: 'BABA', name: 'Alibaba Group', price: 92.50, change: -2.12, volume: '32.8M', sector: 'E-Commerce' },
  { symbol: 'NESN', name: 'Nestle SA', price: 98.70, change: -1.89, volume: '4.2M', sector: 'FMCG' },
  { symbol: 'HINDUNILVR', name: 'Hindustan Unilever', price: 2345.60, change: -3.45, volume: '6.7M', sector: 'FMCG' },
];

export const sectorHeatmap = [
  { sector: 'Technology', change: 2.45, stocks: ['AAPL', 'MSFT', 'GOOG', 'META'] },
  { sector: 'Semiconductors', change: 3.78, stocks: ['NVDA', 'AMD', 'ASML', 'TSM'] },
  { sector: 'Financials', change: -0.89, stocks: ['JPM', 'GS', 'HSBC', 'HDFC'] },
  { sector: 'Healthcare', change: 1.23, stocks: ['UNH', 'JNJ', 'LLY', 'NVO'] },
  { sector: 'Auto & EV', change: 3.12, stocks: ['TSLA', 'TATA', 'BMW', 'TM'] },
  { sector: 'Consumer', change: -1.56, stocks: ['AMZN', 'NKE', 'LVMH', 'PG'] },
  { sector: 'Energy', change: 1.89, stocks: ['XOM', 'CVX', 'RIL', 'SHEL'] },
  { sector: 'Real Estate', change: -2.34, stocks: ['AMT', 'PLD', 'DLF', 'CCI'] },
  { sector: 'Industrials', change: 1.45, stocks: ['CAT', 'GE', 'L&T', 'HON'] },
  { sector: 'Telecom', change: 2.10, stocks: ['T', 'VZ', 'AIRTEL', 'DT'] },
  { sector: 'Materials', change: 0.67, stocks: ['LIN', 'SHW', 'TATA STL', 'BHP'] },
  { sector: 'Crypto/Web3', change: 4.56, stocks: ['BTC', 'ETH', 'SOL', 'COIN'] },
  { sector: 'Defence', change: 2.89, stocks: ['LMT', 'RTX', 'HAL', 'BAE'] },
  { sector: 'AI / Cloud', change: 3.45, stocks: ['PLTR', 'SNOW', 'CRM', 'NOW'] },
  { sector: 'Green Energy', change: 1.78, stocks: ['ENPH', 'FSLR', 'NEE', 'ADANI GR'] },
  { sector: 'Luxury', change: -0.23, stocks: ['LVMH', 'HERM', 'RMS', 'TITAN'] },
];

export const screenerStocks = [
  { symbol: 'AAPL', name: 'Apple Inc', price: 218.24, change: 1.34, mcap: '$3.4T', pe: 28.9, pb: 45.2, roe: 147.0, roce: 56.8, divYield: 0.5, debtEquity: 1.8, sector: 'Technology' },
  { symbol: 'MSFT', name: 'Microsoft Corp', price: 428.50, change: 0.89, mcap: '$3.2T', pe: 35.2, pb: 12.8, roe: 38.5, roce: 32.4, divYield: 0.7, debtEquity: 0.4, sector: 'Technology' },
  { symbol: 'NVDA', name: 'NVIDIA Corp', price: 875.30, change: 3.56, mcap: '$2.1T', pe: 62.5, pb: 55.3, roe: 69.2, roce: 65.1, divYield: 0.02, debtEquity: 0.4, sector: 'Semiconductors' },
  { symbol: 'AMZN', name: 'Amazon.com Inc', price: 186.40, change: 1.12, mcap: '$1.9T', pe: 58.3, pb: 8.9, roe: 22.1, roce: 13.5, divYield: 0.0, debtEquity: 0.6, sector: 'Consumer' },
  { symbol: 'GOOG', name: 'Alphabet Inc', price: 178.20, change: 0.67, mcap: '$2.2T', pe: 23.8, pb: 7.2, roe: 29.8, roce: 28.5, divYield: 0.5, debtEquity: 0.1, sector: 'Technology' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 198.70, change: 0.45, mcap: '$572B', pe: 11.8, pb: 1.9, roe: 17.2, roce: 15.8, divYield: 2.3, debtEquity: 1.2, sector: 'Financials' },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3567.80, change: 0.89, mcap: '$168B', pe: 28.5, pb: 12.3, roe: 45.2, roce: 56.8, divYield: 1.2, debtEquity: 0.05, sector: 'IT Services' },
  { symbol: 'TSLA', name: 'Tesla Inc', price: 245.80, change: 4.23, mcap: '$780B', pe: 62.1, pb: 15.8, roe: 20.3, roce: 18.7, divYield: 0.0, debtEquity: 0.1, sector: 'Auto/EV' },
  { symbol: 'ASML', name: 'ASML Holding NV', price: 924.50, change: 3.12, mcap: '$364B', pe: 45.2, pb: 25.6, roe: 62.3, roce: 42.1, divYield: 0.6, debtEquity: 0.3, sector: 'Semiconductors' },
  { symbol: 'V', name: 'Visa Inc', price: 278.90, change: 0.78, mcap: '$565B', pe: 30.2, pb: 13.4, roe: 44.8, roce: 32.5, divYield: 0.8, debtEquity: 0.6, sector: 'Financials' },
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2845.30, change: 1.56, mcap: '$230B', pe: 26.3, pb: 2.8, roe: 12.5, roce: 14.2, divYield: 0.3, debtEquity: 0.4, sector: 'Energy' },
  { symbol: 'LVMH', name: 'LVMH Moët Hennessy', price: 812.40, change: -0.45, mcap: '$408B', pe: 24.5, pb: 6.1, roe: 24.8, roce: 18.9, divYield: 1.6, debtEquity: 0.5, sector: 'Luxury' },
  { symbol: 'TSM', name: 'Taiwan Semiconductor', price: 178.50, change: 2.34, mcap: '$924B', pe: 26.8, pb: 8.2, roe: 26.5, roce: 24.8, divYield: 1.4, debtEquity: 0.3, sector: 'Semiconductors' },
  { symbol: 'SAP', name: 'SAP SE', price: 215.60, change: 1.89, mcap: '$265B', pe: 38.5, pb: 5.8, roe: 15.2, roce: 13.8, divYield: 1.1, debtEquity: 0.4, sector: 'Enterprise SW' },
  { symbol: 'WMT', name: 'Walmart Inc', price: 67.80, change: 0.34, mcap: '$545B', pe: 30.5, pb: 6.8, roe: 18.9, roce: 14.2, divYield: 1.3, debtEquity: 0.6, sector: 'Retail' },
];

export const presetScreens = [
  { icon: '💎', name: 'Value Picks', desc: 'PE < 15, ROE > 15%, Low Debt globally', count: 67 },
  { icon: '🚀', name: 'Growth Stars', desc: 'Revenue growth > 20% across all markets', count: 48 },
  { icon: '💰', name: 'Dividend Champions', desc: 'Yield > 3%, consistent 5yr payouts', count: 89 },
  { icon: '🏦', name: 'Global Banks', desc: 'Top banks by AUM across US, EU, Asia', count: 32 },
  { icon: '⚡', name: 'Momentum Movers', desc: '52-week high breakout, volume spike', count: 45 },
  { icon: '🛡️', name: 'Defensive Bets', desc: 'Beta < 0.8, low volatility, steady earnings', count: 57 },
  { icon: '🤖', name: 'AI & Semis', desc: 'AI, chipmakers, and cloud leaders', count: 35 },
  { icon: '🌟', name: 'Superstar Portfolio', desc: 'Stocks held by Buffett, Dalio, Soros & more', count: 42 },
];

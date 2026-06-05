import React from 'react';
import { TrendingUp, TrendingDown, BarChart3, Activity, Zap, Eye, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { marketIndices, topGainers, topLosers, sectorHeatmap } from '../../data/mockStocks';
import { formatPercent, getChangeClass, getHeatmapColor } from '../../utils/formatters';

function IndexCard({ index, delay }) {
  const chartData = index.data.map((v, i) => ({ v }));
  const isUp = index.change > 0;

  return (
    <div className="card index-card animate-fadeInUp" style={{ animationDelay: `${delay}s` }}>
      <div className="index-name">{index.name}</div>
      <div className={`index-value ${getChangeClass(index.change)}`}>
        {index.value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
      </div>
      <div className={`index-change ${getChangeClass(index.change)}`}>
        {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {isUp ? '+' : ''}{index.change.toFixed(2)} ({formatPercent(index.changePercent)})
      </div>
      <div className="index-sparkline">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id={`grad-${index.name.replace(/\s/g,'')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isUp ? '#3fb950' : '#f85149'} stopOpacity={0.4} />
                <stop offset="100%" stopColor={isUp ? '#3fb950' : '#f85149'} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={isUp ? '#3fb950' : '#f85149'}
              strokeWidth={2}
              fill={`url(#grad-${index.name.replace(/\s/g,'')})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function MarketHeatmap() {
  return (
    <div className="card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
      <div className="section-header">
        <div className="section-title">
          <BarChart3 size={20} />
          Sector Heatmap
        </div>
        <span className="badge badge-accent">Live</span>
      </div>
      <div className="heatmap-grid">
        {sectorHeatmap.map((s) => (
          <div
            key={s.sector}
            className="heatmap-cell"
            style={{ background: getHeatmapColor(s.change) }}
          >
            <div className="heatmap-symbol">{s.sector}</div>
            <div className="heatmap-change">{formatPercent(s.change)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopMovers() {
  const [tab, setTab] = React.useState('gainers');
  const data = tab === 'gainers' ? topGainers : topLosers;

  return (
    <div className="card animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
      <div className="section-header">
        <div className="section-title">
          <Activity size={20} />
          Top Movers
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            className={`btn btn-sm ${tab === 'gainers' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('gainers')}
          >
            <TrendingUp size={14} /> Gainers
          </button>
          <button
            className={`btn btn-sm ${tab === 'losers' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('losers')}
          >
            <TrendingDown size={14} /> Losers
          </button>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Name</th>
              <th style={{ textAlign: 'right' }}>Price</th>
              <th style={{ textAlign: 'right' }}>Change %</th>
              <th style={{ textAlign: 'right' }}>Volume</th>
              <th>Sector</th>
            </tr>
          </thead>
          <tbody>
            {data.map((s) => (
              <tr key={s.symbol}>
                <td>
                  <span style={{ fontWeight: 700, color: 'var(--accent-crimson)' }}>{s.symbol}</span>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{s.name}</td>
                <td className="num">${s.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td className={`num ${getChangeClass(s.change)}`}>
                  {formatPercent(s.change)}
                </td>
                <td className="num">{s.volume}</td>
                <td><span className="badge badge-neutral">{s.sector}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MarketSentiment() {
  const score = 68;
  const label = score > 75 ? 'Extreme Greed' : score > 55 ? 'Greed' : score > 45 ? 'Neutral' : score > 25 ? 'Fear' : 'Extreme Fear';
  const color = score > 55 ? 'var(--color-gain)' : score > 45 ? 'var(--color-warn)' : 'var(--color-loss)';
  
  return (
    <div className="card animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
      <div className="section-header">
        <div className="section-title">
          <Zap size={20} />
          Market Sentiment
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ position: 'relative', width: 180, height: 100, margin: '0 auto' }}>
          <svg viewBox="0 0 180 100" width="180" height="100">
            <path d="M 10 90 A 80 80 0 0 1 170 90" fill="none" stroke="var(--border-default)" strokeWidth="12" strokeLinecap="round" />
            <path d="M 10 90 A 80 80 0 0 1 170 90" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 251.2} 251.2`}
              style={{ transition: 'stroke-dasharray 1s ease' }}
            />
          </svg>
          <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color }}>{score}</div>
          </div>
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 700, color, marginTop: 8 }}>{label}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: 4 }}>
          Based on 7 market indicators
        </div>
      </div>
      
      <div className="stat-grid" style={{ marginTop: 16 }}>
        {[
          { label: 'Net Fund Flow', value: '+$4.8B', positive: true },
          { label: 'S&P Futures', value: '+0.34%', positive: true },
          { label: 'Adv/Dec', value: '1,847 / 1,234', positive: true },
          { label: 'Put/Call', value: '0.83', positive: true },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ fontSize: '0.929rem', color: s.positive ? 'var(--color-gain)' : 'var(--color-loss)' }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickStats() {
  const stats = [
    { label: 'Global Market Cap', value: '$109.2T', icon: '🏛️' },
    { label: 'US 10Y Yield', value: '4.28%', icon: '📊' },
    { label: 'VIX Index', value: '14.32', icon: '⚡' },
    { label: 'DXY (Dollar)', value: '104.56', icon: '💵' },
    { label: 'Gold Spot', value: '$4,823', icon: '🥇' },
    { label: 'Crude Oil (WTI)', value: '$68.45', icon: '🛢️' },
  ];

  return (
    <div className="card animate-fadeInUp" style={{ animationDelay: '0.35s' }}>
      <div className="section-header">
        <div className="section-title">
          <Eye size={20} />
          Quick Stats
        </div>
      </div>
      <div className="stat-grid">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">
              <span style={{ marginRight: 4 }}>{s.icon}</span> {s.label}
            </div>
            <div className="stat-value">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
          Good Evening, Priya 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.857rem' }}>
          Here's your global market overview • {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="dashboard-grid" style={{ marginBottom: 20 }}>
        {marketIndices.slice(0, 4).map((idx, i) => (
          <IndexCard key={idx.name} index={idx} delay={i * 0.05} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <MarketSentiment />
        <MarketHeatmap />
      </div>

      <TopMovers />

      <div style={{ marginTop: 20 }}>
        <QuickStats />
      </div>
    </div>
  );
}

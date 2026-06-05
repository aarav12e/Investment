import React, { useState } from 'react';
import { Building2, TrendingUp, TrendingDown, Bot, ExternalLink, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area } from 'recharts';
import { companyDetails } from '../../data/mockFinancials';
import { formatPercent, getChangeClass } from '../../utils/formatters';

const COLORS = ['#dc143c', '#3fb950', '#f59e0b', '#e8e8e8', '#8b0000'];

export default function CompanyView() {
  const [activeTab, setActiveTab] = useState('overview');
  const company = companyDetails.TCS;

  const revenueData = company.years.map((y, i) => ({
    year: y,
    revenue: company.revenue[i],
    pat: company.pat[i],
    margin: company.operatingMargin[i],
  }));

  const quarterlyData = company.quarters.map((q, i) => ({
    quarter: q,
    revenue: company.quarterlyRevenue[i],
    pat: company.quarterlyPat[i],
  }));

  const shareholdingData = [
    { name: 'Promoter', value: company.promoterHolding, color: '#dc143c' },
    { name: 'FII', value: company.fiiHolding, color: '#f59e0b' },
    { name: 'DII', value: company.diiHolding, color: '#3fb950' },
    { name: 'Public', value: company.publicHolding, color: '#999999' },
  ];

  const balanceSheetData = company.years.slice(1).map((y, i) => ({
    year: y,
    assets: company.balanceSheet.totalAssets[i],
    equity: company.balanceSheet.totalEquity[i],
    debt: company.balanceSheet.totalDebt[i],
    cash: company.balanceSheet.cashEquivalents[i],
  }));

  const cashFlowData = company.years.slice(1).map((y, i) => ({
    year: y,
    operating: company.cashFlow.operating[i],
    investing: company.cashFlow.investing[i],
    financing: company.cashFlow.financing[i],
  }));

  const isUp = company.change > 0;

  const tabs = ['overview', 'financials', 'balance sheet', 'cash flow', 'peers'];

  const chartTooltipStyle = {
    contentStyle: {
      background: 'var(--bg-tertiary)',
      border: '1px solid var(--border-default)',
      borderRadius: 8,
      fontSize: '0.786rem',
      color: 'var(--text-primary)',
    },
  };

  return (
    <div>
      {/* Company Header */}
      <div className="company-header animate-fadeInUp">
        <div className="company-logo">{company.symbol.slice(0, 2)}</div>
        <div className="company-info" style={{ flex: 1 }}>
          <h1>{company.name}</h1>
          <div className="company-meta" style={{ marginBottom: 8 }}>
            <span className="badge badge-accent">{company.symbol}</span>
            <span className="badge badge-neutral">{company.sector}</span>
            <span className="badge badge-neutral">{company.industry}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
            <span className={`company-price ${getChangeClass(company.change)}`}>
              ₹{company.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
            <span className={`company-change ${getChangeClass(company.change)}`}>
              {isUp ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
              {isUp ? '+' : ''}₹{company.change.toFixed(2)} ({formatPercent(company.changePercent)})
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary">
            <Bot size={16} /> AI Analyze
          </button>
          <button className="btn btn-secondary">
            <ExternalLink size={16} /> NSE
          </button>
        </div>
      </div>

      {/* Key Ratios */}
      <div className="ratio-grid animate-fadeInUp" style={{ animationDelay: '0.1s', marginBottom: 24 }}>
        {[
          { label: 'Market Cap', value: company.mcap },
          { label: 'P/E Ratio', value: company.pe.toFixed(1) },
          { label: 'P/B Ratio', value: company.pb.toFixed(1) },
          { label: 'EPS', value: `₹${company.eps.toFixed(2)}` },
          { label: 'ROE', value: `${company.roe}%` },
          { label: 'ROCE', value: `${company.roce}%` },
          { label: 'Debt/Equity', value: company.debtEquity.toFixed(2) },
          { label: 'Div. Yield', value: `${company.divYield}%` },
          { label: 'Book Value', value: `₹${company.bookValue}` },
          { label: '52W High', value: `₹${company.high52.toLocaleString('en-IN')}` },
          { label: '52W Low', value: `₹${company.low52.toLocaleString('en-IN')}` },
          { label: 'Face Value', value: `₹${company.faceValue}` },
        ].map((r) => (
          <div key={r.label} className="ratio-item">
            <div className="ratio-label">{r.label}</div>
            <div className="ratio-value">{r.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs">
        {tabs.map((t) => (
          <div
            key={t}
            className={`tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
            style={{ textTransform: 'capitalize' }}
          >
            {t}
          </div>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }} className="animate-fadeIn">
          <div className="card">
            <div className="section-title" style={{ marginBottom: 16 }}>Revenue & Profit Trend (₹ Cr)</div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
                <XAxis dataKey="year" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <Tooltip {...chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#dc143c" radius={[4,4,0,0]} />
                <Bar dataKey="pat" name="PAT" fill="#3fb950" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <div className="section-title" style={{ marginBottom: 16 }}>Shareholding Pattern</div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={shareholdingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {shareholdingData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip {...chartTooltipStyle} formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {shareholdingData.map((s) => (
                <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.786rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: s.color }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                  <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <div className="section-title" style={{ marginBottom: 16 }}>Quarterly Performance (₹ Cr)</div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={quarterlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
                <XAxis dataKey="quarter" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <Tooltip {...chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#dc143c" radius={[4,4,0,0]} />
                <Bar dataKey="pat" name="PAT" fill="#8b0000" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'financials' && (
        <div className="card animate-fadeIn">
          <div className="section-title" style={{ marginBottom: 16 }}>Operating Margin Trend (%)</div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="marginGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#dc143c" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#dc143c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis domain={[20, 30]} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip {...chartTooltipStyle} />
              <Area type="monotone" dataKey="margin" name="OPM %" stroke="#dc143c" strokeWidth={3} fill="url(#marginGrad)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="data-table" style={{ marginTop: 20 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th style={{ textAlign: 'right' }}>Revenue (₹ Cr)</th>
                  <th style={{ textAlign: 'right' }}>PAT (₹ Cr)</th>
                  <th style={{ textAlign: 'right' }}>OPM %</th>
                  <th style={{ textAlign: 'right' }}>Revenue Growth</th>
                </tr>
              </thead>
              <tbody>
                {revenueData.map((r, i) => (
                  <tr key={r.year}>
                    <td style={{ fontWeight: 600 }}>{r.year}</td>
                    <td className="num">{r.revenue.toLocaleString('en-IN')}</td>
                    <td className="num">{r.pat.toLocaleString('en-IN')}</td>
                    <td className="num">{r.margin}%</td>
                    <td className="num text-gain">
                      {i > 0 ? `+${(((r.revenue - revenueData[i-1].revenue) / revenueData[i-1].revenue) * 100).toFixed(1)}%` : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'balance sheet' && (
        <div className="card animate-fadeIn">
          <div className="section-title" style={{ marginBottom: 16 }}>Balance Sheet Trend (₹ Cr)</div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={balanceSheetData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip {...chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="assets" name="Total Assets" fill="#dc143c" radius={[4,4,0,0]} />
              <Bar dataKey="equity" name="Equity" fill="#3fb950" radius={[4,4,0,0]} />
              <Bar dataKey="cash" name="Cash" fill="#f59e0b" radius={[4,4,0,0]} />
              <Bar dataKey="debt" name="Debt" fill="#f85149" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 'cash flow' && (
        <div className="card animate-fadeIn">
          <div className="section-title" style={{ marginBottom: 16 }}>Cash Flow Statement (₹ Cr)</div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cashFlowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip {...chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="operating" name="Operating" fill="#3fb950" radius={[4,4,0,0]} />
              <Bar dataKey="investing" name="Investing" fill="#f59e0b" radius={[4,4,0,0]} />
              <Bar dataKey="financing" name="Financing" fill="#f85149" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === 'peers' && (
        <div className="card animate-fadeIn">
          <div className="section-title" style={{ marginBottom: 16 }}>Peer Comparison</div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Symbol</th>
                <th style={{ textAlign: 'right' }}>Market Cap</th>
                <th style={{ textAlign: 'right' }}>P/E</th>
                <th style={{ textAlign: 'right' }}>ROE %</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ background: 'var(--accent-crimson-dim)' }}>
                <td style={{ fontWeight: 700 }}>{company.name}</td>
                <td><span style={{ color: 'var(--accent-crimson)', fontWeight: 700 }}>{company.symbol}</span></td>
                <td className="num">{company.mcap}</td>
                <td className="num">{company.pe.toFixed(1)}</td>
                <td className="num text-gain">{company.roe}%</td>
              </tr>
              {company.peers.map((p) => (
                <tr key={p.symbol}>
                  <td>{p.name}</td>
                  <td><span style={{ color: 'var(--accent-crimson)' }}>{p.symbol}</span></td>
                  <td className="num">{p.mcap}</td>
                  <td className="num">{p.pe.toFixed(1)}</td>
                  <td className="num" style={{ color: p.roe > 20 ? 'var(--color-gain)' : 'var(--text-primary)' }}>
                    {p.roe}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

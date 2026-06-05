import React, { useState } from 'react';
import { Briefcase, TrendingUp, TrendingDown, Plus, PieChart as PieIcon, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts';
import { portfolioHoldings } from '../../data/mockFinancials';
import { formatPercent, getChangeClass } from '../../utils/formatters';

const SECTOR_COLORS = {
  IT: '#dc143c',
  Energy: '#f59e0b',
  Banking: '#3fb950',
  Finance: '#8b0000',
  FMCG: '#999999',
  Auto: '#e8e8e8',
};

export default function Portfolio() {
  const [showAddModal, setShowAddModal] = useState(false);

  const totalInvested = portfolioHoldings.reduce((s, h) => s + h.buyPrice * h.qty, 0);
  const totalCurrent = portfolioHoldings.reduce((s, h) => s + h.currentPrice * h.qty, 0);
  const totalPnL = totalCurrent - totalInvested;
  const totalPnLPercent = (totalPnL / totalInvested) * 100;
  const dayPnL = 12456.78;
  const dayPnLPercent = 0.67;

  const enrichedHoldings = portfolioHoldings.map((h) => {
    const invested = h.buyPrice * h.qty;
    const current = h.currentPrice * h.qty;
    const pnl = current - invested;
    const pnlPercent = (pnl / invested) * 100;
    const allocation = (current / totalCurrent) * 100;
    return { ...h, invested, current, pnl, pnlPercent, allocation };
  });

  const sectorAllocation = Object.entries(
    enrichedHoldings.reduce((acc, h) => {
      acc[h.sector] = (acc[h.sector] || 0) + h.current;
      return acc;
    }, {})
  ).map(([name, value]) => ({
    name,
    value: Number(((value / totalCurrent) * 100).toFixed(1)),
    color: SECTOR_COLORS[name] || '#8b949e',
  }));

  const performanceData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    value: totalCurrent * (0.92 + Math.random() * 0.12 + i * 0.002),
  }));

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
            Portfolio Tracker
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.857rem' }}>
            Track your investments, monitor returns, and analyze allocation
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)} id="add-holding-btn">
          <Plus size={16} /> Add Holding
        </button>
      </div>

      {/* Summary Cards */}
      <div className="portfolio-summary animate-fadeInUp">
        <div className="portfolio-value-card">
          <div className="pv-label">Total Portfolio Value</div>
          <div className="pv-amount">₹{totalCurrent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
          <div className={`pv-change ${getChangeClass(totalPnL)}`}>
            {totalPnL > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            ₹{Math.abs(totalPnL).toLocaleString('en-IN', { minimumFractionDigits: 2 })} ({formatPercent(totalPnLPercent)})
          </div>
        </div>
        <div className="card">
          <div className="pv-label" style={{ fontSize: '0.786rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Total Invested</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700 }}>
            ₹{totalInvested.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="card">
          <div className="pv-label" style={{ fontSize: '0.786rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Today's P&L</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-gain)' }}>
            +₹{dayPnL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: '0.786rem', color: 'var(--color-gain)', fontFamily: 'var(--font-mono)' }}>
            +{dayPnLPercent}%
          </div>
        </div>
        <div className="card">
          <div className="pv-label" style={{ fontSize: '0.786rem', color: 'var(--text-secondary)', marginBottom: 4 }}>Holdings</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700 }}>
            {portfolioHoldings.length}
          </div>
          <div style={{ fontSize: '0.786rem', color: 'var(--text-secondary)' }}>
            Across {sectorAllocation.length} sectors
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 20 }}>
        <div className="card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <div className="section-title" style={{ marginBottom: 16 }}>
            <BarChart3 size={20} /> Portfolio Performance (30 Days)
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="perfGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3fb950" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3fb950" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} />
              <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 10 }} domain={['auto', 'auto']} />
              <Tooltip {...chartTooltipStyle} formatter={(v) => `₹${Number(v).toLocaleString('en-IN', { minimumFractionDigits: 0 })}`} />
              <Area type="monotone" dataKey="value" stroke="#3fb950" strokeWidth={2} fill="url(#perfGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          <div className="section-title" style={{ marginBottom: 16 }}>
            <PieIcon size={20} /> Sector Allocation
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={sectorAllocation} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {sectorAllocation.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip {...chartTooltipStyle} formatter={(v) => `${v}%`} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {sectorAllocation.map((s) => (
              <div key={s.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.786rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color }} />
                  <span style={{ color: 'var(--text-secondary)' }}>{s.name}</span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="card animate-fadeInUp" style={{ animationDelay: '0.2s', padding: 0 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-muted)' }}>
          <div className="section-title" style={{ marginBottom: 0 }}>
            <Briefcase size={20} /> Your Holdings
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" id="portfolio-holdings">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Company</th>
                <th style={{ textAlign: 'right' }}>Qty</th>
                <th style={{ textAlign: 'right' }}>Buy Price</th>
                <th style={{ textAlign: 'right' }}>CMP</th>
                <th style={{ textAlign: 'right' }}>Invested</th>
                <th style={{ textAlign: 'right' }}>Current</th>
                <th style={{ textAlign: 'right' }}>P&L</th>
                <th style={{ textAlign: 'right' }}>Returns %</th>
                <th style={{ textAlign: 'right' }}>Allocation</th>
                <th>Sector</th>
              </tr>
            </thead>
            <tbody>
              {enrichedHoldings.map((h) => (
                <tr key={h.symbol}>
                  <td><span style={{ fontWeight: 700, color: 'var(--accent-crimson)' }}>{h.symbol}</span></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.786rem' }}>{h.name}</td>
                  <td className="num">{h.qty}</td>
                  <td className="num">₹{h.buyPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className="num">₹{h.currentPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className="num">₹{h.invested.toLocaleString('en-IN', { minimumFractionDigits: 0 })}</td>
                  <td className="num">₹{h.current.toLocaleString('en-IN', { minimumFractionDigits: 0 })}</td>
                  <td className={`num ${getChangeClass(h.pnl)}`}>
                    {h.pnl > 0 ? '+' : ''}₹{h.pnl.toLocaleString('en-IN', { minimumFractionDigits: 0 })}
                  </td>
                  <td className={`num ${getChangeClass(h.pnlPercent)}`}>
                    {formatPercent(h.pnlPercent)}
                  </td>
                  <td className="num">{h.allocation.toFixed(1)}%</td>
                  <td>
                    <span className="badge badge-neutral">{h.sector}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, Star, ArrowUpDown, ChevronDown, Plus } from 'lucide-react';
import { screenerStocks, presetScreens } from '../../data/mockStocks';
import { formatPercent, getChangeClass } from '../../utils/formatters';

export default function Screener() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('mcap');
  const [sortDir, setSortDir] = useState('desc');
  const [activeFilter, setActiveFilter] = useState(null);

  const filters = [
    { id: 'market-cap', label: 'Market Cap', icon: '🏛️' },
    { id: 'pe', label: 'P/E Ratio', icon: '📊' },
    { id: 'roe', label: 'ROE > 15%', icon: '💰' },
    { id: 'low-debt', label: 'Low Debt', icon: '🛡️' },
    { id: 'high-div', label: 'High Dividend', icon: '💎' },
    { id: 'it-sector', label: 'IT Sector', icon: '💻' },
    { id: 'banking', label: 'Banking', icon: '🏦' },
  ];

  const filteredStocks = screenerStocks.filter((s) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q);
    }
    if (activeFilter === 'roe') return s.roe > 15;
    if (activeFilter === 'low-debt') return s.debtEquity < 0.5;
    if (activeFilter === 'high-div') return s.divYield > 2;
    if (activeFilter === 'it-sector') return s.sector === 'IT';
    if (activeFilter === 'banking') return s.sector === 'Banking';
    return true;
  });

  const sortedStocks = [...filteredStocks].sort((a, b) => {
    const mult = sortDir === 'asc' ? 1 : -1;
    if (sortField === 'price') return (a.price - b.price) * mult;
    if (sortField === 'change') return (a.change - b.change) * mult;
    if (sortField === 'pe') return (a.pe - b.pe) * mult;
    if (sortField === 'roe') return (a.roe - b.roe) * mult;
    if (sortField === 'roce') return (a.roce - b.roce) * mult;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
          Stock Screener
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.857rem' }}>
          Filter and discover investment opportunities across 5000+ listed companies
        </p>
      </div>

      {/* Search Bar */}
      <div className="card-flat animate-fadeInUp" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px' }}>
        <Search size={18} style={{ color: 'var(--text-tertiary)' }} />
        <input
          type="text"
          placeholder='Try: "Companies with PE < 15 and ROE > 20%" or search by name...'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1, background: 'none', border: 'none', fontSize: '0.929rem' }}
          id="screener-search"
        />
        <button className="btn btn-primary btn-sm">
          <SlidersHorizontal size={14} /> Advanced
        </button>
      </div>

      {/* Filter Chips */}
      <div className="screener-filters animate-fadeInUp" style={{ animationDelay: '0.05s' }}>
        <button
          className={`filter-chip ${activeFilter === null ? 'active' : ''}`}
          onClick={() => setActiveFilter(null)}
        >
          All Stocks
        </button>
        {filters.map((f) => (
          <button
            key={f.id}
            className={`filter-chip ${activeFilter === f.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(activeFilter === f.id ? null : f.id)}
          >
            <span>{f.icon}</span> {f.label}
          </button>
        ))}
      </div>

      {/* Preset Screens */}
      <div className="preset-screens animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        {presetScreens.map((screen) => (
          <div key={screen.name} className="preset-screen-card" id={`screen-${screen.name.toLowerCase().replace(/\s/g, '-')}`}>
            <div className="preset-icon">{screen.icon}</div>
            <div className="preset-name">{screen.name}</div>
            <div className="preset-desc">{screen.desc}</div>
            <div style={{ fontSize: '0.643rem', color: 'var(--accent-crimson)', fontWeight: 600, marginTop: 6 }}>
              {screen.count} stocks →
            </div>
          </div>
        ))}
      </div>

      {/* Results Table */}
      <div className="card animate-fadeInUp" style={{ animationDelay: '0.15s', padding: 0 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 700 }}>
            {sortedStocks.length} Results
            {activeFilter && <span className="badge badge-accent" style={{ marginLeft: 8 }}>Filtered</span>}
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: '0.786rem', color: 'var(--text-secondary)' }}>
            <ArrowUpDown size={14} />
            Sort: {sortField.toUpperCase()} {sortDir === 'asc' ? '↑' : '↓'}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table" id="screener-results">
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Symbol</th>
                <th>Company</th>
                <th style={{ textAlign: 'right', cursor: 'pointer' }} onClick={() => handleSort('price')}>
                  Price {sortField === 'price' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th style={{ textAlign: 'right', cursor: 'pointer' }} onClick={() => handleSort('change')}>
                  Chg% {sortField === 'change' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th style={{ textAlign: 'right' }}>MCap</th>
                <th style={{ textAlign: 'right', cursor: 'pointer' }} onClick={() => handleSort('pe')}>
                  P/E {sortField === 'pe' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th style={{ textAlign: 'right' }}>P/B</th>
                <th style={{ textAlign: 'right', cursor: 'pointer' }} onClick={() => handleSort('roe')}>
                  ROE% {sortField === 'roe' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th style={{ textAlign: 'right', cursor: 'pointer' }} onClick={() => handleSort('roce')}>
                  ROCE% {sortField === 'roce' && (sortDir === 'asc' ? '↑' : '↓')}
                </th>
                <th style={{ textAlign: 'right' }}>D/E</th>
                <th style={{ textAlign: 'right' }}>Div%</th>
                <th>Sector</th>
              </tr>
            </thead>
            <tbody>
              {sortedStocks.map((s) => (
                <tr key={s.symbol}>
                  <td>
                    <button className="btn-icon" style={{ width: 24, height: 24 }}>
                      <Star size={14} style={{ color: 'var(--text-tertiary)' }} />
                    </button>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700, color: 'var(--accent-crimson)', cursor: 'pointer' }}>
                      {s.symbol}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.786rem', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.name}
                  </td>
                  <td className="num">₹{s.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td className={`num ${getChangeClass(s.change)}`}>{formatPercent(s.change)}</td>
                  <td className="num">{s.mcap}</td>
                  <td className="num">{s.pe.toFixed(1)}</td>
                  <td className="num">{s.pb.toFixed(1)}</td>
                  <td className="num" style={{ color: s.roe > 20 ? 'var(--color-gain)' : 'var(--text-primary)' }}>
                    {s.roe.toFixed(1)}%
                  </td>
                  <td className="num" style={{ color: s.roce > 20 ? 'var(--color-gain)' : 'var(--text-primary)' }}>
                    {s.roce.toFixed(1)}%
                  </td>
                  <td className="num" style={{ color: s.debtEquity > 1 ? 'var(--color-loss)' : 'var(--color-gain)' }}>
                    {s.debtEquity.toFixed(2)}
                  </td>
                  <td className="num">{s.divYield.toFixed(1)}%</td>
                  <td><span className="badge badge-neutral">{s.sector}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

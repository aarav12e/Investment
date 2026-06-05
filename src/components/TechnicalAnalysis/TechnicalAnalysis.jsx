import React, { useState, useEffect, useRef } from 'react';
import { LineChart as LineChartIcon, BarChart2, Clock, Maximize2, Settings2 } from 'lucide-react';

export default function TechnicalAnalysis() {
  const containerRef = useRef(null);
  const [symbol, setSymbol] = useState('NASDAQ:AAPL');
  const [interval, setInterval] = useState('D');
  const [loaded, setLoaded] = useState(false);

  const symbols = [
    'NASDAQ:AAPL', 'NASDAQ:MSFT', 'NASDAQ:NVDA', 'NASDAQ:TSLA', 'NASDAQ:GOOG',
    'NASDAQ:AMZN', 'NASDAQ:META', 'NYSE:JPM', 'NSE:TCS', 'NSE:RELIANCE',
    'XETR:SAP', 'EURONEXT:ASML', 'TSE:7203', 'HKEX:9988',
  ];
  const intervals = [
    { label: '1m', value: '1' }, { label: '5m', value: '5' },
    { label: '15m', value: '15' }, { label: '1H', value: '60' },
    { label: '4H', value: '240' }, { label: '1D', value: 'D' },
    { label: '1W', value: 'W' }, { label: '1M', value: 'M' },
  ];

  useEffect(() => {
    setLoaded(false);
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (containerRef.current && window.TradingView) {
        new window.TradingView.widget({
          container_id: 'tv-chart-container',
          autosize: true,
          symbol: symbol,
          interval: interval,
          timezone: 'Asia/Kolkata',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#1a1a1a',
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          save_image: true,
          studies: ['RSI@tv-basicstudies', 'MACD@tv-basicstudies'],
          backgroundColor: '#1a1a1a',
          gridColor: 'rgba(60, 60, 60, 0.3)',
        });
        setLoaded(true);
      }
    };
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [symbol, interval]);

  return (
    <div className="ta-container">
      <div style={{ marginBottom: 8 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
          Technical Analysis
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.857rem' }}>
          Advanced charting powered by TradingView • Real-time data
        </p>
      </div>

      <div className="ta-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <LineChartIcon size={16} style={{ color: 'var(--accent-crimson)' }} />
          <select
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            style={{
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-md)',
              padding: '8px 12px',
              fontSize: '0.857rem',
              fontWeight: 600,
              color: 'var(--accent-crimson)',
              minWidth: 160,
            }}
            id="symbol-select"
          >
            {symbols.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 3, padding: '2px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-muted)' }}>
          {intervals.map((i) => (
            <button
              key={i.value}
              className={`btn btn-sm ${interval === i.value ? '' : 'btn-ghost'}`}
              style={{
                padding: '6px 10px',
                fontSize: '0.714rem',
                fontWeight: 600,
                ...(interval === i.value ? {
                  background: 'var(--accent-crimson-dim)',
                  color: 'var(--accent-crimson)',
                  border: 'none',
                } : {}),
              }}
              onClick={() => setInterval(i.value)}
            >
              {i.label}
            </button>
          ))}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
          {['RSI', 'MACD', 'Bollinger', 'SMA 50', 'EMA 20', 'Volume'].map((ind) => (
            <button key={ind} className="filter-chip" style={{ padding: '5px 10px', fontSize: '0.714rem' }}>
              {ind}
            </button>
          ))}
        </div>
      </div>

      <div className="ta-chart-wrapper" id="tv-chart-container" ref={containerRef}>
        {!loaded && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            minHeight: 400,
            color: 'var(--text-tertiary)',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div className="animate-pulse" style={{ fontSize: '2rem', marginBottom: 12 }}>📈</div>
              <div>Loading TradingView Chart...</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

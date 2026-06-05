import React from 'react';
import { tickerData } from '../../data/mockStocks';

export default function TickerStrip() {
  const items = [...tickerData, ...tickerData];

  return (
    <div className="ticker-strip" id="ticker-strip">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span className="ticker-item" key={i}>
            <span className="ticker-symbol">{item.symbol}</span>
            <span className="ticker-price">{item.price}</span>
            <span 
              className="ticker-change" 
              style={{ color: item.up ? 'var(--color-gain)' : 'var(--color-loss)' }}
            >
              {item.change}
            </span>
            <span className="ticker-divider" />
          </span>
        ))}
      </div>
    </div>
  );
}

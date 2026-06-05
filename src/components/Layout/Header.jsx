import React from 'react';
import { Search, Bell, Moon, Command } from 'lucide-react';

export default function Header() {
  return (
    <header className="header" id="header">
      <div className="header-search" id="global-search">
        <Search size={16} />
        <input 
          type="text" 
          placeholder="Search stocks, indices, news..." 
          id="search-input"
        />
        <span className="search-shortcut">⌘K</span>
      </div>

      <div className="header-actions">
        <button className="btn-icon" id="btn-theme" title="Toggle theme">
          <Moon size={18} />
        </button>
        <button className="btn-icon" id="btn-notifications" title="Notifications" style={{ position: 'relative' }}>
          <Bell size={18} />
          <span style={{
            position: 'absolute',
            top: 4,
            right: 4,
            width: 8,
            height: 8,
            background: 'var(--color-loss)',
            borderRadius: '50%',
            border: '2px solid var(--bg-secondary)',
          }} />
        </button>
        <div className="header-profile" id="user-profile">
          <div className="header-avatar">P</div>
          <div>
            <div style={{ fontSize: '0.786rem', fontWeight: 600 }}>Priya</div>
            <div style={{ fontSize: '0.643rem', color: 'var(--text-tertiary)' }}>Pro Plan</div>
          </div>
        </div>
      </div>
    </header>
  );
}

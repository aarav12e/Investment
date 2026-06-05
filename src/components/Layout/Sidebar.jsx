import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Bot, Search, Building2, LineChart, 
  Briefcase, Newspaper, Settings, HelpCircle, TrendingUp
} from 'lucide-react';

const navItems = [
  { section: 'Overview' },
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/ai-research', icon: Bot, label: 'AI Research' },
  { section: 'Research' },
  { path: '/screener', icon: Search, label: 'Stock Screener' },
  { path: '/company/TCS', icon: Building2, label: 'Company Analysis' },
  { path: '/technical', icon: LineChart, label: 'Technical Analysis' },
  { section: 'Tracking' },
  { path: '/portfolio', icon: Briefcase, label: 'Portfolio' },
  { path: '/news', icon: Newspaper, label: 'News & Circulars' },
];

export default function Sidebar() {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <TrendingUp size={20} />
        </div>
        <span className="sidebar-brand-text">InvestIQ</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item, i) => {
          if (item.section) {
            return (
              <div key={i} className="sidebar-section-label">
                {item.section}
              </div>
            );
          }
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
              id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-link" style={{ marginBottom: 4 }}>
          <Settings size={18} />
          <span>Settings</span>
        </div>
        <div className="sidebar-link">
          <HelpCircle size={18} />
          <span>Help & Support</span>
        </div>
        <div style={{ 
          marginTop: 14, 
          padding: '10px 12px', 
          background: 'linear-gradient(135deg, rgba(220,20,60,0.08), rgba(139,0,0,0.08))',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(220,20,60,0.15)'
        }}>
          <div style={{ fontSize: '0.714rem', color: 'var(--text-tertiary)', fontWeight: 600, marginBottom: 4 }}>
            POWERED BY AI
          </div>
          <div style={{ fontSize: '0.786rem', color: 'var(--text-secondary)' }}>
            Claude + Bloomberg Intelligence
          </div>
        </div>
      </div>
    </aside>
  );
}

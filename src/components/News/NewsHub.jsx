import React, { useState } from 'react';
import { Newspaper, Calendar, Bell, Megaphone, Globe, TrendingUp, Shield, FileText } from 'lucide-react';
import { newsData, earningsCalendar, corporateAnnouncements } from '../../data/mockNews';

export default function NewsHub() {
  const [activeTab, setActiveTab] = useState('news');
  const [newsFilter, setNewsFilter] = useState('all');

  const filteredNews = newsFilter === 'all'
    ? newsData
    : newsData.filter((n) => n.category.toLowerCase() === newsFilter);

  const tabs = [
    { id: 'news', label: 'Live News', icon: Newspaper },
    { id: 'earnings', label: 'Earnings Calendar', icon: Calendar },
    { id: 'announcements', label: 'Corporate Actions', icon: Megaphone },
    { id: 'regulatory', label: 'Regulatory', icon: Shield },
  ];

  const newsCategories = ['all', 'markets', 'economy', 'earnings', 'ipo', 'regulatory', 'global', 'corporate', 'analysis'];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>
          News & Regulatory Hub
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.857rem' }}>
          Stay ahead with real-time financial news, corporate announcements, and regulatory updates
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: 20 }}>
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.id}
              className={`tab ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => setActiveTab(t.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 8 }}
            >
              <Icon size={15} /> {t.label}
            </div>
          );
        })}
      </div>

      {/* News Tab */}
      {activeTab === 'news' && (
        <div className="animate-fadeIn">
          <div className="screener-filters" style={{ marginBottom: 16 }}>
            {newsCategories.map((cat) => (
              <button
                key={cat}
                className={`filter-chip ${newsFilter === cat ? 'active' : ''}`}
                onClick={() => setNewsFilter(cat)}
                style={{ textTransform: 'capitalize' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="card" style={{ padding: 0 }}>
            {filteredNews.map((article) => (
              <div key={article.id} className="news-card" id={`news-${article.id}`}>
                <div>
                  <span
                    className="news-badge"
                    style={{
                      background: `${article.categoryColor}20`,
                      color: article.categoryColor,
                      border: `1px solid ${article.categoryColor}30`,
                    }}
                  >
                    {article.category}
                  </span>
                </div>
                <div style={{ flex: 1 }}>
                  <div className="news-title">{article.title}</div>
                  <div className="news-excerpt">{article.excerpt}</div>
                  <div className="news-time">
                    <span style={{ marginRight: 12 }}>{article.time}</span>
                    <span style={{ color: 'var(--accent-crimson)' }}>• {article.source}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Earnings Calendar */}
      {activeTab === 'earnings' && (
        <div className="animate-fadeIn">
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-muted)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="section-title" style={{ marginBottom: 0 }}>
                <Calendar size={20} /> Upcoming Earnings
              </div>
              <span className="badge badge-accent">Q4 FY25 Season</span>
            </div>
            {earningsCalendar.map((e, i) => (
              <div key={i} className="earnings-row">
                <div className="earnings-date">{e.date}</div>
                <div className="earnings-company">
                  {e.company}
                  <span style={{ color: 'var(--accent-crimson)', fontSize: '0.714rem', marginLeft: 8 }}>
                    {e.symbol}
                  </span>
                </div>
                <span className="badge badge-neutral" style={{ marginRight: 8 }}>{e.quarter}</span>
                <div className="earnings-estimate">
                  Est: {e.estimate}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Corporate Announcements */}
      {activeTab === 'announcements' && (
        <div className="animate-fadeIn">
          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-muted)' }}>
              <div className="section-title" style={{ marginBottom: 0 }}>
                <Megaphone size={20} /> Corporate Announcements
              </div>
            </div>
            {corporateAnnouncements.map((a, i) => (
              <div key={i} className="news-card" style={{ padding: '14px 20px' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700 }}>{a.company}</span>
                    <span className="badge badge-accent">{a.type}</span>
                  </div>
                  <div style={{ fontSize: '0.857rem', color: 'var(--text-secondary)' }}>{a.detail}</div>
                </div>
                <div style={{ fontSize: '0.786rem', color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{a.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Regulatory */}
      {activeTab === 'regulatory' && (
        <div className="animate-fadeIn">
          <div className="grid-2" style={{ marginBottom: 16 }}>
            {[
              {
                source: 'SEBI',
                title: 'Framework for T+0 Settlement',
                detail: 'Consultation paper on instant settlement for top 500 stocks. Response deadline: May 10, 2025',
                date: 'Apr 8, 2025',
                icon: '🏛️',
                color: '#dc143c',
              },
              {
                source: 'RBI',
                title: 'Digital Lending Guidelines Update',
                detail: 'New guidelines for fintech companies on first loss default guarantee arrangements',
                date: 'Apr 5, 2025',
                icon: '🏦',
                color: '#3fb950',
              },
              {
                source: 'SEBI',
                title: 'New disclosure norms for AIFs',
                detail: 'Enhanced transparency requirements for Alternative Investment Funds effective from July 1',
                date: 'Apr 3, 2025',
                icon: '📋',
                color: '#dc143c',
              },
              {
                source: 'RBI',
                title: 'Updated KYC Guidelines',
                detail: 'Video-based customer identification process now mandatory for all financial institutions',
                date: 'Mar 28, 2025',
                icon: '🔐',
                color: '#f59e0b',
              },
            ].map((r, i) => (
              <div key={i} className="card" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{
                    width: 40, height: 40,
                    borderRadius: 'var(--radius-md)',
                    background: `${r.color}15`,
                    border: `1px solid ${r.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem',
                  }}>
                    {r.icon}
                  </div>
                  <div>
                    <span className="badge" style={{
                      background: `${r.color}20`,
                      color: r.color,
                      border: `1px solid ${r.color}30`,
                      marginBottom: 2,
                    }}>
                      {r.source}
                    </span>
                    <div style={{ fontSize: '0.714rem', color: 'var(--text-tertiary)' }}>{r.date}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.929rem', marginBottom: 6 }}>{r.title}</div>
                <div style={{ fontSize: '0.786rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

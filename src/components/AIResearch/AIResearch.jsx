import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, RotateCcw, Copy, Download } from 'lucide-react';
import { aiSuggestedPrompts, aiConversations } from '../../data/mockFinancials';

function TypingIndicator() {
  return (
    <div className="ai-message">
      <div className="ai-message-avatar ai"><Bot size={16} /></div>
      <div className="ai-message-content">
        <div className="ai-typing">
          <span /><span /><span />
        </div>
      </div>
    </div>
  );
}

function ChatMessage({ message }) {
  const isUser = message.role === 'user';
  return (
    <div className={`ai-message ${isUser ? 'user' : ''}`}>
      <div className={`ai-message-avatar ${isUser ? 'user' : 'ai'}`}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      <div>
        <div className="ai-message-content">
          {message.content.split('\n').map((line, i) => {
            if (line.startsWith('### ')) return <h3 key={i}>{line.replace('### ', '')}</h3>;
            if (line.startsWith('| ') && line.includes('|')) {
              const cells = line.split('|').filter(c => c.trim());
              if (cells.every(c => c.trim().match(/^[-:]+$/))) return null;
              const isHeader = i > 0 && message.content.split('\n')[i + 1]?.includes('---');
              return (
                <div key={i} style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${cells.length}, 1fr)`,
                  gap: 1,
                  fontSize: '0.786rem',
                  padding: '4px 0',
                  borderBottom: '1px solid var(--border-muted)',
                  fontWeight: isHeader ? 700 : 400,
                  color: isHeader ? 'var(--text-secondary)' : 'var(--text-primary)',
                }}>
                  {cells.map((c, j) => <span key={j}>{c.trim()}</span>)}
                </div>
              );
            }
            if (line.startsWith('- **')) {
              const parts = line.replace('- **', '').split('**');
              return (
                <div key={i} style={{ padding: '2px 0', paddingLeft: 16 }}>
                  <strong>{parts[0]}</strong>{parts.slice(1).join('')}
                </div>
              );
            }
            if (line.startsWith('**') && line.endsWith('**')) {
              return <strong key={i} style={{ display: 'block', marginTop: 8 }}>{line.replace(/\*\*/g, '')}</strong>;
            }
            if (line.trim() === '') return <br key={i} />;
            return <p key={i} style={{ margin: '4px 0' }}>{line.replace(/\*\*(.*?)\*\*/g, '【$1】').split('【').map((part, j) => {
              if (part.includes('】')) {
                const [bold, rest] = part.split('】');
                return <React.Fragment key={j}><strong>{bold}</strong>{rest}</React.Fragment>;
              }
              return part;
            })}</p>;
          })}
        </div>
        {message.sources && (
          <div className="ai-sources">
            <div className="source-label">Sources</div>
            <div className="source-list">
              {message.sources.map((src, i) => (
                <span key={i} className="source-chip">{src}</span>
              ))}
            </div>
          </div>
        )}
        {!isUser && (
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.714rem' }}>
              <Copy size={12} /> Copy
            </button>
            <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.714rem' }}>
              <Download size={12} /> Export
            </button>
            <button className="btn btn-ghost btn-sm" style={{ fontSize: '0.714rem' }}>
              <RotateCcw size={12} /> Regenerate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AIResearch() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEnd = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const query = text || input.trim();
    if (!query) return;

    const userMsg = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    setTimeout(() => {
      setIsTyping(false);
      const response = aiConversations.find(c => c.role === 'assistant') || {
        role: 'assistant',
        content: `### Analysis for: "${query}"\n\nI've analyzed your query across multiple data sources. Here's a comprehensive summary:\n\n**Key Findings:**\n- Market conditions are currently favorable for this analysis\n- Historical data shows positive trends over the last 12 months\n- Risk-adjusted returns look promising\n\n**Recommendation:** Based on the fundamental and technical analysis, this presents a moderate-to-high conviction opportunity. Monitor quarterly earnings for any deviation from estimates.\n\n**Risk Factors:**\n- Macro headwinds from global rate cycles\n- Sector-specific regulatory changes\n- Valuation premiums in the current market`,
        sources: ['Annual Report', 'NSE Data', 'Industry Research', 'Bloomberg Analysis']
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaInput = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  return (
    <div className="ai-chat-container">
      <div className="ai-chat-messages">
        {messages.length === 0 ? (
          <div className="ai-welcome animate-fadeIn">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>
              <Sparkles size={48} style={{ color: 'var(--accent-crimson)' }} />
            </div>
            <h1>AI Research Assistant</h1>
            <p>
              Ask anything about stocks, markets, or financials. Get instant AI-powered analysis with cited sources.
            </p>
            <div className="ai-prompt-grid">
              {aiSuggestedPrompts.map((prompt, i) => (
                <div
                  key={i}
                  className="ai-prompt-card"
                  onClick={() => handleSend(prompt.title)}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="prompt-icon" style={{
                    background: i % 3 === 0 ? 'var(--accent-crimson-dim)' :
                               i % 3 === 1 ? 'var(--accent-crimson-dim)' : 'var(--accent-crimson-dim)'
                  }}>
                    {prompt.icon}
                  </div>
                  <div className="prompt-title">{prompt.title}</div>
                  <div className="prompt-desc">{prompt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => <ChatMessage key={i} message={msg} />)
        )}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEnd} />
      </div>

      <div className="ai-input-area">
        <div className="ai-input-wrapper">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleTextareaInput}
            onKeyDown={handleKeyDown}
            placeholder="Ask about any stock, market trend, or financial concept..."
            rows={1}
            id="ai-input"
          />
          <button
            className="ai-send-btn"
            onClick={() => handleSend()}
            disabled={!input.trim()}
            id="ai-send-btn"
          >
            <Send size={18} />
          </button>
        </div>
        <div style={{ 
          textAlign: 'center', 
          fontSize: '0.643rem', 
          color: 'var(--text-tertiary)', 
          marginTop: 8 
        }}>
          Powered by AI • Responses are for informational purposes only, not financial advice
        </div>
      </div>
    </div>
  );
}

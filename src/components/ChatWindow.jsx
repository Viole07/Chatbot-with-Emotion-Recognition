import React, { useRef, useEffect } from 'react';
import { Send, Sparkles, Terminal, ShieldAlert } from 'lucide-react';

const SCENARIOS = [
  { label: '🌟 Joyful Praise', text: 'Thank you! The interface looks absolutely gorgeous and works perfectly!', color: 'var(--color-joy)' },
  { label: '⚡ Frustrated Bug', text: 'I am trying to log in but it keeps throwing a 500 server error, help!', color: 'var(--color-frustration)' },
  { label: '🔥 Angry Complaint', text: 'This is the third time my account got locked. Fix this garbage now!', color: 'var(--color-anger)' },
  { label: '🔍 Curious Inquiry', text: 'How do I set up a custom subdomain for my profile page?', color: 'var(--color-curiosity)' },
  { label: '🌀 Confused Request', text: 'I followed the installation guide but I am completely lost on step 4, what is the config directory?', color: 'var(--color-confusion)' }
];

export default function ChatWindow({
  messages,
  inputText,
  setInputText,
  onSendMessage,
  isLoading,
  isApiConfigured,
  onSelectMessage,
  selectedMessageIndex
}) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSendMessage(inputText);
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.01)'
      }}>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} style={{ color: 'var(--color-primary)' }} />
            Jhamobi Conversation Agent
          </h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Classifying user emotional state & intent in real-time
          </p>
        </div>

        {/* API Status Badge */}
        {isApiConfigured ? (
          <div className="badge" style={{
            background: 'rgba(99, 102, 241, 0.1)',
            color: '#818cf8',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Terminal size={12} />
            GEMINI API ACTIVE
          </div>
        ) : (
          <div className="badge" style={{
            background: 'rgba(249, 115, 22, 0.1)',
            color: '#fb923c',
            border: '1px solid rgba(249, 115, 22, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <ShieldAlert size={12} />
            LOCAL SIMULATION
          </div>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div style={{
        flex: 1,
        padding: '20px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'rgba(0, 0, 0, 0.15)',
        minHeight: 0
      }}>
        {messages.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'var(--text-muted)',
            textAlign: 'center',
            padding: '40px 20px'
          }}>
            <Terminal size={40} style={{ color: 'var(--color-primary-glow)', marginBottom: '16px' }} />
            <h3 style={{ color: 'var(--text-main)', marginBottom: '6px', fontSize: '1rem' }}>No messages yet</h3>
            <p style={{ fontSize: '0.85rem', maxWidth: '320px', lineHeight: 1.5 }}>
              Type a message below or click one of the quick developer scenario buttons to test the classification API.
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isUser = msg.sender === 'user';
            
            // Choose colors based on emotion
            const emotionColors = {
              Joy: 'var(--color-joy)',
              Frustration: 'var(--color-frustration)',
              Anger: 'var(--color-anger)',
              Curiosity: 'var(--color-curiosity)',
              Confusion: 'var(--color-confusion)',
              Neutral: 'var(--color-neutral)'
            };
            const activeColor = emotionColors[msg.classification?.emotion] || 'var(--color-primary)';

            return (
              <div 
                key={index} 
                className="animate-fade-in"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isUser ? 'flex-end' : 'flex-start',
                  width: '100%'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '4px',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)'
                }}>
                  <span>{isUser ? 'User' : 'Assistant'}</span>
                  <span>•</span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
                </div>

                <div 
                  id={isUser ? `user-msg-${index}` : `bot-msg-${index}`}
                  onClick={() => isUser && onSelectMessage(index)}
                  className="glass-panel"
                  style={{
                    padding: '12px 16px',
                    borderRadius: isUser ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                    maxWidth: '85%',
                    wordBreak: 'break-word',
                    fontSize: '0.92rem',
                    lineHeight: '1.5',
                    cursor: isUser ? 'pointer' : 'default',
                    borderLeft: isUser ? `4px solid ${activeColor}` : '1px solid var(--border-light)',
                    background: isUser 
                      ? 'rgba(99, 102, 241, 0.05)'
                      : 'rgba(255, 255, 255, 0.03)',
                    boxShadow: isUser && selectedMessageIndex === index 
                      ? `0 0 12px ${activeColor}55` 
                      : 'none',
                    borderColor: isUser && selectedMessageIndex === index 
                      ? activeColor 
                      : 'var(--border-light)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {msg.text}

                  {/* Classification details nested inside the message for easy scanning */}
                  {isUser && msg.classification && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '8px',
                      paddingTop: '8px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                      fontSize: '0.7rem'
                    }}>
                      <span style={{ 
                        color: activeColor, 
                        fontWeight: 700, 
                        background: `${activeColor}15`, 
                        padding: '2px 6px', 
                        borderRadius: '4px',
                        letterSpacing: '0.05em'
                      }}>
                        {msg.classification.emotion.toUpperCase()}
                      </span>
                      <span style={{ color: 'var(--text-muted)' }}>|</span>
                      <span style={{ color: 'var(--text-muted)' }}>
                        Intent: <strong>{msg.classification.intent}</strong>
                      </span>
                    </div>
                  )}
                </div>

                {isUser && (
                  <button 
                    onClick={() => onSelectMessage(index)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-primary)',
                      fontSize: '0.7rem',
                      cursor: 'pointer',
                      marginTop: '4px',
                      textDecoration: 'underline',
                      opacity: selectedMessageIndex === index ? 1 : 0.6
                    }}
                  >
                    Inspect JSON in Dev Console
                  </button>
                )}
              </div>
            );
          })
        )}

        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <div className="spinner"></div>
            <span>API is analyzing text classification...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Scenarios Panel */}
      <div style={{
        padding: '12px 20px 4px 20px',
        borderTop: '1px solid var(--border-light)',
        background: 'rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>
          Quick Scenarios (Click to analyze):
        </div>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', whiteSpace: 'nowrap' }}>
          {SCENARIOS.map((sc, i) => (
            <button
              key={i}
              onClick={() => onSendMessage(sc.text)}
              disabled={isLoading}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-light)',
                borderRadius: '20px',
                padding: '6px 12px',
                color: 'var(--text-main)',
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = sc.color;
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-light)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
              }}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} style={{
        padding: '16px 20px',
        borderTop: '1px solid var(--border-light)',
        display: 'flex',
        gap: '10px',
        background: 'rgba(255, 255, 255, 0.01)'
      }}>
        <input
          id="chat-input-field"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type something to analyze its emotion and intent..."
          disabled={isLoading}
          className="glass-input"
          style={{ flex: 1, padding: '12px 16px' }}
        />
        <button 
          id="chat-send-button"
          type="submit" 
          disabled={isLoading || !inputText.trim()}
          className="glass-btn"
          style={{ 
            opacity: isLoading || !inputText.trim() ? 0.6 : 1,
            cursor: isLoading || !inputText.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          <Send size={16} />
          Send
        </button>
      </form>
    </div>
  );
}

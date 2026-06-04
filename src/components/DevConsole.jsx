import React, { useState } from 'react';
import { Terminal, Copy, Check, FileJson, Cpu } from 'lucide-react';

export default function DevConsole({ selectedMessage }) {
  const [copied, setCopied] = useState(false);

  if (!selectedMessage) {
    return (
      <div className="glass-panel" style={{
        padding: '24px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: 'var(--text-muted)'
      }}>
        <Terminal size={32} style={{ color: 'var(--color-primary-glow)', marginBottom: '16px' }} />
        <h3 style={{ color: 'var(--text-main)', marginBottom: '8px', fontSize: '1rem' }}>Developer API Console</h3>
        <p style={{ fontSize: '0.85rem', lineHeight: 1.5, maxWidth: '280px' }}>
          Select a user message in the chat history to inspect the classification JSON payload and metadata.
        </p>
      </div>
    );
  }

  const { text, classification, timestamp } = selectedMessage;

  const jsonString = classification 
    ? JSON.stringify(classification, null, 2)
    : '// No classification data available';

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Color mappings
  const emotionColors = {
    Joy: 'var(--color-joy)',
    Frustration: 'var(--color-frustration)',
    Anger: 'var(--color-anger)',
    Curiosity: 'var(--color-curiosity)',
    Confusion: 'var(--color-confusion)',
    Neutral: 'var(--color-neutral)'
  };
  const activeColor = emotionColors[classification?.emotion] || 'var(--color-primary)';

  // Calculate sentiment position for slider (-1 = Negative, 0 = Neutral, 1 = Positive)
  const getSentimentPosition = (sentiment) => {
    if (sentiment === 'Positive') return '80%';
    if (sentiment === 'Negative') return '20%';
    return '50%';
  };

  const getSentimentColor = (sentiment) => {
    if (sentiment === 'Positive') return 'var(--sentiment-positive)';
    if (sentiment === 'Negative') return 'var(--sentiment-negative)';
    return 'var(--sentiment-neutral)';
  };

  return (
    <div className="glass-panel animate-slide-in-right" style={{ 
      padding: '20px', 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      overflow: 'hidden',
      borderLeft: `2px solid ${activeColor}`
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '14px',
        borderBottom: '1px solid var(--border-light)',
        marginBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Terminal size={18} style={{ color: activeColor }} />
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>API Inspector</h3>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {new Date(timestamp).toLocaleTimeString()}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', minHeight: 0 }}>
        
        {/* Inspected Input */}
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            INPUT TEXT
          </span>
          <div className="glass-panel" style={{
            padding: '10px 12px',
            fontSize: '0.85rem',
            background: 'rgba(255, 255, 255, 0.02)',
            fontStyle: 'italic',
            borderLeft: `3px solid var(--text-muted)`
          }}>
            "{text}"
          </div>
        </div>

        {/* Visual Classification Gauges */}
        {classification && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Classification Gauges
            </span>

            {/* Emotion Gauge */}
            <div className="glass-panel" style={{ padding: '12px', background: 'rgba(0, 0, 0, 0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Detected Emotion:</span>
                <span style={{ fontWeight: 700, color: activeColor }}>{classification.emotion}</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: '90%', // Simulated confidence
                  background: activeColor,
                  boxShadow: `0 0 10px ${activeColor}`,
                  borderRadius: '3px'
                }}></div>
              </div>
            </div>

            {/* Sentiment Gauge */}
            <div className="glass-panel" style={{ padding: '12px', background: 'rgba(0, 0, 0, 0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Sentiment Bias:</span>
                <span style={{ fontWeight: 700, color: getSentimentColor(classification.sentiment) }}>
                  {classification.sentiment}
                </span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '3px', position: 'relative' }}>
                {/* Scale points */}
                <div style={{ position: 'absolute', left: '20%', top: '-2px', width: '2px', height: '10px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ position: 'absolute', left: '50%', top: '-2px', width: '2px', height: '10px', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ position: 'absolute', left: '80%', top: '-2px', width: '2px', height: '10px', background: 'rgba(255,255,255,0.1)' }}></div>
                {/* Pointer indicator */}
                <div style={{ 
                  position: 'absolute', 
                  left: getSentimentPosition(classification.sentiment), 
                  top: '-4px', 
                  width: '14px', 
                  height: '14px', 
                  borderRadius: '50%', 
                  background: getSentimentColor(classification.sentiment),
                  boxShadow: `0 0 8px ${getSentimentColor(classification.sentiment)}`,
                  transform: 'translateX(-50%)',
                  transition: 'all 0.3s ease'
                }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-dark)', marginTop: '8px' }}>
                <span>Negative</span>
                <span>Neutral</span>
                <span>Positive</span>
              </div>
            </div>

            {/* Intent Badge Detail */}
            <div className="glass-panel" style={{ padding: '12px', background: 'rgba(0, 0, 0, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Classified Intent:</span>
              <span className="badge" style={{ 
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-main)',
                border: '1px solid var(--border-light)',
                fontSize: '0.72rem'
              }}>
                <Cpu size={10} style={{ marginRight: '4px' }} />
                {classification.intent}
              </span>
            </div>
          </div>
        )}

        {/* JSON Editor/Viewer panel */}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '180px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px'
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <FileJson size={12} />
              JSON RESPONSE PAYLOAD
            </span>
            <button
              onClick={handleCopy}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-light)',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '0.7rem',
                color: 'var(--text-main)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)'}
            >
              {copied ? <Check size={12} style={{ color: 'var(--color-joy)' }} /> : <Copy size={12} />}
              {copied ? 'Copied!' : 'Copy JSON'}
            </button>
          </div>

          <pre style={{
            flex: 1,
            background: 'rgba(5, 7, 12, 0.95)',
            border: '1px solid var(--border-light)',
            borderRadius: '8px',
            padding: '12px',
            color: '#a78bfa',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all',
            lineHeight: '1.4'
          }}>
            <code>{jsonString}</code>
          </pre>
        </div>

      </div>
    </div>
  );
}

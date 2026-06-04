import React from 'react';
import { BarChart3, PieChart, TrendingUp, HelpCircle } from 'lucide-react';

export default function Analytics({ messages }) {
  // Filter messages to user messages only (since those are the ones classified)
  const userMessages = messages.filter(m => m.sender === 'user' && m.classification);
  const totalCount = userMessages.length;

  // 1. Calculate Emotion Distribution
  const emotions = {
    Joy: 0,
    Frustration: 0,
    Anger: 0,
    Curiosity: 0,
    Confusion: 0,
    Neutral: 0
  };

  // 2. Calculate Sentiment Distribution
  const sentiments = {
    Positive: 0,
    Negative: 0,
    Neutral: 0
  };

  // 3. Calculate Intent Distribution
  const intents = {};

  userMessages.forEach(msg => {
    const { emotion, sentiment, intent } = msg.classification;
    
    if (emotions.hasOwnProperty(emotion)) {
      emotions[emotion]++;
    } else {
      emotions.Neutral = (emotions.Neutral || 0) + 1;
    }

    if (sentiments.hasOwnProperty(sentiment)) {
      sentiments[sentiment]++;
    }

    if (intent) {
      intents[intent] = (intents[intent] || 0) + 1;
    }
  });

  // Helper to calculate percentage
  const getPct = (val) => {
    if (totalCount === 0) return 0;
    return Math.round((val / totalCount) * 100);
  };

  // Color mappings
  const emotionConfig = {
    Joy: { color: 'var(--color-joy)', bg: 'var(--color-joy-bg)', label: 'Joy' },
    Frustration: { color: 'var(--color-frustration)', bg: 'var(--color-frustration-bg)', label: 'Frustration' },
    Anger: { color: 'var(--color-anger)', bg: 'var(--color-anger-bg)', label: 'Anger' },
    Curiosity: { color: 'var(--color-curiosity)', bg: 'var(--color-curiosity-bg)', label: 'Curiosity' },
    Confusion: { color: 'var(--color-confusion)', bg: 'var(--color-confusion-bg)', label: 'Confusion' },
    Neutral: { color: 'var(--color-neutral)', bg: 'var(--color-neutral-bg)', label: 'Neutral' }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', height: '100%', overflowY: 'auto' }}>
      
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '0.01rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BarChart3 size={20} style={{ color: 'var(--color-primary)' }} />
          Conversation Analytics
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
          Aggregated semantic metrics extracted from the current session
        </p>
      </div>

      {totalCount === 0 ? (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 20px',
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          <PieChart size={48} style={{ color: 'var(--color-primary-glow)', marginBottom: '16px' }} />
          <h3 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>No Analytics Data</h3>
          <p style={{ fontSize: '0.85rem', maxWidth: '300px', lineHeight: 1.5 }}>
            Send messages to the chatbot first to generate emotion and sentiment analysis profiles.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          
          {/* Summary Widget */}
          <div className="glass-panel" style={{ padding: '20px', background: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Total Analyzed Phrases
              </span>
              <h4 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '8px 0 0 0', color: 'white', textShadow: '0 0 10px var(--color-primary-glow)' }}>
                {totalCount}
              </h4>
            </div>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid var(--color-primary-glow)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.2)'
            }}>
              <TrendingUp size={24} style={{ color: 'var(--color-primary)' }} />
            </div>
          </div>

          {/* Sentiment Ratios */}
          <div className="glass-panel" style={{ padding: '20px', background: 'rgba(0,0,0,0.15)' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '12px' }}>
              Sentiment Distribution
            </span>
            
            <div style={{ display: 'flex', height: '24px', borderRadius: '12px', overflow: 'hidden', margin: '12px 0' }}>
              {sentiments.Positive > 0 && (
                <div style={{ 
                  width: `${getPct(sentiments.Positive)}%`, 
                  background: 'var(--sentiment-positive)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'black'
                }}>
                  {getPct(sentiments.Positive)}%
                </div>
              )}
              {sentiments.Neutral > 0 && (
                <div style={{ 
                  width: `${getPct(sentiments.Neutral)}%`, 
                  background: 'var(--sentiment-neutral)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'white'
                }}>
                  {getPct(sentiments.Neutral)}%
                </div>
              )}
              {sentiments.Negative > 0 && (
                <div style={{ 
                  width: `${getPct(sentiments.Negative)}%`, 
                  background: 'var(--sentiment-negative)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  color: 'white'
                }}>
                  {getPct(sentiments.Negative)}%
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--sentiment-positive)' }}></span>
                Positive ({sentiments.Positive})
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--sentiment-neutral)' }}></span>
                Neutral ({sentiments.Neutral})
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--sentiment-negative)' }}></span>
                Negative ({sentiments.Negative})
              </span>
            </div>
          </div>

          {/* Emotion Bars */}
          <div className="glass-panel" style={{ padding: '20px', background: 'rgba(0,0,0,0.15)', gridColumn: '1 / -1' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '16px' }}>
              Emotion Profiler
            </span>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {Object.keys(emotions).map(emo => {
                const count = emotions[emo];
                const pct = getPct(count);
                const config = emotionConfig[emo];

                return (
                  <div key={emo} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ width: '90px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
                      {config.label}
                    </span>
                    <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.03)', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div style={{ 
                        height: '100%', 
                        width: `${pct}%`, 
                        background: config.color,
                        boxShadow: `0 0 8px ${config.color}88`,
                        borderRadius: '4px',
                        transition: 'width 0.5s ease-out'
                      }}></div>
                    </div>
                    <span style={{ width: '45px', fontSize: '0.8rem', textAlign: 'right', fontWeight: 700, color: config.color }}>
                      {pct}%
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dark)', width: '30px', textAlign: 'right' }}>
                      ({count})
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Intent breakdown */}
          <div className="glass-panel" style={{ padding: '20px', background: 'rgba(0,0,0,0.15)', gridColumn: '1 / -1' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '12px' }}>
              Top User Intents
            </span>
            
            {Object.keys(intents).length === 0 ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dark)' }}>No intents parsed yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', paddingBottom: '6px', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  <span style={{ flex: 1 }}>Intent Classification</span>
                  <span style={{ width: '80px', textAlign: 'center' }}>Count</span>
                  <span style={{ width: '80px', textAlign: 'right' }}>Percentage</span>
                </div>
                {Object.entries(intents)
                  .sort((a, b) => b[1] - a[1])
                  .map(([intent, count]) => (
                    <div key={intent} style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px dashed rgba(255,255,255,0.05)', fontSize: '0.85rem' }}>
                      <span style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                        <HelpCircle size={12} style={{ color: 'var(--color-primary)' }} />
                        {intent}
                      </span>
                      <span style={{ width: '80px', textAlign: 'center', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        {count}
                      </span>
                      <span style={{ width: '80px', textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--color-secondary)', fontWeight: 700 }}>
                        {getPct(count)}%
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Sparkles, BarChart3, MessageSquareCode, Terminal, HelpCircle, Key, AlertCircle } from 'lucide-react';
import ChatWindow from './components/ChatWindow';
import DevConsole from './components/DevConsole';
import Analytics from './components/Analytics';
import { classifyTextLocal } from './utils/localClassifier';
import { classifyTextWithGemini } from './utils/geminiApi';

const DEFAULT_WELCOME = {
  sender: 'bot',
  text: "Welcome to the Jhamobi Emotion & Intent Classifier Agent! I analyze your statements to identify your underlying emotion, sentiment, and intent. Type a message below or use a quick scenario to inspect the API payloads.",
  timestamp: new Date().toISOString()
};

export default function App() {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'analytics'
  const [messages, setMessages] = useState([DEFAULT_WELCOME]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMsgIndex, setSelectedMsgIndex] = useState(null);
  const [apiError, setApiError] = useState(null);

  // Check if API Key is configured in environment
  const isApiConfigured = !!import.meta.env.VITE_GEMINI_API_KEY;

  // Handles sending messages
  const handleSendMessage = async (textToSend) => {
    if (!textToSend.trim()) return;

    setApiError(null);
    const userTimestamp = new Date().toISOString();
    
    // Create the temporary user message object
    const userMessageIndex = messages.length;
    const newUserMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: userTimestamp,
      classification: null // will be populated
    };

    // Update list immediately with user's message
    setMessages(prev => [...prev, newUserMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      let classification;

      if (isApiConfigured) {
        // Run online Gemini classification
        classification = await classifyTextWithGemini(textToSend);
      } else {
        // Run offline local mock classifier
        // Slight delay to simulate API latency
        await new Promise(resolve => setTimeout(resolve, 800));
        classification = classifyTextLocal(textToSend);
      }

      // Update user message with its classification
      setMessages(prev => {
        const copy = [...prev];
        copy[userMessageIndex] = {
          ...copy[userMessageIndex],
          classification: classification
        };
        
        // Append bot reply based on classification response
        copy.push({
          sender: 'bot',
          text: classification.response,
          timestamp: new Date().toISOString()
        });

        return copy;
      });

      // Highlight this message in Dev Console
      setSelectedMsgIndex(userMessageIndex);

    } catch (err) {
      console.error(err);
      setApiError(err.message || 'An error occurred during classification.');
      
      // Fallback locally on error so user session doesn't break
      const localClassification = classifyTextLocal(textToSend);
      setMessages(prev => {
        const copy = [...prev];
        copy[userMessageIndex] = {
          ...copy[userMessageIndex],
          classification: {
            ...localClassification,
            response: `[API Error, Simulated Response]: ${localClassification.response}`
          }
        };
        copy.push({
          sender: 'bot',
          text: `I encountered an API error: "${err.message}". (Local simulation active): ${localClassification.response}`,
          timestamp: new Date().toISOString()
        });
        return copy;
      });
      setSelectedMsgIndex(userMessageIndex);
    } finally {
      setIsLoading(false);
    }
  };

  const selectedMessage = selectedMsgIndex !== null ? messages[selectedMsgIndex] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      
      {/* Top Banner (If API key not configured) */}
      {!isApiConfigured && (
        <div style={{
          background: 'linear-gradient(90deg, rgba(217, 119, 6, 0.15) 0%, rgba(245, 158, 11, 0.05) 100%)',
          borderBottom: '1px solid rgba(217, 119, 6, 0.25)',
          padding: '8px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: '#f59e0b',
          zIndex: 100
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={14} />
            <span>
              <strong>Local Mode:</strong> VITE_GEMINI_API_KEY is not configured in your `.env` file. Using smart heuristics to simulate the classification API.
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
            Add VITE_GEMINI_API_KEY inside <code>.env</code> & restart dev server for live LLM extraction.
          </div>
        </div>
      )}

      {/* Main Header */}
      <header className="glass-panel" style={{
        margin: '12px 16px 8px 16px',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: '12px',
        background: 'rgba(10, 14, 23, 0.6)'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px var(--color-primary-glow)'
          }}>
            <MessageSquareCode size={18} style={{ color: 'white' }} />
          </div>
          <div>
            <h1 style={{
              fontSize: '1.2rem',
              fontWeight: 800,
              letterSpacing: '0.03em',
              background: 'linear-gradient(135deg, #a855f7, #6366f1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Jhamobi API
            </h1>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Emotion & Intent Classifier
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            id="tab-chat-btn"
            onClick={() => setActiveTab('chat')}
            className={`glass-panel-interactive ${activeTab === 'chat' ? 'glass-panel-active' : ''}`}
            style={{
              padding: '8px 16px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: activeTab === 'chat' ? '1px solid var(--color-primary)' : '1px solid var(--border-light)'
            }}
          >
            <Terminal size={14} />
            Chat & Console
          </button>
          
          <button
            id="tab-analytics-btn"
            onClick={() => setActiveTab('analytics')}
            className={`glass-panel-interactive ${activeTab === 'analytics' ? 'glass-panel-active' : ''}`}
            style={{
              padding: '8px 16px',
              fontSize: '0.82rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: activeTab === 'analytics' ? '1px solid var(--color-primary)' : '1px solid var(--border-light)'
            }}
          >
            <BarChart3 size={14} />
            Analytics Profile
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '0 16px 16px 16px', overflow: 'hidden', minHeight: 0 }}>
        {activeTab === 'chat' ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.7fr 1fr',
            gap: '16px',
            height: '100%',
            overflow: 'hidden'
          }} className="chat-layout-grid">
            {/* Left side: Chat Interface */}
            <div style={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <ChatWindow
                messages={messages}
                inputText={inputText}
                setInputText={setInputText}
                onSendMessage={handleSendMessage}
                isLoading={isLoading}
                isApiConfigured={isApiConfigured}
                onSelectMessage={setSelectedMsgIndex}
                selectedMessageIndex={selectedMsgIndex}
              />
            </div>
            
            {/* Right side: Developer JSON Console */}
            <div style={{ height: '100%', minHeight: 0, display: 'flex', flexDirection: 'column' }}>
              <DevConsole selectedMessage={selectedMessage} />
            </div>
          </div>
        ) : (
          /* Full screen: Analytics tab */
          <div style={{ height: '100%' }}>
            <Analytics messages={messages} />
          </div>
        )}
      </main>

      {/* Embedded CSS rules for responsive layouts */}
      <style>{`
        @media (max-width: 1024px) {
          .chat-layout-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: 1.2fr 1fr !important;
            overflow-y: auto !important;
          }
          .chat-layout-grid > div {
            height: 500px !important;
          }
        }
      `}</style>
    </div>
  );
}

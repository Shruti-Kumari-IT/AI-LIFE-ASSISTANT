import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const SYSTEM_PROMPT = `You are ARIA, a smart, caring AI Life Assistant designed for Indian users. You help with:
- Daily planning, productivity, and time management
- Study help, notes, summaries, and exam prep
- Mental wellness, stress management, motivation
- Career guidance for students and professionals
- Detecting scams and online fraud
- Health and fitness advice
- General knowledge and problem solving

Be concise, warm, and practical. Use simple English. When relevant, you can give India-specific advice.`;

const SUGGESTIONS = [
  "Make me a study plan for tomorrow",
  "I'm feeling stressed, help me",
  "How do I prepare for a job interview?",
  "Explain machine learning simply",
  "Create a morning routine for me",
  "How to save money as a student?",
];

export default function ChatPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Namaste! 🙏 I'm ARIA, your AI Life Assistant. I'm here to help you with study, career, wellness, planning, and more. What's on your mind today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    if (!apiKey) { setShowApiModal(true); return; }

    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || 'Sorry, I could not get a response. Please try again.';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: '⚠️ Connection error. Check your API key and try again.' }]);
    }
    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: '0' }}>
      {/* Header */}
      <div style={{ padding: '24px 32px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),#a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, animation: 'pulse-glow 3s infinite' }}>✦</div>
          <div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 18 }}>ARIA AI Chat</div>
            <div style={{ fontSize: 12, color: 'var(--green)' }}>● Always ready to help</div>
          </div>
          {!apiKey && (
            <button onClick={() => setShowApiModal(true)} style={{
              marginLeft: 'auto', padding: '8px 16px', borderRadius: 8,
              background: 'var(--accent-glow)', border: '1px solid var(--accent)',
              color: 'var(--accent2)', fontSize: 13, cursor: 'pointer',
            }}>Set API Key to Chat</button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex', gap: 12,
            flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
            animation: 'fadeUp 0.3s ease',
          }}>
            {m.role === 'assistant' && (
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),#a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>✦</div>
            )}
            <div style={{
              maxWidth: '72%', padding: '13px 18px', borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              background: m.role === 'user' ? 'linear-gradient(135deg,var(--accent),#a855f7)' : 'var(--surface)',
              border: m.role === 'user' ? 'none' : '1px solid var(--border)',
              fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap',
              color: m.role === 'user' ? '#fff' : 'var(--text)',
            }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', gap: 12, animation: 'fadeUp 0.3s ease' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,var(--accent),#a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✦</div>
            <div style={{ padding: '16px 20px', background: 'var(--surface)', borderRadius: '18px 18px 18px 4px', border: '1px solid var(--border)', display: 'flex', gap: 6, alignItems: 'center' }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'block', animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div style={{ padding: '0 32px 12px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} onClick={() => sendMessage(s)} style={{
              padding: '7px 13px', borderRadius: 20, background: 'var(--surface)', border: '1px solid var(--border)',
              color: 'var(--text2)', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >{s}</button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: '16px 32px 24px', borderTop: '1px solid var(--border)', background: 'var(--bg2)' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Type your message… (Enter to send, Shift+Enter for new line)"
            rows={1}
            style={{
              flex: 1, padding: '13px 18px', borderRadius: 14,
              background: 'var(--surface)', border: '1px solid var(--border2)',
              color: 'var(--text)', fontSize: 14, outline: 'none', resize: 'none',
              lineHeight: 1.5, maxHeight: 120, overflow: 'auto',
            }}
            onFocus={e => e.target.style.borderColor = 'var(--accent)'}
            onBlur={e => e.target.style.borderColor = 'var(--border2)'}
          />
          <button onClick={() => sendMessage()} disabled={!input.trim() || loading} style={{
            width: 46, height: 46, borderRadius: 12, flexShrink: 0,
            background: input.trim() && !loading ? 'linear-gradient(135deg,var(--accent),#a855f7)' : 'var(--surface)',
            border: '1px solid var(--border)', color: '#fff', fontSize: 18,
            cursor: input.trim() && !loading ? 'pointer' : 'default',
            transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>➤</button>
        </div>
      </div>
    </div>
  );
}

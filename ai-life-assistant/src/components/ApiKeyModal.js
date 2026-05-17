import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ApiKeyModal() {
  const { showApiModal, setShowApiModal, apiKey, setApiKey } = useApp();
  const [input, setInput] = useState(apiKey);

  if (!showApiModal) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)',
      zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={() => setShowApiModal(false)}>
      <div style={{
        background: 'var(--bg3)', border: '1px solid var(--border2)',
        borderRadius: 20, padding: 32, width: 420, maxWidth: '90vw',
        animation: 'fadeUp 0.3s ease',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>🔑 Anthropic API Key</div>
        <p style={{ color: 'var(--text2)', fontSize: 13, marginBottom: 24, lineHeight: 1.7 }}>
          Enter your Anthropic API key to enable AI features. Get one free at <strong style={{ color: 'var(--accent2)' }}>console.anthropic.com</strong>.
          Your key is stored locally only.
        </p>
        <input
          type="password"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="sk-ant-..."
          style={{
            width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)',
            background: 'var(--surface)', border: '1px solid var(--border2)',
            color: 'var(--text)', fontSize: 14, outline: 'none', marginBottom: 16,
          }}
        />
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setShowApiModal(false)} style={{
            flex: 1, padding: '11px', borderRadius: 'var(--radius-sm)',
            background: 'var(--surface)', border: '1px solid var(--border)',
            color: 'var(--text2)', fontSize: 14,
          }}>Cancel</button>
          <button onClick={() => { setApiKey(input); setShowApiModal(false); }} style={{
            flex: 2, padding: '11px', borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--accent), #a855f7)',
            color: '#fff', fontSize: 14, fontWeight: 600,
          }}>Save Key</button>
        </div>
      </div>
    </div>
  );
}

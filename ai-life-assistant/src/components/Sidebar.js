import React from 'react';
import { useApp } from '../context/AppContext';

const NAV = [
  { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
  { id: 'chat', icon: '◎', label: 'AI Chat' },
  { id: 'planner', icon: '◷', label: 'Daily Planner' },
  { id: 'study', icon: '◈', label: 'Study Assistant' },
  { id: 'wellness', icon: '♡', label: 'Wellness' },
  { id: 'scam', icon: '◉', label: 'Scam Detector' },
  { id: 'career', icon: '◆', label: 'Career Guide' },
  { id: 'emergency', icon: '⚡', label: 'Emergency SOS' },
];

export default function Sidebar() {
  const { activePage, setActivePage, userName, setShowApiModal } = useApp();

  return (
    <aside style={{
      width: 'var(--sidebar-w)', minWidth: 'var(--sidebar-w)',
      background: 'var(--bg2)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', height: '100vh',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 24px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'linear-gradient(135deg, var(--accent), #a855f7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, animation: 'float 3s ease-in-out infinite',
            boxShadow: '0 0 20px var(--accent-glow)',
          }}>✦</div>
          <div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', color: 'var(--text)' }}>ARIA</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>Life Assistant</div>
          </div>
        </div>
      </div>

      {/* User */}
      <div style={{ padding: '16px 20px', margin: '12px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg, var(--green), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
            {userName[0]}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{userName}</div>
            <div style={{ fontSize: 11, color: 'var(--green)' }}>● Online</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 12px', overflowY: 'auto' }}>
        {NAV.map(item => {
          const active = activePage === item.id;
          return (
            <button key={item.id} onClick={() => setActivePage(item.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 14px', borderRadius: 'var(--radius-sm)', marginBottom: 2,
              background: active ? 'var(--accent-glow)' : 'transparent',
              border: active ? '1px solid rgba(124,106,255,0.3)' : '1px solid transparent',
              color: active ? 'var(--accent2)' : 'var(--text2)',
              fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: active ? 600 : 400,
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{item.icon}</span>
              {item.label}
              {active && <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />}
            </button>
          );
        })}
      </nav>

      {/* API Key button */}
      <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
        <button onClick={() => setShowApiModal(true)} style={{
          width: '100%', padding: '10px 14px', borderRadius: 'var(--radius-sm)',
          background: 'var(--surface)', border: '1px solid var(--border2)',
          color: 'var(--text2)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8,
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border2)'}
        >
          <span>🔑</span> Set API Key
        </button>
      </div>
    </aside>
  );
}

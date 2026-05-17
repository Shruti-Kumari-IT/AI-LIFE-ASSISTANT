import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const QUOTES = [
  "The secret of getting ahead is getting started. – Mark Twain",
  "You don't have to be great to start, but you have to start to be great. – Zig Ziglar",
  "Success is the sum of small efforts, repeated day in and day out. – Robert Collier",
  "Believe you can and you're halfway there. – Theodore Roosevelt",
  "Your time is limited, don't waste it living someone else's life. – Steve Jobs",
];

const CARDS = [
  { icon: '◎', label: 'AI Chat', page: 'chat', color: 'var(--accent)', desc: 'Ask anything, get smart answers' },
  { icon: '◷', label: 'Daily Planner', page: 'planner', color: 'var(--green)', desc: 'Organize your day with AI' },
  { icon: '◈', label: 'Study Assistant', page: 'study', color: 'var(--blue)', desc: 'Learn smarter, not harder' },
  { icon: '♡', label: 'Wellness', page: 'wellness', color: 'var(--rose)', desc: 'Track mood & mental health' },
  { icon: '◉', label: 'Scam Detector', page: 'scam', color: 'var(--amber)', desc: 'Stay safe from fraud' },
  { icon: '◆', label: 'Career Guide', page: 'career', color: '#c084fc', desc: 'Level up your career' },
];

export default function Dashboard() {
  const { setActivePage, userName } = useApp();
  const [time, setTime] = useState(new Date());
  const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  const [mood, setMood] = useState(null);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hour = time.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const emoji = hour < 12 ? '🌅' : hour < 17 ? '☀️' : '🌙';

  const stats = [
    { label: 'Tasks Done', value: '7', unit: 'today', color: 'var(--green)' },
    { label: 'Study Time', value: '2.5', unit: 'hours', color: 'var(--blue)' },
    { label: 'Wellness Score', value: '82', unit: '/100', color: 'var(--rose)' },
    { label: 'Streak', value: '12', unit: 'days', color: 'var(--amber)' },
  ];

  const MOODS = ['😢', '😕', '😐', '🙂', '😄'];

  return (
    <div style={{ padding: '32px 36px', maxWidth: 1100, animation: 'fadeUp 0.4s ease' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 36 }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text3)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 6 }}>
            {time.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
          </div>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 34, fontWeight: 800, letterSpacing: '-1px', marginBottom: 4 }}>
            {emoji} {greeting}, {userName}
          </h1>
          <p style={{ color: 'var(--text2)', fontSize: 15 }}>Here's your daily overview</p>
        </div>
        <div style={{
          textAlign: 'right', padding: '16px 24px',
          background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)',
        }}>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: 32, fontWeight: 700, letterSpacing: '-1px' }}>
            {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>
            {time.toLocaleTimeString('en-IN', { second: '2-digit' }).split(':')[2]} sec
          </div>
        </div>
      </div>

      {/* Quote */}
      <div style={{
        padding: '18px 24px', background: 'var(--surface)', borderRadius: 'var(--radius)',
        borderLeft: '3px solid var(--accent)', marginBottom: 28,
        border: '1px solid var(--border)', borderLeft: '3px solid var(--accent)',
      }}>
        <div style={{ fontSize: 13, color: 'var(--accent2)', marginBottom: 4, fontWeight: 600 }}>✦ Daily Inspiration</div>
        <div style={{ color: 'var(--text2)', fontStyle: 'italic', fontSize: 14 }}>{quote}</div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        {stats.map((s, i) => (
          <div key={i} style={{
            padding: '20px', background: 'var(--surface)', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', animation: `fadeUp 0.4s ease ${i * 0.07}s both`,
          }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: 30, fontWeight: 800, color: s.color }}>
              {s.value}<span style={{ fontSize: 13, fontWeight: 400, color: 'var(--text3)', marginLeft: 4 }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Mood check */}
      <div style={{
        padding: '20px 24px', background: 'var(--surface)', borderRadius: 'var(--radius)',
        border: '1px solid var(--border)', marginBottom: 28,
        display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
      }}>
        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 15 }}>How are you feeling right now?</div>
        <div style={{ display: 'flex', gap: 12 }}>
          {MOODS.map((m, i) => (
            <button key={i} onClick={() => setMood(i)} style={{
              fontSize: 26, background: mood === i ? 'var(--accent-glow)' : 'var(--surface2)',
              border: `2px solid ${mood === i ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 12, padding: '6px 10px', transition: 'all 0.2s', cursor: 'pointer',
              transform: mood === i ? 'scale(1.15)' : 'scale(1)',
            }}>{m}</button>
          ))}
        </div>
        {mood !== null && (
          <div style={{ color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>
            ✓ Mood logged! {mood >= 3 ? "Great day ahead!" : "ARIA is here to help 💙"}
          </div>
        )}
      </div>

      {/* Feature Cards */}
      <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Quick Access</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        {CARDS.map((c, i) => (
          <button key={c.page} onClick={() => setActivePage(c.page)} style={{
            padding: '22px', background: 'var(--surface)', borderRadius: 'var(--radius)',
            border: '1px solid var(--border)', textAlign: 'left', cursor: 'pointer',
            animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{ fontSize: 28, marginBottom: 12, color: c.color }}>{c.icon}</div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: 13, color: 'var(--text2)' }}>{c.desc}</div>
            <div style={{ marginTop: 14, fontSize: 12, color: c.color, fontWeight: 600 }}>Open →</div>
          </button>
        ))}
      </div>
    </div>
  );
}

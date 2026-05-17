import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const MOODS = [
  { emoji: '😢', label: 'Very Low', score: 1, color: '#ff6b8a' },
  { emoji: '😕', label: 'Low', score: 2, color: '#f97316' },
  { emoji: '😐', label: 'Neutral', score: 3, color: '#fbbf24' },
  { emoji: '🙂', label: 'Good', score: 4, color: '#38bdf8' },
  { emoji: '😄', label: 'Great', score: 5, color: '#10d9a0' },
];

const TIPS = [
  { icon: '🧘', title: 'Box Breathing', desc: 'Inhale 4s → Hold 4s → Exhale 4s → Hold 4s. Repeat 4 times.' },
  { icon: '🚶', title: '10-min Walk', desc: 'A short walk outside resets your mind and boosts serotonin.' },
  { icon: '💧', title: 'Hydrate', desc: 'Drink a glass of water right now. Dehydration worsens mood.' },
  { icon: '📵', title: 'Screen Break', desc: 'Step away from all screens for 15 minutes. Rest your eyes.' },
  { icon: '✍️', title: 'Journaling', desc: 'Write 3 things you\'re grateful for. Shifts focus to positives.' },
  { icon: '😴', title: 'Sleep Hygiene', desc: 'Consistent sleep schedule is the #1 mental wellness hack.' },
];

export default function WellnessPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [mood, setMood] = useState(null);
  const [moodLog, setMoodLog] = useState([
    { day: 'Mon', score: 4 }, { day: 'Tue', score: 3 }, { day: 'Wed', score: 5 },
    { day: 'Thu', score: 2 }, { day: 'Fri', score: 4 }, { day: 'Sat', score: 5 }, { day: 'Sun', score: 3 },
  ]);
  const [feeling, setFeeling] = useState('');
  const [aiAdvice, setAiAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const logMood = () => {
    if (mood === null) return;
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = days[new Date().getDay()];
    setMoodLog(prev => [...prev.filter(m => m.day !== today), { day: today, score: mood + 1 }]);
  };

  const getAdvice = async () => {
    if (!apiKey) { setShowApiModal(true); return; }
    if (!feeling.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          messages: [{ role: 'user', content: `I'm feeling: ${feeling}\n\nAs a compassionate wellness coach for an Indian student/professional, give warm, practical advice. Include: 1) Validation of feelings, 2) 3 immediate actionable steps, 3) A motivating closing message. Keep it personal and warm.` }],
        }),
      });
      const data = await res.json();
      setAiAdvice(data.content?.[0]?.text || 'Unable to get advice right now.');
    } catch { setAiAdvice('⚠️ Could not connect. Try again.'); }
    setLoading(false);
  };

  const avg = moodLog.length ? (moodLog.reduce((a, b) => a + b.score, 0) / moodLog.length).toFixed(1) : 0;
  const maxScore = 5;

  return (
    <div style={{ padding: '32px 36px', maxWidth: 950, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>♡ Wellness Center</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>Track your mood, reduce stress, and take care of your mental health.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        {/* Mood Tracker */}
        <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>How are you feeling today?</div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
            {MOODS.map((m, i) => (
              <button key={i} onClick={() => setMood(i)} style={{
                flex: 1, padding: '10px 0', borderRadius: 12, border: `2px solid ${mood === i ? m.color : 'var(--border)'}`,
                background: mood === i ? m.color + '22' : 'var(--surface2)', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, transition: 'all 0.2s',
                transform: mood === i ? 'scale(1.08)' : 'scale(1)',
              }}>
                <span style={{ fontSize: 22 }}>{m.emoji}</span>
                <span style={{ fontSize: 10, color: mood === i ? m.color : 'var(--text3)' }}>{m.label}</span>
              </button>
            ))}
          </div>
          {mood !== null && (
            <button onClick={logMood} style={{
              width: '100%', padding: '10px', borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: 'linear-gradient(135deg,var(--accent),#a855f7)', color: '#fff', border: 'none', cursor: 'pointer',
            }}>Log Mood</button>
          )}
        </div>

        {/* Mood Chart */}
        <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16 }}>Weekly Mood</div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 800, color: 'var(--green)' }}>{avg}<span style={{ fontSize: 12, color: 'var(--text3)' }}>/5</span></div>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80 }}>
            {moodLog.slice(-7).map((m, i) => {
              const h = (m.score / maxScore) * 72;
              const col = MOODS[m.score - 1]?.color || 'var(--accent)';
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', height: h, background: col, borderRadius: '4px 4px 0 0', opacity: 0.85, transition: 'height 0.5s ease' }} />
                  <div style={{ fontSize: 10, color: 'var(--text3)' }}>{m.day}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Wellness Coach */}
      <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16, marginBottom: 14 }}>✦ AI Wellness Coach</div>
        <textarea value={feeling} onChange={e => setFeeling(e.target.value)} rows={2} placeholder="Tell me how you're feeling... (e.g. 'I'm stressed about exams and can't focus')"
          style={{ width: '100%', padding: '12px 16px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 14, resize: 'none', outline: 'none', marginBottom: 12 }}
        />
        <button onClick={getAdvice} disabled={loading} style={{
          padding: '10px 22px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
          background: 'linear-gradient(135deg,var(--rose),#f97316)', color: '#fff', border: 'none',
          opacity: loading ? 0.7 : 1,
        }}>{loading ? '⟳ Thinking...' : '♡ Get Wellness Advice'}</button>
        {aiAdvice && (
          <div style={{ marginTop: 16, padding: '16px', background: 'var(--bg3)', borderRadius: 10, fontSize: 14, lineHeight: 1.8, whiteSpace: 'pre-wrap', animation: 'fadeUp 0.3s ease' }}>
            {aiAdvice}
          </div>
        )}
      </div>

      {/* Tips */}
      <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 18, marginBottom: 16 }}>Quick Wellness Tips</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {TIPS.map((t, i) => (
          <div key={i} style={{
            padding: '18px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)', animation: `fadeUp 0.4s ease ${i * 0.07}s both`,
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{t.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>{t.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{t.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

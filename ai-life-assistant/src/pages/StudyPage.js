import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const MODES = [
  { id: 'explain', label: '◈ Explain Topic', desc: 'Get clear explanation of any concept' },
  { id: 'notes', label: '✎ Generate Notes', desc: 'Create structured study notes' },
  { id: 'quiz', label: '◎ Quiz Me', desc: 'Practice with AI-generated questions' },
  { id: 'summary', label: '◷ Summarize', desc: 'Paste text and get a summary' },
  { id: 'interview', label: '◆ Interview Prep', desc: 'Prepare for technical interviews' },
];

export default function StudyPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [mode, setMode] = useState('explain');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const PROMPTS = {
    explain: t => `Explain "${t}" in a clear, simple way for an Indian student. Use simple English, real-world examples, and structured points. Include: what it is, why it matters, examples, and key things to remember.`,
    notes: t => `Create comprehensive study notes on "${t}". Format with clear headings, bullet points, key terms (bold), and a summary at the end. Make it exam-ready.`,
    quiz: t => `Generate 5 multiple-choice quiz questions on "${t}". For each question: question text, 4 options (A-D), correct answer, and brief explanation. Format clearly.`,
    summary: t => `Summarize the following text concisely. Extract the key points, main ideas, and important facts:\n\n${t}`,
    interview: t => `Give me 7 common interview questions for "${t}" with model answers. Include behavioral (HR) and technical questions. Format clearly with Q: and A: prefixes.`,
  };

  const run = async () => {
    if (!input.trim()) return;
    if (!apiKey) { setShowApiModal(true); return; }
    setLoading(true); setOutput('');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          messages: [{ role: 'user', content: PROMPTS[mode](input) }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.[0]?.text || 'No response received.');
    } catch (e) { setOutput('⚠️ Error connecting to AI. Check your API key.'); }
    setLoading(false);
  };

  const currentMode = MODES.find(m => m.id === mode);

  return (
    <div style={{ padding: '32px 36px', maxWidth: 950, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>◈ Study Assistant</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>Your AI-powered study companion for smarter learning.</p>

      {/* Mode selector */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        {MODES.map(m => (
          <button key={m.id} onClick={() => { setMode(m.id); setOutput(''); }} style={{
            padding: '10px 16px', borderRadius: 'var(--radius-sm)', fontSize: 13, cursor: 'pointer',
            background: mode === m.id ? 'var(--accent-glow)' : 'var(--surface)',
            border: `1px solid ${mode === m.id ? 'var(--accent)' : 'var(--border)'}`,
            color: mode === m.id ? 'var(--accent2)' : 'var(--text2)', fontWeight: mode === m.id ? 600 : 400,
            transition: 'all 0.2s',
          }}>{m.label}</button>
        ))}
      </div>

      {/* Description */}
      <div style={{ padding: '14px 18px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', marginBottom: 20, fontSize: 13, color: 'var(--text2)' }}>
        {currentMode?.desc}
      </div>

      {/* Input */}
      <textarea
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder={
          mode === 'summary' ? 'Paste the text you want to summarize here...' :
          mode === 'quiz' ? 'Enter a topic for quiz questions (e.g. "Binary Trees", "Indian History")...' :
          mode === 'interview' ? 'Enter job role or topic (e.g. "React Developer", "Data Analyst")...' :
          'Enter a topic or concept (e.g. "Dijkstra algorithm", "Photosynthesis", "GST in India")...'
        }
        rows={mode === 'summary' ? 6 : 3}
        style={{
          width: '100%', padding: '14px 18px', borderRadius: 'var(--radius-sm)',
          background: 'var(--surface)', border: '1px solid var(--border2)',
          color: 'var(--text)', fontSize: 14, outline: 'none', resize: 'vertical', marginBottom: 14,
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border2)'}
      />
      <button onClick={run} disabled={loading || !input.trim()} style={{
        padding: '12px 28px', borderRadius: 'var(--radius-sm)', fontSize: 14, fontWeight: 700, cursor: 'pointer',
        background: 'linear-gradient(135deg,var(--accent),#a855f7)', color: '#fff', border: 'none',
        opacity: loading ? 0.7 : 1, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8,
      }}>
        {loading ? <><span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span> Processing...</> : '✦ Run AI'}
      </button>

      {/* Output */}
      {output && (
        <div style={{
          padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)',
          border: '1px solid var(--border)', animation: 'fadeUp 0.3s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--accent2)', fontSize: 15 }}>✦ AI Response</div>
            <button onClick={() => navigator.clipboard.writeText(output)} style={{
              padding: '6px 12px', borderRadius: 8, background: 'var(--surface2)', border: '1px solid var(--border)',
              color: 'var(--text2)', fontSize: 12, cursor: 'pointer',
            }}>Copy</button>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.8, whiteSpace: 'pre-wrap', color: 'var(--text)' }}>{output}</div>
        </div>
      )}
    </div>
  );
}

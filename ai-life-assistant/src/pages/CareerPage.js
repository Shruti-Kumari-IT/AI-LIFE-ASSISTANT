import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const TOOLS = [
  { id: 'roadmap', label: '◆ Career Roadmap', desc: 'Get a step-by-step plan to your dream job' },
  { id: 'resume', label: '✎ Resume Tips', desc: 'Improve your resume with AI feedback' },
  { id: 'skills', label: '◈ Skills Gap', desc: 'Find what skills you need to learn' },
  { id: 'salary', label: '◷ Salary Guide', desc: 'Know your market value in India' },
  { id: 'cover', label: '◎ Cover Letter', desc: 'Generate a professional cover letter' },
];

const CAREERS = ['Software Engineer', 'Data Scientist', 'Product Manager', 'UI/UX Designer', 'Digital Marketer', 'Business Analyst', 'DevOps Engineer', 'AI/ML Engineer', 'Cybersecurity Analyst', 'Full Stack Developer'];

export default function CareerPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [tool, setTool] = useState('roadmap');
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const PROMPTS = {
    roadmap: (role, exp) => `Create a detailed career roadmap for becoming a ${role} in India with ${exp || '0-2'} years experience. Include: current state, 3-6 month goals, 1-year goals, 2-year goals, must-learn skills, certifications, projects to build, and top companies to target in India. Be specific and actionable.`,
    resume: (role, text) => `Review this resume/profile for a ${role} position and give specific improvement tips:\n${text}\n\nProvide: 1) Strengths, 2) Weaknesses, 3) Specific improvements with examples, 4) Keywords to add for ATS, 5) Score out of 10`,
    skills: (current, target) => `I know: ${current}\nI want to become: ${target}\n\nIdentify the skills gap and create a learning plan. Include: missing skills ranked by importance, free resources (courses, YouTube, docs), timeline to learn each, and projects to practice.`,
    salary: (role, city) => `What is the salary range for ${role} in ${city || 'India'}? Include: fresher salary, 2-5 years experience, 5+ years, top-paying companies in India, skills that increase salary, negotiation tips, and comparison with global salaries.`,
    cover: (role, bg) => `Write a professional cover letter for a ${role} position. My background: ${bg}. Make it compelling, specific, and suitable for Indian job market. Include a strong opening, relevant skills, and confident closing.`,
  };

  const run = async () => {
    if (!input1.trim()) return;
    if (!apiKey) { setShowApiModal(true); return; }
    setLoading(true); setOutput('');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          messages: [{ role: 'user', content: PROMPTS[tool](input1, input2) }],
        }),
      });
      const data = await res.json();
      setOutput(data.content?.[0]?.text || 'No response.');
    } catch { setOutput('⚠️ Error. Check API key.'); }
    setLoading(false);
  };

  const LABELS = {
    roadmap: ['Target Role', 'Current Experience (e.g. 1 year, fresher)'],
    resume: ['Target Role', 'Paste your resume/LinkedIn summary'],
    skills: ['Current Skills (comma separated)', 'Target Job Role'],
    salary: ['Job Role', 'City (e.g. Bangalore, Mumbai)'],
    cover: ['Target Role', 'Your background/experience summary'],
  };

  return (
    <div style={{ padding: '32px 36px', maxWidth: 950, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>◆ Career Guide</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>AI-powered career advice tailored for the Indian job market.</p>

      {/* Tool selector */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        {TOOLS.map(t => (
          <button key={t.id} onClick={() => { setTool(t.id); setOutput(''); }} style={{
            padding: '10px 16px', borderRadius: 'var(--radius-sm)', fontSize: 13, cursor: 'pointer',
            background: tool === t.id ? 'var(--accent-glow)' : 'var(--surface)',
            border: `1px solid ${tool === t.id ? 'var(--accent)' : 'var(--border)'}`,
            color: tool === t.id ? 'var(--accent2)' : 'var(--text2)', fontWeight: tool === t.id ? 600 : 400, transition: 'all 0.2s',
          }}>{t.label}</button>
        ))}
      </div>

      {/* Career Quick Picks */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 8 }}>Quick Pick Role:</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {CAREERS.map(c => (
            <button key={c} onClick={() => setInput1(c)} style={{
              padding: '5px 12px', borderRadius: 20, fontSize: 12,
              background: input1 === c ? 'var(--accent-glow)' : 'var(--surface)',
              border: `1px solid ${input1 === c ? 'var(--accent)' : 'var(--border)'}`,
              color: input1 === c ? 'var(--accent2)' : 'var(--text2)', cursor: 'pointer', transition: 'all 0.15s',
            }}>{c}</button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginBottom: 6, fontWeight: 600 }}>{LABELS[tool][0]}</label>
          <input value={input1} onChange={e => setInput1(e.target.value)} style={{
            width: '100%', padding: '11px 14px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 14, outline: 'none',
          }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, color: 'var(--text2)', marginBottom: 6, fontWeight: 600 }}>{LABELS[tool][1]}</label>
          <textarea value={input2} onChange={e => setInput2(e.target.value)} rows={tool === 'resume' || tool === 'cover' ? 4 : 2} style={{
            width: '100%', padding: '11px 14px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 14, resize: 'vertical', outline: 'none',
          }} />
        </div>
        <button onClick={run} disabled={loading || !input1.trim()} style={{
          padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 700,
          background: 'linear-gradient(135deg,#a855f7,var(--accent))', color: '#fff', border: 'none', cursor: 'pointer',
          opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: 8,
        }}>{loading ? <><span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span> Generating...</> : '◆ Generate'}</button>
      </div>

      {/* Output */}
      {output && (
        <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', animation: 'fadeUp 0.3s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--accent2)' }}>✦ AI Career Advice</div>
            <button onClick={() => navigator.clipboard.writeText(output)} style={{ padding: '6px 12px', borderRadius: 8, background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 12, cursor: 'pointer' }}>Copy</button>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.85, whiteSpace: 'pre-wrap' }}>{output}</div>
        </div>
      )}
    </div>
  );
}

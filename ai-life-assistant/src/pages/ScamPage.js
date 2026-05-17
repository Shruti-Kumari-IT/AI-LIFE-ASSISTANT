import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const EXAMPLES = [
  "Congratulations! You won Rs 50,000 in KBC lottery. Send your Aadhaar and OTP to claim.",
  "URGENT: Your SBI account will be blocked. Click here to verify: bit.ly/sbi-verify",
  "Work from home and earn Rs 5000/day. No experience needed. WhatsApp us now.",
  "Your package is on hold. Pay Rs 29 customs fee at: indiapost-delivery.xyz",
  "Hi, I'm calling from Amazon. Your account has suspicious activity. Share your card OTP.",
];

export default function ScamPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async (input) => {
    const msg = input || text;
    if (!msg.trim()) return;
    if (!apiKey) { setShowApiModal(true); return; }
    setLoading(true); setResult(null);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514', max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Analyze this message for scam/fraud risk, especially common in India. Return ONLY JSON (no markdown), no extra text:
{"verdict":"SAFE|SUSPICIOUS|SCAM","confidence":0-100,"riskLevel":"LOW|MEDIUM|HIGH|CRITICAL","redFlags":["..."],"explanation":"...","action":"what the person should do"}

Message to analyze: "${msg}"`,
          }],
        }),
      });
      const data = await res.json();
      const raw = data.content?.[0]?.text || '{}';
      const clean = raw.replace(/```json|```/g, '').trim();
      setResult(JSON.parse(clean));
    } catch { setResult({ verdict: 'ERROR', explanation: 'Could not analyze. Check API key.', redFlags: [], action: '', confidence: 0, riskLevel: 'LOW' }); }
    setLoading(false);
  };

  const COLORS = { SAFE: 'var(--green)', SUSPICIOUS: 'var(--amber)', SCAM: 'var(--rose)', CRITICAL: '#ff2255', ERROR: 'var(--text3)' };
  const BG = { SAFE: '#10d9a022', SUSPICIOUS: '#fbbf2422', SCAM: '#ff6b8a22', CRITICAL: '#ff225522', ERROR: '#33334422' };

  return (
    <div style={{ padding: '32px 36px', maxWidth: 850, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>◉ Scam Detector</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>Paste any suspicious message, link, or call script. AI will analyze it instantly.</p>

      {/* Input */}
      <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 20 }}>
        <textarea value={text} onChange={e => setText(e.target.value)} rows={4}
          placeholder="Paste suspicious SMS, WhatsApp message, email, or describe a suspicious call you received..."
          style={{ width: '100%', padding: '14px 16px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 14, resize: 'vertical', outline: 'none', marginBottom: 14 }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border2)'}
        />
        <button onClick={() => analyze()} disabled={loading || !text.trim()} style={{
          padding: '12px 28px', borderRadius: 10, fontSize: 14, fontWeight: 700,
          background: 'linear-gradient(135deg,#ff6b8a,#f97316)', color: '#fff', border: 'none', cursor: 'pointer',
          opacity: loading ? 0.7 : 1,
        }}>{loading ? '⟳ Analyzing...' : '◉ Analyze Now'}</button>
      </div>

      {/* Examples */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 10, fontWeight: 600 }}>Try These Examples:</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {EXAMPLES.map((ex, i) => (
            <button key={i} onClick={() => { setText(ex); analyze(ex); }} style={{
              padding: '10px 14px', background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 10, color: 'var(--text2)', fontSize: 12, textAlign: 'left', cursor: 'pointer',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--rose)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >⚠ {ex}</button>
          ))}
        </div>
      </div>

      {/* Result */}
      {result && (
        <div style={{
          padding: '24px', background: BG[result.verdict] || BG.ERROR,
          borderRadius: 'var(--radius)', border: `2px solid ${COLORS[result.verdict] || 'var(--border)'}`,
          animation: 'fadeUp 0.3s ease',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div style={{ fontSize: 42 }}>
              {result.verdict === 'SAFE' ? '✅' : result.verdict === 'SUSPICIOUS' ? '⚠️' : result.verdict === 'SCAM' ? '🚨' : '❓'}
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-head)', fontSize: 22, fontWeight: 800, color: COLORS[result.verdict] }}>{result.verdict}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)' }}>Risk Level: <strong style={{ color: COLORS[result.verdict] }}>{result.riskLevel}</strong> · Confidence: {result.confidence}%</div>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 14 }}>Analysis:</div>
            <div style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{result.explanation}</div>
          </div>

          {result.redFlags?.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14 }}>🚩 Red Flags:</div>
              <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {result.redFlags.map((f, i) => <li key={i} style={{ fontSize: 13, color: 'var(--rose)' }}>{f}</li>)}
              </ul>
            </div>
          )}

          {result.action && (
            <div style={{ padding: '14px 18px', background: 'rgba(0,0,0,0.2)', borderRadius: 10 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13 }}>✅ What You Should Do:</div>
              <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{result.action}</div>
            </div>
          )}
        </div>
      )}

      {/* Info tips */}
      <div style={{ marginTop: 28, padding: '20px 24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)' }}>
        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 12 }}>🛡️ Common Scam Types in India</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[
            ['KBC/Lottery Scams', 'You won prize → send OTP/money'],
            ['Bank/UPI Fraud', 'Fake customer care asking OTP'],
            ['Job Scams', 'Work from home, earn lakhs easily'],
            ['Courier Scams', 'Package held, pay small fee'],
            ['Investment Fraud', 'Double money in 30 days'],
            ['Aadhaar/PAN Fraud', 'Your ID will be blocked'],
          ].map(([t, d], i) => (
            <div key={i} style={{ padding: '10px 14px', background: 'var(--surface2)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 2 }}>⚠ {t}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

const CONTACTS = [
  { name: 'Police', number: '100', icon: '🚔', color: '#3b82f6' },
  { name: 'Ambulance', number: '108', icon: '🚑', color: '#ef4444' },
  { name: 'Fire', number: '101', icon: '🚒', color: '#f97316' },
  { name: 'Women Helpline', number: '1091', icon: '👩', color: '#ec4899' },
  { name: 'Child Helpline', number: '1098', icon: '🧒', color: '#8b5cf6' },
  { name: 'Disaster Mgmt', number: '1078', icon: '🆘', color: '#10d9a0' },
  { name: 'Cyber Crime', number: '1930', icon: '💻', color: '#fbbf24' },
  { name: 'Mental Health', number: 'iCall: 9152987821', icon: '🧠', color: '#7c6aff' },
];

const SAFETY_TIPS = [
  { icon: '📍', title: 'Share Location', tip: 'Always share your live location with a trusted contact when traveling alone at night.' },
  { icon: '🔋', title: 'Keep Phone Charged', tip: 'Keep a power bank handy. A dead phone in an emergency is dangerous.' },
  { icon: '📞', title: 'Memorize Numbers', tip: 'Memorize at least 2 emergency contacts without relying on your phone.' },
  { icon: '🚗', title: 'Vehicle Safety', tip: 'Always note the cab/auto number and share with someone before getting in.' },
  { icon: '💊', title: 'Medical Info', tip: 'Keep a note of blood group, allergies, and medications in your wallet.' },
  { icon: '🔔', title: 'Trust Your Gut', tip: 'If something feels wrong, leave immediately. Your instincts exist for a reason.' },
];

export default function EmergencyPage() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Mom', number: '', relation: 'Family' },
    { id: 2, name: 'Best Friend', number: '', relation: 'Friend' },
  ]);
  const [editId, setEditId] = useState(null);
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(null);

  const triggerSOS = () => {
    setSosActive(true);
    let c = 5;
    setCountdown(c);
    const interval = setInterval(() => {
      c--;
      setCountdown(c);
      if (c <= 0) {
        clearInterval(interval);
        setSosActive(false);
        setCountdown(null);
        alert('🆘 SOS Alert! In a real app, this would send your location to all emergency contacts via SMS/WhatsApp.');
      }
    }, 1000);
  };

  return (
    <div style={{ padding: '32px 36px', maxWidth: 950, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>⚡ Emergency & Safety</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>Quick access to emergency services and personal safety tools.</p>

      {/* SOS Button */}
      <div style={{ textAlign: 'center', padding: '32px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 28 }}>
        <div style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 20 }}>Press and hold for 2 seconds to send SOS alert to your emergency contacts</div>
        <button
          onClick={!sosActive ? triggerSOS : undefined}
          style={{
            width: 130, height: 130, borderRadius: '50%', fontSize: 18, fontWeight: 800,
            background: sosActive ? '#ff0040' : 'linear-gradient(135deg,#ff6b8a,#ff0040)',
            color: '#fff', border: '4px solid rgba(255,100,100,0.3)', cursor: 'pointer',
            fontFamily: 'var(--font-head)', letterSpacing: '-0.5px',
            boxShadow: sosActive ? '0 0 0 20px rgba(255,0,64,0.2), 0 0 0 40px rgba(255,0,64,0.1)' : '0 0 40px rgba(255,100,100,0.3)',
            animation: sosActive ? 'pulse-glow 0.8s ease infinite' : 'none',
            transition: 'all 0.3s',
          }}
        >
          {sosActive ? `SOS\n${countdown}s` : '🆘\nSOS'}
        </button>
        {sosActive && <div style={{ marginTop: 16, color: 'var(--rose)', fontWeight: 700, fontSize: 16 }}>Sending alert in {countdown} seconds...</div>}
      </div>

      {/* Emergency Numbers */}
      <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>📞 India Emergency Numbers</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
        {CONTACTS.map((c, i) => (
          <a key={i} href={`tel:${c.number.replace(/\D/g, '')}`} style={{
            padding: '18px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)',
            border: `1px solid var(--border)`, textDecoration: 'none',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            transition: 'all 0.2s', animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = c.color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
          >
            <div style={{ fontSize: 28 }}>{c.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{c.name}</div>
            <div style={{ fontFamily: 'var(--font-head)', fontWeight: 800, fontSize: 18, color: c.color }}>{c.number}</div>
          </a>
        ))}
      </div>

      {/* Personal Emergency Contacts */}
      <div style={{ padding: '24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 28 }}>
        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 16, marginBottom: 16 }}>👤 My Emergency Contacts</div>
        {contacts.map((c) => (
          <div key={c.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px', background: 'var(--bg3)', borderRadius: 10, marginBottom: 10 }}>
            <span style={{ fontSize: 20 }}>👤</span>
            {editId === c.id ? (
              <>
                <input defaultValue={c.name} onBlur={e => setContacts(prev => prev.map(x => x.id === c.id ? { ...x, name: e.target.value } : x))}
                  style={{ flex: 1, padding: '6px 10px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', fontSize: 13 }} />
                <input defaultValue={c.number} placeholder="Phone number" onBlur={e => setContacts(prev => prev.map(x => x.id === c.id ? { ...x, number: e.target.value } : x))}
                  style={{ flex: 1, padding: '6px 10px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text)', fontSize: 13 }} />
                <button onClick={() => setEditId(null)} style={{ padding: '6px 12px', borderRadius: 8, background: 'var(--green)', color: '#000', fontSize: 13, fontWeight: 700, cursor: 'pointer', border: 'none' }}>Save</button>
              </>
            ) : (
              <>
                <span style={{ flex: 1, fontWeight: 600 }}>{c.name}</span>
                <span style={{ flex: 1, color: c.number ? 'var(--green)' : 'var(--text3)', fontFamily: c.number ? 'var(--font-head)' : 'inherit' }}>{c.number || 'No number set'}</span>
                <button onClick={() => setEditId(c.id)} style={{ padding: '6px 12px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: 12, cursor: 'pointer' }}>Edit</button>
              </>
            )}
          </div>
        ))}
        <button onClick={() => setContacts(prev => [...prev, { id: Date.now(), name: 'New Contact', number: '', relation: 'Other' }])} style={{
          padding: '10px 16px', borderRadius: 10, background: 'transparent', border: '1px dashed var(--border2)',
          color: 'var(--text2)', fontSize: 13, cursor: 'pointer', width: '100%', marginTop: 4,
        }}>+ Add Contact</button>
      </div>

      {/* Safety Tips */}
      <h2 style={{ fontFamily: 'var(--font-head)', fontSize: 18, fontWeight: 700, marginBottom: 16 }}>🛡️ Personal Safety Tips</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {SAFETY_TIPS.map((t, i) => (
          <div key={i} style={{ padding: '18px', background: 'var(--surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{t.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>{t.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{t.tip}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

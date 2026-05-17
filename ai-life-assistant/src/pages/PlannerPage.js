import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const CATEGORIES = { Work: '#7c6aff', Study: '#38bdf8', Health: '#10d9a0', Personal: '#fbbf24', Urgent: '#ff6b8a' };

export default function PlannerPage() {
  const { apiKey, setShowApiModal } = useApp();
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Morning exercise – 30 min', time: '06:30', cat: 'Health', done: true },
    { id: 2, text: 'Review Data Structures notes', time: '09:00', cat: 'Study', done: false },
    { id: 3, text: 'Team standup meeting', time: '10:30', cat: 'Work', done: false },
    { id: 4, text: 'Practice 3 LeetCode problems', time: '14:00', cat: 'Study', done: false },
    { id: 5, text: 'Call parents', time: '19:00', cat: 'Personal', done: false },
  ]);
  const [newTask, setNewTask] = useState('');
  const [newTime, setNewTime] = useState('');
  const [newCat, setNewCat] = useState('Study');
  const [generating, setGenerating] = useState(false);
  const [aiGoal, setAiGoal] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: newTask, time: newTime, cat: newCat, done: false }]);
    setNewTask(''); setNewTime('');
  };

  const toggleTask = id => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = id => setTasks(prev => prev.filter(t => t.id !== id));

  const generatePlan = async () => {
    if (!apiKey) { setShowApiModal(true); return; }
    if (!aiGoal.trim()) return;
    setGenerating(true);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Create a daily schedule for: "${aiGoal}". Return ONLY a JSON array of tasks, no extra text. Each task: {"text":"task name","time":"HH:MM","cat":"Study|Work|Health|Personal|Urgent"}. Make 6-8 realistic tasks for an Indian student/professional.`,
          }],
        }),
      });
      const data = await res.json();
      const raw = data.content?.[0]?.text || '[]';
      const clean = raw.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(clean);
      const newTasks = parsed.map((t, i) => ({ id: Date.now() + i, text: t.text, time: t.time, cat: t.cat || 'Study', done: false }));
      setTasks(newTasks);
      setAiGoal('');
    } catch (e) {
      alert('Could not generate plan. Check your API key.');
    }
    setGenerating(false);
  };

  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div style={{ padding: '32px 36px', maxWidth: 900, animation: 'fadeUp 0.4s ease' }}>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>◷ Daily Planner</h1>
      <p style={{ color: 'var(--text2)', marginBottom: 28 }}>Organize your day. Stay on top of everything.</p>

      {/* Progress */}
      <div style={{ padding: '20px 24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 600 }}>Today's Progress</span>
          <span style={{ fontFamily: 'var(--font-head)', fontWeight: 700, color: 'var(--green)', fontSize: 18 }}>{pct}%</span>
        </div>
        <div style={{ height: 8, background: 'var(--bg3)', borderRadius: 99 }}>
          <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg,var(--accent),var(--green))', borderRadius: 99, transition: 'width 0.5s ease' }} />
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: 'var(--text3)' }}>{done} of {tasks.length} tasks completed</div>
      </div>

      {/* AI Plan Generator */}
      <div style={{ padding: '20px 24px', background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, marginBottom: 12 }}>✦ AI Plan Generator</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <input value={aiGoal} onChange={e => setAiGoal(e.target.value)} placeholder="e.g. Prepare for GATE exam, Full-stack project deadline tomorrow..."
            style={{ flex: 1, padding: '10px 14px', borderRadius: 10, background: 'var(--bg3)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 13, outline: 'none' }}
            onKeyDown={e => e.key === 'Enter' && generatePlan()}
          />
          <button onClick={generatePlan} disabled={generating} style={{
            padding: '10px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer',
            background: 'linear-gradient(135deg,var(--accent),#a855f7)', color: '#fff', border: 'none',
            opacity: generating ? 0.7 : 1,
          }}>{generating ? '⟳ Generating...' : '✦ Generate'}</button>
        </div>
      </div>

      {/* Add Task */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
        <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="Add a new task..."
          onKeyDown={e => e.key === 'Enter' && addTask()}
          style={{ flex: 2, minWidth: 200, padding: '10px 14px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 13, outline: 'none' }}
        />
        <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)}
          style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 13, outline: 'none' }}
        />
        <select value={newCat} onChange={e => setNewCat(e.target.value)} style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border2)', color: 'var(--text)', fontSize: 13, outline: 'none' }}>
          {Object.keys(CATEGORIES).map(c => <option key={c}>{c}</option>)}
        </select>
        <button onClick={addTask} style={{ padding: '10px 18px', borderRadius: 10, background: 'var(--accent)', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer', border: 'none' }}>+ Add</button>
      </div>

      {/* Task List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {tasks.sort((a, b) => (a.time || '99').localeCompare(b.time || '99')).map((task, i) => (
          <div key={task.id} style={{
            display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px',
            background: 'var(--surface)', borderRadius: 'var(--radius-sm)',
            border: `1px solid ${task.done ? 'var(--border)' : 'var(--border2)'}`,
            opacity: task.done ? 0.55 : 1, transition: 'all 0.2s',
            animation: `slideIn 0.3s ease ${i * 0.04}s both`,
          }}>
            <button onClick={() => toggleTask(task.id)} style={{
              width: 22, height: 22, borderRadius: 6, flexShrink: 0,
              background: task.done ? 'var(--green)' : 'transparent',
              border: `2px solid ${task.done ? 'var(--green)' : 'var(--border2)'}`,
              color: '#fff', fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{task.done ? '✓' : ''}</button>
            {task.time && <span style={{ fontSize: 12, color: 'var(--text3)', minWidth: 45, fontFamily: 'var(--font-head)' }}>{task.time}</span>}
            <span style={{ flex: 1, fontSize: 14, textDecoration: task.done ? 'line-through' : 'none' }}>{task.text}</span>
            <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: CATEGORIES[task.cat] + '22', color: CATEGORIES[task.cat], fontWeight: 600 }}>{task.cat}</span>
            <button onClick={() => deleteTask(task.id)} style={{ color: 'var(--text3)', fontSize: 16, cursor: 'pointer', background: 'none', border: 'none', padding: '0 4px' }}>×</button>
          </div>
        ))}
        {tasks.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>No tasks yet. Add one above or use AI to generate a plan!</div>}
      </div>
    </div>
  );
}

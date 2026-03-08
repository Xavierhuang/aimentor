'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const GOLD = '#C4A84B';
const CARD_BG = '#1a1a1e';
const BORDER = '#2a2a2e';
const MUTED = '#9ca3af';

function IconDashboard() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>;
}
function IconCalendar() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
}
function IconChart() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>;
}
function IconDumbbell() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6.5 6.5h11v11h-11z"/><path d="M20 9V6h-3M4 9V6h3M20 15v3h-3M4 15v3h3"/></svg>;
}
function IconSettings() {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
}
function IconPhone() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
}
function IconCheck() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>;
}

const SKILLS = [
  { name: 'Vocal Anchoring', pct: 75, level: 'Proficient', next: '85%' },
  { name: 'Leadership Presence', pct: 60, level: 'Intermediate', next: '70%' },
  { name: 'Strategic Pitching', pct: 40, level: 'Developing', next: '50%' },
];

const ACTIVITIES = [
  { type: 'session', title: 'Session Recap: "Public Speaking Dynamics"', desc: 'Coach Aria added notes from yesterday\'s session.', time: '2H AGO', icon: 'check', iconColor: '#22c55e' },
  { type: 'exercise', title: 'Exercise Completed: "Breath Control II"', desc: 'Achieved a personal best of 45 seconds.', time: 'YESTERDAY', icon: 'arrow', iconColor: GOLD },
  { type: 'resource', title: 'New Resource: "The 3 Pillars of Influence"', desc: 'Suggested reading based on your goals.', time: '3 DAYS AGO', icon: 'doc', iconColor: '#3b82f6' },
];

export default function DashboardPage() {
  const [userName, setUserName] = useState('Alex');
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const raw = document.cookie.split('; ').find(row => row.startsWith('user_email='))?.split('=')[1];
    const email = raw ? decodeURIComponent(raw) : null;
    setUserEmail(email);
    if (!email) {
      window.location.href = '/login';
      return;
    }
    const prefix = email.split('@')[0];
    setUserName(prefix ? prefix.charAt(0).toUpperCase() + prefix.slice(1) : 'Alex');
  }, []);

  return (
    <div className="min-h-screen flex" style={{ background: '#0f0f12', color: '#f0f0f0' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r flex flex-col py-6" style={{ borderColor: BORDER, background: '#0f0f12' }}>
        <Link href="/" className="flex items-center gap-2 px-6 mb-8">
          <span className="flex gap-0.5">
            {[1, 2, 3].map((i) => <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: GOLD }} />)}
          </span>
          <span className="font-semibold text-lg text-white">GoldenEggs</span>
        </Link>
        <p className="px-6 text-xs text-[#6b7280] mb-4">Executive Coaching</p>
        <nav className="flex-1 px-3">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1" style={{ background: 'rgba(196,168,75,0.15)', color: GOLD }}>
            <IconDashboard />
            <span className="font-medium">Dashboard</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-[#9ca3af] hover:text-white hover:bg-white/5 transition">
            <IconCalendar />
            <span>Sessions</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-[#9ca3af] hover:text-white hover:bg-white/5 transition">
            <IconChart />
            <span>Progress</span>
          </Link>
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 text-[#9ca3af] hover:text-white hover:bg-white/5 transition">
            <IconDumbbell />
            <span>Exercises</span>
          </Link>
        </nav>
        <div className="px-3 mt-auto space-y-2">
          <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#9ca3af] hover:text-white transition">
            <IconSettings />
            <span>Settings</span>
          </Link>
          <div className="rounded-lg p-3 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <p className="text-xs text-[#6b7280] mb-1">Current plan</p>
            <p className="font-semibold text-white text-sm">Elite Performer</p>
            <Link href="/experts" className="block mt-2 py-1.5 text-center text-xs font-medium rounded" style={{ background: GOLD, color: '#000' }}>Upgrade Plan</Link>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 p-6 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-end gap-3 mb-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-white">{userName} Johnson</span>
            <div className="w-9 h-9 rounded-full bg-[#2a2a2e] flex items-center justify-center overflow-hidden">
              <span className="text-sm font-semibold text-[#9ca3af]">{userName.charAt(0)}</span>
            </div>
            <span className="text-xs px-2 py-0.5 rounded border" style={{ borderColor: GOLD, color: GOLD }}>Level 4 Communicator</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-1">Welcome back, {userName}!</h2>
        <p className="text-[#9ca3af] mb-8">You&apos;ve completed 85% of your weekly goals.</p>

        {/* Cards row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="rounded-xl p-5 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase tracking-wide text-[#6b7280]">Upcoming</span>
              <span className="text-[#6b7280]">+</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ background: GOLD }}>A</div>
              <div>
                <p className="font-semibold text-white">Coach Aria</p>
                <p className="text-sm text-[#9ca3af]">Tuesday at 8:00 AM</p>
                <p className="text-xs text-[#6b7280]">45 mins</p>
              </div>
            </div>
            <Link href="/entrepreneur-chat" className="flex items-center justify-center gap-2 w-full py-3 rounded-lg font-semibold text-sm" style={{ background: GOLD, color: '#000' }}>
              <IconPhone />
              Join Call
            </Link>
          </div>

          <div className="rounded-xl p-5 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <h3 className="font-semibold text-white mb-2">Daily Drill</h3>
            <p className="text-sm text-[#9ca3af] mb-3">Quick 2-minute &quot;Mirror Shadowing&quot; exercise to boost clarity.</p>
            <p className="text-xs text-[#6b7280] mb-3">Daily Streak: 12 days</p>
            <p className="text-xs mb-4" style={{ color: GOLD }}>+50 XP</p>
            <Link href="#" className="block w-full py-3 rounded-lg text-center font-semibold text-sm" style={{ background: GOLD, color: '#000' }}>Start Exercise</Link>
          </div>

          <div className="rounded-xl p-5 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">Skill Progress</h3>
              <span className="text-[#6b7280] cursor-help">i</span>
            </div>
            <div className="space-y-4 mb-4">
              {SKILLS.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#d1d5db]">{s.name}</span>
                    <span className="text-[#9ca3af]">{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#2a2a2e] overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: GOLD }} />
                  </div>
                  <p className="text-xs text-[#6b7280] mt-0.5">Level: {s.level} &#183; Next goal: {s.next}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#9ca3af] mb-4">Focus on Strategic Pitching this week. Coach Aria noticed your transitions could be smoother during high-stakes simulations.</p>
            <Link href="#" className="block w-full py-3 rounded-lg text-center font-semibold text-sm" style={{ background: GOLD, color: '#000' }}>View Full Analytics</Link>
          </div>
        </div>

        {/* Growth Achievement + Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-xl p-5 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <h3 className="font-semibold text-white mb-1">Growth Achievement</h3>
            <p className="text-xs text-[#6b7280] mb-4">Score improvement since Day 1.</p>
            <p className="text-2xl font-bold mb-4" style={{ color: GOLD }}>Overall +32%</p>
            <div className="flex items-end gap-3 h-24">
              {['MONTH 1', 'MONTH 2', 'MONTH 3', 'CURRENT'].map((label, i) => (
                <div key={label} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full rounded-t min-h-[8px]"
                    style={{
                      height: `${30 + i * 20}px`,
                      background: i === 3 ? GOLD : '#2a2a2e',
                    }}
                  />
                  <span className="text-[10px] text-[#6b7280] mt-2 text-center">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5 border" style={{ background: CARD_BG, borderColor: BORDER }}>
            <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {ACTIVITIES.map((a) => (
                <div key={a.title} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${a.iconColor}20` }}>
                    {a.icon === 'check' && <span style={{ color: a.iconColor }}><IconCheck /></span>}
                    {a.icon === 'arrow' && <span style={{ color: a.iconColor }}>&#8599;</span>}
                    {a.icon === 'doc' && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={a.iconColor} strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white">{a.title}</p>
                    <p className="text-xs text-[#9ca3af]">{a.desc}</p>
                    <p className="text-[10px] text-[#6b7280] mt-1">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

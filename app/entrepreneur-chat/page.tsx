'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { EntrepreneurConversation } from '../components/entrepreneur-conversation';

const FOCUS_STEPS = [
  { id: 'opening', label: 'Opening Diagnostic', active: false },
  { id: 'pain', label: 'Pain Point Mapping', active: true },
  { id: 'technique', label: 'First Technique', active: false },
  { id: 'action', label: 'Your Action Step', active: false },
];

const FULL_SESSIONS_INCLUDE = [
  '25 min deep-dive',
  'Weekly calendar slot',
  'Session recap email',
  'Daily 2-min drills',
  'Progress tracking',
];

export default function EntrepreneurChat() {
  const [demoSecondsLeft, setDemoSecondsLeft] = useState(92); // 1:32

  useEffect(() => {
    if (demoSecondsLeft <= 0) return;
    const t = setInterval(() => setDemoSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [demoSecondsLeft]);

  const mins = Math.floor(demoSecondsLeft / 60);
  const secs = demoSecondsLeft % 60;
  const timerText = `${mins}:${secs.toString().padStart(2, '0')}`;

  return (
    <div
      className="session-page min-h-screen flex flex-col"
      style={{ background: 'var(--session-bg)', color: 'var(--session-text)' }}
    >
      {/* Full-width header */}
      <header
        className="relative w-full flex items-center justify-between px-6 md:px-10 py-4 flex-shrink-0 border-b"
        style={{ background: 'var(--session-bg)', borderColor: 'var(--session-border)' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--session-accent)' }}
              />
            ))}
          </span>
          <span className="font-semibold text-xl tracking-tight" style={{ color: 'var(--session-text)' }}>
            GoldenEggs
          </span>
        </Link>
        <span
          className="absolute left-1/2 -translate-x-1/2 text-sm font-medium hidden sm:block"
          style={{ color: 'var(--session-text-muted)' }}
        >
          2-Min Demo Session
        </span>
        <div className="flex items-center gap-3 ml-auto">
          <span
            className="px-4 py-2 rounded-full text-xs font-medium border"
            style={{ color: 'var(--session-text-muted)', borderColor: 'var(--session-border)' }}
          >
            DEMO SESSION
          </span>
          <button
            type="button"
            aria-label="Microphone"
            className="p-2 rounded-lg border"
            style={{ borderColor: 'var(--session-border)', color: 'var(--session-text-muted)' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="22" />
            </svg>
          </button>
          <Link
            href="/experts"
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{ background: 'var(--session-accent)', color: '#000' }}
          >
            FULL ACCESS
          </Link>
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Left sidebar */}
        <aside
          className="w-64 flex-shrink-0 flex flex-col p-6 border-r hidden md:flex"
          style={{ background: 'var(--session-surface)', borderColor: 'var(--session-border)' }}
        >
          <div className="flex flex-col items-center mb-8">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mb-2"
              style={{ background: 'var(--session-accent-dim)', color: 'var(--session-accent)' }}
            >
              A
            </div>
            <h2 className="font-bold text-lg" style={{ color: 'var(--session-text)' }}>Coach Aria</h2>
            <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--session-text-muted)' }}>
              Executive Presence
            </p>
          </div>
          <div className="mb-8">
            <p className="text-3xl font-bold mb-1" style={{ color: 'var(--session-accent)' }}>{timerText}</p>
            <p className="text-xs uppercase" style={{ color: 'var(--session-text-muted)' }}>Demo remaining</p>
          </div>
          <div className="mb-8">
            <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: 'var(--session-text-muted)' }}>
              Today&apos;s focus
            </h3>
            <ul className="space-y-2">
              {FOCUS_STEPS.map((step) => (
                <li
                  key={step.id}
                  className="flex items-center gap-2 text-sm py-1.5 px-2 rounded-md"
                  style={
                    step.active
                      ? { background: 'var(--session-border)', color: 'var(--session-text)' }
                      : { color: 'var(--session-text-muted)' }
                  }
                >
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--session-accent)' }} />
                  {step.label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide mb-3" style={{ color: 'var(--session-text-muted)' }}>
              Full sessions include
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--session-text-muted)' }}>
              {FULL_SESSIONS_INCLUDE.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span style={{ color: 'var(--session-accent)' }}>&#8594;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main chat */}
        <main className="flex-1 flex flex-col min-w-0">
          <EntrepreneurConversation />
        </main>
      </div>
    </div>
  );
}

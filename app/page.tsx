'use client';

import React from 'react';
import Link from 'next/link';
import { CoachAriaPanel } from './components/CoachAriaPanel';

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--background)', color: 'var(--foreground)' }}
    >
      {/* Full-width top menu */}
      <header
        className="relative w-full flex items-center justify-between px-6 md:px-10 lg:px-12 py-4 flex-shrink-0"
        style={{ background: 'var(--background)' }}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: '#AA8C3B' }}
              />
            ))}
          </span>
          <span className="font-semibold text-xl tracking-tight">
            <span style={{ color: '#AA8C3B' }}>Golden</span>
            <span style={{ color: '#C4A84B' }}>Eggs</span>
          </span>
        </Link>
        <span
          className="hidden sm:inline-block px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wide border absolute left-1/2 -translate-x-1/2"
          style={{ color: 'var(--text-muted)', borderColor: '#ccc' }}
        >
          BUSINESS COACHING
        </span>
        <Link
          href="/entrepreneur-chat"
          className="px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wide bg-[var(--text-dark)] text-white hover:opacity-90 transition ml-auto"
        >
          Demo
        </Link>
      </header>

      <div
        className="flex-1 flex flex-col md:flex-row min-h-0 border-2 border-t-0"
        style={{ borderColor: 'var(--accent-green)' }}
      >
        {/* Left: Hero */}
        <section
          className="flex-1 flex flex-col w-full md:max-w-[55%] p-6 md:p-10 lg:p-12"
          style={{ background: 'var(--background)' }}
        >
          <div className="flex-1 flex flex-col justify-center max-w-xl">
            <p
              className="text-xs uppercase tracking-widest mb-3"
              style={{ color: 'var(--text-muted)' }}
            >
              Private &bull; Weekly &bull; Expert
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: 'var(--text-dark)' }}>
              Sky Rocket your{' '}
              <span style={{ color: 'var(--accent-gold)' }}>Business</span>
              <br />
              Goals
            </h1>
            <p className="text-base md:text-lg mb-4" style={{ color: 'var(--text-muted)' }}>
              Work 1-on-1 with your dedicated coach on what matters most — based on the work of the world&apos;s leading experts.
            </p>
            <p className="text-base md:text-lg mb-8" style={{ color: 'var(--text-muted)' }}>
              Weekly 40-minute sessions built around your goals, your ideas, your next challenge.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/entrepreneur-chat"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide text-white transition hover:opacity-90"
                style={{ background: 'var(--accent-gold)' }}
              >
                Try Free 2-Min Session
                <span aria-hidden="true">&#8594;</span>
              </Link>
              <Link
                href="/experts"
                className="inline-flex items-center px-6 py-3 rounded-lg text-sm font-semibold uppercase tracking-wide border transition hover:bg-black/5"
                style={{ color: 'var(--text-dark)', borderColor: '#ccc' }}
              >
                See Pricing
              </Link>
            </div>
          </div>
        </section>

        {/* Right: Chat */}
        <section
          className="w-full md:w-[45%] md:min-w-[380px] flex flex-col border-t md:border-t-0 md:border-l border-[var(--chat-coach-bg)]"
          style={{ background: 'var(--background-right)' }}
        >
          <CoachAriaPanel />
        </section>
      </div>
    </div>
  );
}

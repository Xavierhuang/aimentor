'use client';

import React from 'react';
import Link from 'next/link';

const PLANS = [
  {
    id: 'founder',
    name: 'Founder',
    price: '$49',
    period: '/month',
    features: ['Weekly sessions', 'Basic tracking'],
    cta: 'Select Plan',
    ctaLink: '#',
    recommended: false,
  },
  {
    id: 'executive',
    name: 'Executive',
    price: '$99',
    period: '/month',
    badge: '50% off 1st month!',
    features: ['Priority scheduling', 'Advanced analytics', 'Daily drills'],
    cta: 'Select Plan',
    ctaLink: '#',
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    features: ['Unlimited sessions', 'Dedicated support', 'Custom curriculum'],
    cta: 'Contact Sales',
    ctaLink: '#',
    recommended: false,
  },
];

const FAQ_ITEMS = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes, you can upgrade or downgrade your plan at any time from your account settings.',
  },
  {
    q: 'Is there a free trial?',
    a: 'We offer a 7-day demo period for our Founder tier to get you started.',
  },
];

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function ExpertsPage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#0f0f12', color: '#f0f0f0' }}
    >
      <header className="w-full flex items-center justify-between px-6 md:px-12 py-4 border-b border-[#2a2a2e]">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <span key={i} className="w-2 h-2 rounded-full" style={{ background: '#C4A84B' }} />
            ))}
          </span>
          <span className="font-semibold text-xl tracking-tight text-white">GoldenEggs</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/experts" className="text-[#9ca3af] hover:text-white transition">Plans</Link>
          <Link href="#" className="text-[#9ca3af] hover:text-white transition">Success Stories</Link>
          <Link href="#" className="text-[#9ca3af] hover:text-white transition">About</Link>
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg font-medium bg-[#1f1f23] text-white border border-[#3a3a40] hover:border-[#C4A84B] transition"
          >
            Sign In
          </Link>
        </nav>
      </header>

      <main className="flex-1 px-6 md:px-12 py-12 md:py-16 max-w-5xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-2">
          Choose Your Growth Path
        </h1>
        <p className="text-center text-[#9ca3af] text-lg mb-10">
          Invest in your leadership journey with our tailored tiers designed for every stage of your career.
        </p>

        <div
          className="rounded-xl p-5 mb-12 border border-[#2a2a2e] flex flex-col sm:flex-row sm:items-center gap-4"
          style={{ background: '#1a1a1e' }}
        >
          <div className="flex items-start gap-3 flex-1">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: '#2a2a2e' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4A84B" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Coach Aria&apos;s Recommendation</p>
              <p className="text-[#9ca3af] text-sm">
                &quot;Based on our session, the Executive tier will help you master those leadership presentations fastest. It includes the daily drills we discussed.&quot;
              </p>
            </div>
          </div>
          <Link
            href="#executive"
            className="text-sm font-medium whitespace-nowrap"
            style={{ color: '#C4A84B' }}
          >
            View Why &#8594;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              id={plan.id === 'executive' ? 'executive' : undefined}
              className="rounded-xl p-6 flex flex-col border relative"
              style={{
                background: plan.recommended ? '#1f1f24' : '#1a1a1e',
                borderColor: plan.recommended ? '#C4A84B' : '#2a2a2e',
              }}
            >
              {plan.recommended && (
                <div
                  className="absolute top-0 left-0 right-0 rounded-t-xl py-1.5 text-center text-xs font-semibold uppercase tracking-wide"
                  style={{ background: '#C4A84B', color: '#000' }}
                >
                  Recommended
                </div>
              )}
              <div className={plan.recommended ? 'pt-10' : ''}>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-white">{plan.price}</span>
                  <span className="text-[#9ca3af]">{plan.period}</span>
                  {plan.badge && (
                    <p className="text-sm mt-1" style={{ color: '#C4A84B' }}>{plan.badge}</p>
                  )}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-[#d1d5db]" style={{ color: '#d1d5db' }}>
                      <span style={{ color: '#C4A84B' }}><CheckIcon /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.ctaLink}
                  className="block w-full py-3 rounded-lg text-center font-semibold text-sm transition"
                  style={
                    plan.recommended
                      ? { background: '#C4A84B', color: '#000' }
                      : { background: '#2a2a2e', color: '#fff', border: '1px solid #3a3a40' }
                  }
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <h2 id="faq" className="text-2xl font-bold text-center text-white mb-8">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {FAQ_ITEMS.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl p-6 border border-[#2a2a2e]"
              style={{ background: '#1a1a1e' }}
            >
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-[#9ca3af] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#2a2a2e] py-8 px-6 md:px-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs uppercase tracking-wide text-[#6b7280]">Trusted by leading founders</p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#9ca3af]">
            <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="#faq" className="hover:text-white transition">FAQ</Link>
            <Link href="#" className="hover:text-white transition">Support</Link>
          </div>
        </div>
        <div className="max-w-5xl mx-auto mt-4 pt-4 border-t border-[#2a2a2e] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-[#6b7280] text-center sm:text-left">
            © 2024 Golden Eggs Coaching. All rights reserved.
          </p>
          <div className="flex justify-center sm:justify-end gap-3">
            <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full border border-[#3a3a40] flex items-center justify-center text-[#9ca3af] hover:text-white hover:border-[#C4A84B] transition">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full border border-[#3a3a40] flex items-center justify-center text-[#9ca3af] hover:text-white hover:border-[#C4A84B] transition">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

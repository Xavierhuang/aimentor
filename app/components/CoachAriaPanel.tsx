'use client';

import React, { useRef } from 'react';
import { EmailSignupModal } from './email-signup-modal';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

const COACH_ARIA_SUBTITLE = 'Launching & GTM Strategy • Serial Entrepreneur';
const SAMPLE_MESSAGES: Message[] = [
  { id: '1', text: 'Tell me — what situation makes you feel most nervous when speaking? Don\'t overthink it.', sender: 'ai', timestamp: new Date() },
  { id: '2', text: 'Presenting to leadership. My voice goes flat.', sender: 'user', timestamp: new Date() },
  { id: '3', text: 'That\'s extremely common, and very fixable. Let\'s work on your vocal anchoring technique.', sender: 'ai', timestamp: new Date() },
];

const COACH_TABS = ['ARIA', 'MARCO', 'SASHA', 'LENA'];

export function CoachAriaPanel() {
  const [activeCoach, setActiveCoach] = React.useState('ARIA');
  const [showEmailSignup, setShowEmailSignup] = React.useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col h-full min-h-[520px]" style={{ background: 'var(--background-right)' }}>
      {/* Coach header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--chat-coach-bg)]">
        <div className="relative flex-shrink-0">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
            style={{ background: 'var(--accent-gold)' }}
          >
            A
          </div>
          <span
            className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[var(--background-right)]"
            style={{ background: 'var(--accent-green)' }}
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-[var(--text-dark)]">Coach Aria</h3>
          <p className="text-sm truncate" style={{ color: 'var(--text-muted)' }}>
            {COACH_ARIA_SUBTITLE}
          </p>
        </div>
      </div>

      {/* Chat messages */}
      <div
        className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
        style={{ background: 'var(--background-right)', scrollBehavior: 'smooth' }}
      >
        {SAMPLE_MESSAGES.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className="max-w-[85%] rounded-xl px-4 py-2.5 text-sm"
              style={
                msg.sender === 'user'
                  ? {
                      background: 'var(--chat-user-bg)',
                      color: '#fff',
                      borderRight: '3px solid var(--chat-user-accent)',
                    }
                  : {
                      background: 'var(--chat-coach-bg)',
                      color: 'var(--text-dark)',
                    }
              }
            >
              <p className="whitespace-pre-wrap break-words">{msg.text}</p>
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1">
          <div className="flex items-end gap-0.5 h-5">
            {[4, 7, 5, 9, 6, 8, 5, 7].map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full animate-pulse"
                style={{
                  height: `${h * 2}px`,
                  background: 'var(--text-muted)',
                }}
              />
            ))}
          </div>
          <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Listening...
          </span>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* User tabs */}
      <div className="flex gap-2 px-4 py-3 flex-wrap">
        {COACH_TABS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setActiveCoach(name)}
            className="px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wide transition-colors"
            style={
              activeCoach === name
                ? { background: 'var(--text-dark)', color: '#fff' }
                : { background: 'transparent', color: 'var(--text-muted)', border: '1px solid #ccc' }
            }
          >
            {name}
          </button>
        ))}
      </div>

      {/* Book titles */}
      <div className="px-4 pb-4">
        <h4
          className="text-sm font-semibold mb-2"
          style={{ color: 'var(--accent-gold)' }}
        >
          Consider these book titles:
        </h4>
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 flex-1 rounded-md bg-[var(--text-dark)]"
              style={{ minWidth: 60 }}
            />
          ))}
        </div>
      </div>

      <EmailSignupModal
        isOpen={showEmailSignup}
        onClose={() => setShowEmailSignup(false)}
        onSubmit={async (email: string, _password: string) => {
          const res = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
          });
          if (!res.ok) throw new Error('Failed to subscribe');
        }}
      />
    </div>
  );
}

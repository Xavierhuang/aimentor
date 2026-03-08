'use client';

import React, { useCallback, useState, useRef, useEffect } from 'react';
import { useConversation } from '@11labs/react';
import { EmailSignupModal } from './email-signup-modal';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

const QUICK_REPLIES = ['Voice goes flat', 'Mind goes blank', 'I rush through it'];

export function EntrepreneurConversation() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [textInput, setTextInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showEmailSignup, setShowEmailSignup] = useState(false);

  const conversation = useConversation({
    onConnect: () => setError(null),
    onDisconnect: () => {},
    onMessage: (message) => {
      const text = typeof message.message === 'string' ? message.message : null;
      if (!text) return;
      if (message.source === 'user') {
        addMessage(text, 'user');
      } else {
        setIsTyping(false);
        addMessage(text, 'ai');
      }
    },
    onError: (err: unknown) => {
      const raw = typeof err === 'string' ? err : (err && typeof err === 'object' && 'message' in err ? String((err as Error).message) : String(err));
      const isPatternError = /expected pattern|did not match/i.test(raw);
      const errorMsg = isPatternError
        ? 'Connection format error. If this persists, check your ElevenLabs agent ID and that the signed URL is valid.'
        : `Connection error: ${raw}`;
      setError(errorMsg);
      setIsTyping(false);
    },
  });

  const { sendUserMessage } = conversation;

  const addMessage = (text: string, sender: 'user' | 'ai') => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text, sender, timestamp: new Date() },
    ]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const startConversation = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      setMessages([]);
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        setError('Microphone access is required. Please allow and try again.');
        setIsLoading(false);
        return;
      }
      const response = await fetch('/api/entrepreneur-agent');
      const data = await response.json();
      if (!data.success || !data.signedUrl) {
        setError(data.error || 'Failed to connect');
        setIsLoading(false);
        return;
      }
      await conversation.startSession({ signedUrl: data.signedUrl });
      setIsLoading(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to start');
      setIsLoading(false);
    }
  }, [conversation]);

  const stopConversation = useCallback(async () => {
    try {
      await conversation.endSession();
      setShowEmailSignup(true);
    } catch {
      // ignore
    }
  }, [conversation]);

  const sendTextMessage = useCallback(
    async (text?: string) => {
      const toSend = (text || textInput).trim();
      if (!toSend || isSending) return;
      if (conversation.status === 'connected') {
        addMessage(toSend, 'user');
        setTextInput('');
        setIsTyping(true);
        try {
          sendUserMessage(toSend);
        } catch (e) {
          setError(e instanceof Error ? e.message : 'Failed to send');
          setIsTyping(false);
        }
        return;
      }
      try {
        setIsSending(true);
        addMessage(toSend, 'user');
        setTextInput('');
        const chatHistory = messages.map((msg) => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text,
        }));
        chatHistory.push({ role: 'user', content: toSend });
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: chatHistory }),
        });
        const data = await response.json();
        if (!response.ok || !data.text) throw new Error(data.error || 'Failed to get response');
        addMessage(data.text, 'ai');
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to send');
      } finally {
        setIsSending(false);
      }
    },
    [textInput, conversation.status, isSending, messages, sendUserMessage]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendTextMessage();
    }
  };

  const showQuickReplies = messages.length >= 2 && messages[messages.length - 1].sender === 'ai' && !isTyping;

  return (
    <div className="flex flex-col h-full min-h-0" style={{ background: 'var(--session-bg)' }}>
      {error && (
        <div className="mx-4 mt-2 px-3 py-2 rounded-lg text-sm text-red-400 bg-red-900/30 border border-red-800">
          {error}
        </div>
      )}

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4 space-y-4" style={{ scrollBehavior: 'smooth' }}>
        {messages.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-lg mb-6" style={{ color: 'var(--session-text-muted)' }}>
              Welcome to your 2-minute demo. Click below to start with Coach Aria.
            </p>
            <button
              type="button"
              onClick={startConversation}
              disabled={isLoading}
              className="px-8 py-4 rounded-lg font-semibold disabled:opacity-50"
              style={{ background: 'var(--session-accent)', color: '#000' }}
            >
              {isLoading ? 'Connecting...' : 'Start 2-Min Session'}
            </button>
            {conversation.status === 'connected' && (
              <button
                type="button"
                onClick={stopConversation}
                className="mt-3 text-sm underline"
                style={{ color: 'var(--session-text-muted)' }}
              >
                End session
              </button>
            )}
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.sender === 'ai' ? (
              <div className="max-w-[85%] rounded-lg pl-3 pr-4 py-3 flex gap-2" style={{ background: 'var(--session-surface)' }}>
                <span className="w-1 rounded-full flex-shrink-0" style={{ background: 'var(--session-accent)' }} />
                <div>
                  <p className="text-xs font-semibold uppercase mb-1" style={{ color: 'var(--session-accent)' }}>Coach Aria</p>
                  <p className="whitespace-pre-wrap break-words text-sm" style={{ color: 'var(--session-text)' }}>{msg.text}</p>
                </div>
              </div>
            ) : (
              <div className="max-w-[85%] rounded-lg px-4 py-3" style={{ background: 'var(--session-accent)', color: '#000' }}>
                <p className="text-xs font-semibold uppercase mb-1 opacity-80">You</p>
                <p className="whitespace-pre-wrap break-words text-sm">{msg.text}</p>
              </div>
            )}
          </div>
        ))}

        {showQuickReplies && (
          <div className="flex flex-wrap gap-2">
            {QUICK_REPLIES.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => sendTextMessage(label)}
                className="px-4 py-2 rounded-full text-sm font-medium border"
                style={{ background: 'var(--session-surface)', color: 'var(--session-text)', borderColor: 'var(--session-border)' }}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {isTyping && (
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: 'var(--session-accent)', animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <span className="text-sm" style={{ color: 'var(--session-text-muted)' }}>Coach Aria is typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Bottom input bar */}
      <div
        className="flex items-center gap-2 p-4 border-t"
        style={{ background: 'var(--session-surface)', borderColor: 'var(--session-border)' }}
      >
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your response..."
          className="flex-1 px-4 py-3 rounded-lg text-sm bg-transparent border outline-none focus:ring-2 focus:ring-offset-0 focus:ring-offset-[var(--session-surface)]"
          style={{ color: 'var(--session-text)', borderColor: 'var(--session-input-border)', background: 'var(--session-bg)' }}
        />
        <button
          type="button"
          aria-label="Microphone"
          className="p-3 rounded-lg border"
          style={{ borderColor: 'var(--session-border)', color: 'var(--session-text-muted)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => sendTextMessage()}
          aria-label="Send"
          className="p-3 rounded-full flex-shrink-0"
          style={{ background: 'var(--session-accent)', color: '#000' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>

      <EmailSignupModal
        isOpen={showEmailSignup}
        onClose={() => setShowEmailSignup(false)}
        onSubmit={async (email: string, _password: string) => {
          const res = await fetch('/api/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: '' }),
          });
          if (!res.ok) throw new Error('Failed to subscribe');
        }}
      />
    </div>
  );
}

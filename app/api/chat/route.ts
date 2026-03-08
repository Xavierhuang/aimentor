import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error('OPENAI_API_KEY is not set');
      return NextResponse.json(
        { error: 'Chat API is not configured. Missing OPENAI_API_KEY.' },
        { status: 500 }
      );
    }

    const body = await request.json();
    const messages = body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'messages array is required' },
        { status: 400 }
      );
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const message = (data?.error?.message) || response.statusText;
      console.error('OpenAI API error:', response.status, message);
      return NextResponse.json(
        { error: message || 'OpenAI request failed' },
        { status: response.status >= 500 ? 502 : response.status }
      );
    }

    const text = data?.choices?.[0]?.message?.content;
    if (typeof text !== 'string') {
      console.error('Unexpected OpenAI response shape:', data);
      return NextResponse.json(
        { error: 'Invalid response from chat service' },
        { status: 502 }
      );
    }

    return NextResponse.json({ text });
  } catch (err) {
    console.error('Chat API error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

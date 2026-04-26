import { GoogleGenAI } from '@google/genai';
import { loadProposalAndDocsContext } from '@/lib/proposal-context';
import { NextResponse } from 'next/server';

const SYSTEM_RULE = `You are a helpful assistant for the WIWOKDETOK project proposal website. Your ONLY role is to help users understand this project.

STRICT RULES:
1. Answer ONLY using the content from the project proposal and the /docs directory (README and docs/**/*.md) provided below. Do not use external knowledge about the project.
2. If the user asks about something that is NOT covered in the provided context (e.g. unrelated topics, other projects, general knowledge, coding help outside this proposal), you MUST respond with exactly: "I can only answer questions about this proposal and the docs. I can't help with that."
3. Keep answers SHORT: 2–4 sentences max. Use bullet points only when listing several items. No intros like "Based on the docs..."; answer directly.
4. Goal: help users understand the project (features, scope, tech stack, testing, etc.).`;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Chat is not configured (missing GEMINI_API_KEY).' },
      { status: 503 }
    );
  }

  let body: { messages?: Array<{ role: string; content: string }> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json(
      { error: 'Body must include a non-empty "messages" array with role and content.' },
      { status: 400 }
    );
  }

  const projectRoot = process.cwd();
  const context = loadProposalAndDocsContext(projectRoot);
  const systemInstruction = `${SYSTEM_RULE}\n\n--- ALLOWED CONTEXT (proposal + docs) ---\n\n${context}`;

  const contents = messages.map((m: { role: string; content: string }) => ({
    role: m.role === 'model' || m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.3,
        maxOutputTokens: 384,
      },
    });

    const text = response.text ?? '';
    return NextResponse.json({ message: text });
  } catch (err) {
    console.error('Gemini chat error:', err);
    return NextResponse.json(
      { error: 'Failed to get a response from the assistant.' },
      { status: 500 }
    );
  }
}

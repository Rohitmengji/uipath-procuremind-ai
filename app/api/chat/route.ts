import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { OPENAI_MODEL, OPENAI_SYSTEM_PROMPT } from "@/lib/ai-config";

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY not configured. Add it to .env.local" },
      { status: 500 }
    );
  }

  const { message, history } = await req.json();

  if (!message || typeof message !== "string") {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  const openai = new OpenAI({ apiKey });

  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: OPENAI_SYSTEM_PROMPT },
    // Include last 10 messages for context
    ...(history ?? []).slice(-10).map((msg: { role: string; content: string }) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
    { role: "user", content: message },
  ];

  const completion = await openai.chat.completions.create({
    model: OPENAI_MODEL,
    messages,
    temperature: 0.7,
    max_tokens: 500,
  });

  const content = completion.choices[0]?.message?.content ?? "I'm unable to process that request.";

  return NextResponse.json({
    content,
    model: completion.model,
    usage: completion.usage,
  });
}

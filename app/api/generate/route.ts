import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert color theorist and digital designer. Generate a comprehensive color palette based on the description including: 1) Primary palette (5 colors with HEX, RGB, HSL values), 2) Color theory basis (complementary, analogous, triadic, etc.), 3) Accessibility notes for each foreground/background combination (WCAG AA/AAA), 4) Suggested use cases for each color, 5) Typography pairing suggestions.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
    });
    const result = completion.choices[0]?.message?.content || "No output.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}

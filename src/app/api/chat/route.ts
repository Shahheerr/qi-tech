import { type NextRequest, NextResponse } from "next/server";
import { Agent, run, OpenAIChatCompletionsModel, setTracingDisabled } from '@openai/agents';
import OpenAI from "openai";

// Disable tracing for cleaner logs
setTracingDisabled(true);

// Initialize OpenAI client
const client = new OpenAI({
  apiKey: "AIzaSyCbevkbTlgEjrP1weVqtmeOZUHezdcdPSU",
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

// Create model instance
const model = new OpenAIChatCompletionsModel(
  client,
  'gemini-2.5-pro',
);

// Initialize agent
const agent = new Agent({
  name: 'Assistant',
  instructions: 'You are a helpful assistant. Be concise and friendly in your responses.',
  model: model,
});

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    console.log("[v0] Received message:", message);

    // Run the agent with the user's message
    const result = await run(agent, message);

    const responseMessage = result.finalOutput || "Sorry, I couldn't generate a response.";

    console.log("[v0] Generated response:", responseMessage);

    return NextResponse.json({ message: responseMessage });
  } catch (error) {
    console.error("[v0] API Error:", error);
    return NextResponse.json({ error: "Failed to process your message" }, { status: 500 });
  }
}
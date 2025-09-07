import { Agent, run, OpenAIChatCompletionsModel, setTracingDisabled } from "@openai/agents"
import OpenAI from "openai"

setTracingDisabled(true) // Disable tracing

const gemini_api_key = "AIzaSyCbevkbTlgEjrP1weVqtmeOZUHezdcdPSU" // Replace with your OpenAI API key

const external_client = new OpenAI({
  apiKey: gemini_api_key,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
})

const model = new OpenAIChatCompletionsModel(external_client, "gemini-2.5-pro")

const agent = new Agent({
  name: "Assistant",
  instructions: "You are a helpful assistant",
  model: model,
})

async function main() {
  const result = await run(agent, "what is the weather in New York?")
  console.log(result.finalOutput)
}

main()

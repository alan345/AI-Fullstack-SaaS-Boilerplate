import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const streamOpenAI = async function* (question: string): AsyncGenerator<string> {
  const stream = await openai.chat.completions.create({
    model: "gpt-6-luna",
    messages: [{ role: "user", content: question }],
    stream: true,
  })

  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content
    if (typeof content === "string" && content) {
      yield content
    }
  }
}

import OpenAI from 'openai'
import type { ChatCompletionMessage } from 'openai/resources/chat/completions'

interface ChatApiResponse {
  result?: ChatCompletionMessage
  error?: boolean
  message?: string
}

export default defineEventHandler(async (event): Promise<ChatApiResponse> => {
  const body = await readBody(event)

  const config = useRuntimeConfig()

  const openai = new OpenAI({
    apiKey: config.openaiKey
  })

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: body.messages
    })

    return {
      result: response.choices[0]?.message
    }
  } catch (error: any) {
    return {
      error: true,
      message: error.message
    }
  }
})

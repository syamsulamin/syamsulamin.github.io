import { defineStore } from 'pinia'

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatResponse {
  result?: Message
  error?: boolean
  message?: string
}

export const useChatStore = defineStore('chat', () => {
  const messages = ref<Message[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const sendMessage = async (text: string) => {
    if (!text.trim()) return

    // reset error
    error.value = null

    messages.value.push({
      role: 'user',
      content: text
    })

    loading.value = true

    try {
      const res = await $fetch<ChatResponse>('/api/chat', {
        method: 'POST',
        body: {
          messages: messages.value
        }
      })

      // 🚨 HANDLE ERROR RESPONSE API
      if (res?.error) {
        error.value = res.message || 'Terjadi kesalahan'

        // optional: tampilkan sebagai chat bubble
        messages.value.push({
          role: 'assistant',
          content: `⚠️ Error: ${error.value}`
        })

        return
      }

      if (res?.result) {
        messages.value.push(res.result)
      }
    } catch (err: any) {
      error.value = err?.message || 'Network error'

      messages.value.push({
        role: 'assistant',
        content: `⚠️ ${error.value}`
      })
    } finally {
      loading.value = false
    }
  }

  return {
    messages,
    loading,
    error,
    sendMessage
  }
})

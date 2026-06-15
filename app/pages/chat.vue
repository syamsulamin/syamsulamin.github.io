<template>
  <div class="flex flex-col h-screen max-w-2xl mx-auto p-4">
    <div class="flex-1 overflow-y-auto space-y-3">
      <div
        v-for="(msg, i) in chat.messages"
        :key="i"
        :class="[
          'p-3 rounded-lg max-w-[80%]',
          msg.role === 'user'
            ? 'bg-blue-500 text-white ml-auto'
            : ''
        ]"
      >
        {{ msg.content }}
      </div>
    </div>

    <div
      v-if="chat.error"
      class="mb-2 text-red-500 text-sm"
    >
      {{ chat.error }}
    </div>

    <form
      class="mt-4 flex gap-2"
      @submit.prevent="handleSend"
    >
      <UInput
        v-model="input"
        :disabled="chat.loading"
        placeholder="Tulis pesan..."
        class="flex-1"
        size="lg"
      />
      <UButton
        :disabled="chat.loading"
        size="lg"
      >
        {{ chat.loading ? '...' : 'Kirim' }}
      </UButton>
    </form>
  </div>
</template>

<script setup lang="ts">
import { useChatStore } from '~/stores/chat'

const chat = useChatStore()
const input = ref('')

const handleSend = async () => {
  await chat.sendMessage(input.value)
  input.value = ''
}
</script>

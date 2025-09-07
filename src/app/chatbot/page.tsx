"use client"

import { useState } from "react"
import { Chat } from "@/components/chat"
import { callChatAPI } from "@/lib/api"
import type { Message } from "@/lib/types"

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [conversationId, setConversationId] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (content: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    const data = await callChatAPI(content, conversationId)
    if (!data) return

    if (!conversationId) setConversationId(data.conversation_id)

    data.messages.forEach((m: any) => {
      const botMsg: Message = {
        id: Date.now().toString() + "-bot",
        content: m.content,
        role: "assistant",
        agent: m.agent,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
    })

    setIsLoading(false)
  }

  return (
    <main className="flex h-screen bg-gray-100 p-4">
      <Chat
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
    </main>
  )
}

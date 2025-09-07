"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Send, X, Loader2 } from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    console.log("[v0] User input:", inputValue)

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentInput = inputValue
    setInputValue("")
    setIsLoading(true)

    try {
      console.log("[v0] Sending to API:", currentInput)

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: currentInput }),
      })

      if (!response.ok) {
        throw new Error("Failed to get response from API")
      }

      const data = await response.json()
      console.log("[v0] API response:", data.message)

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.message || "Sorry, I could not process your request.",
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
      console.log("[v0] Bot message added to chat")
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, there was an error processing your message. Please try again.",
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 bg-primary hover:bg-primary/90 glassmorphic neon-glow btn-glow-blue border border-primary/30"
          size="icon"
        >
          <MessageCircle className="h-7 w-7" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] shadow-2xl z-50 flex flex-col glassmorphic border-primary/30 neon-glow cyber-grid">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 border-b border-primary/20">
            <CardTitle
              className="text-lg font-bold uppercase tracking-wider text-white"
              style={{ fontFamily: "var(--font-orbitron)" }}
            >
              AI Assistant
            </CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 hover:bg-primary/20 hover:text-primary transition-all duration-200 btn-glow-blue"
            >
              <X className="h-4 w-4" />
            </Button>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <ScrollArea className="flex-1 px-4">
              <div className="space-y-4 pb-4">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    <div className="relative">
                      <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50 text-primary" />
                      <div className="absolute inset-0 h-12 w-12 mx-auto mb-4 bg-primary/20 rounded-full blur-xl"></div>
                    </div>
                    <p className="text-white/70" style={{ fontFamily: "var(--font-rajdhani)" }}>
                      Initialize conversation protocol
                    </p>
                  </div>
                )}

                {messages.map((message) => (
                  <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 text-sm transition-all duration-200 ${
                        message.isUser
                          ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg border border-primary/30 neon-glow"
                          : "glassmorphic text-white border border-white/10 shadow-lg"
                      }`}
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {message.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="glassmorphic text-primary rounded-lg px-4 py-3 text-sm flex items-center gap-3 border border-primary/30 neon-glow">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      <span style={{ fontFamily: "var(--font-rajdhani)" }} className="tracking-wider">
                        Processing...
                      </span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="border-t border-primary/20 p-4 glassmorphic">
              <div className="flex gap-3">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter command..."
                  disabled={isLoading}
                  className="flex-1 bg-input border-primary/30 text-white placeholder:text-white/50 focus:border-primary focus:ring-primary/50 transition-all duration-200"
                  style={{ fontFamily: "var(--font-inter)" }}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  size="icon"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all duration-200 btn-glow-blue border border-primary/30"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

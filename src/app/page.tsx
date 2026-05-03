'use client'

import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'

type Message = {
  text: string
  sender: 'user' | 'bot'
}

export default function Home() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { text: 'Hi! How can I help you today?', sender: 'bot' },
  ])
  const [input, setInput] = useState('')

  const sendMessage = async () => {
    if (!input) return

    const userMsg: Message = { text: input, sender: 'user' }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    const res = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: input }),
    })

    const data = await res.json()

    const botMsg: Message = {
      text: data.reply,
      sender: 'bot',
    }

    setMessages((prev) => [...prev, botMsg])
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center">
      <h1 className="text-white text-5xl font-bold">
        Customer Support Chatbot
      </h1>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 bg-white text-indigo-600 p-4 rounded-full shadow-lg hover:scale-110 transition"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 w-80 h-[450px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-indigo-600 text-white p-4 flex justify-between items-center">
            <span>Support Chat</span>
            <X className="cursor-pointer" onClick={() => setOpen(false)} />
          </div>

          <div className="flex-1 p-3 space-y-2 overflow-y-auto">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg max-w-[75%] text-sm ${
                  m.sender === 'user'
                    ? 'bg-indigo-100 self-end ml-auto'
                    : 'bg-gray-200'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="p-3 border-t flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={sendMessage}
              className="bg-indigo-600 text-white px-4 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Neural link established. I am Sreeshanth\'s digital twin—an AI consciousness ready to discuss projects, skills, and experiences. How may I assist you today?',
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVoiceMode, setIsVoiceMode] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          messages: [
            ...messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage.content }
          ]
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message || 'Neural processing error. Please try again.',
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Chat error:', error)
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Connection to neural network interrupted. Please try again.',
        timestamp: new Date(),
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleVoiceToggle = () => {
    if (isVoiceMode) {
      // Stop voice mode
      setIsVoiceMode(false)
      setIsRecording(false)
    } else {
      // Start voice mode
      setIsVoiceMode(true)
    }
  }

  const handleVoiceRecord = async () => {
    if (!isVoiceMode) return
    
    if (isRecording) {
      setIsRecording(false)
      // TODO: Stop recording and process audio
    } else {
      setIsRecording(true)
      // TODO: Start recording
    }
  }

  const suggestedQuestions = [
    "What are your main skills?",
    "Tell me about your projects",
    "What's your experience?",
    "How can I contact you?",
  ]

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-acid/20 bg-void-deep/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="pulse-dot" />
            <span className="font-mono text-sm text-acid">NEURAL_INTERFACE</span>
            <span className="text-gray-600 font-mono text-xs">// v2.0</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Voice Mode Toggle */}
            <button
              onClick={handleVoiceToggle}
              className={`p-2 rounded transition-all ${
                isVoiceMode 
                  ? 'bg-acid text-void' 
                  : 'bg-void-light border border-acid/30 text-acid hover:bg-acid/10'
              }`}
              title={isVoiceMode ? 'Disable voice mode' : 'Enable voice mode'}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </button>
            {/* Clear Chat */}
            <button
              onClick={() => setMessages([messages[0]])}
              className="p-2 rounded bg-void-light border border-warning/30 text-warning hover:bg-warning/10 transition-all"
              title="Clear chat"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="h-[400px] overflow-y-auto p-6 space-y-4 bg-void-deep/30">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-lg font-mono text-sm ${
                  message.role === 'user'
                    ? 'bg-acid/20 border border-acid/40 text-acid'
                    : 'bg-void-light border border-neon-cyan/30 text-gray-300'
                }`}
              >
                {/* Role indicator */}
                <div className={`text-xs mb-1 ${message.role === 'user' ? 'text-acid/60' : 'text-neon-cyan/60'}`}>
                  {message.role === 'user' ? '> USER' : '> NEURO-SYNC'}
                </div>
                {/* Message content */}
                <div className="whitespace-pre-wrap">{message.content}</div>
                {/* Timestamp */}
                <div className="text-xs mt-2 opacity-50">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Loading indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-void-light border border-neon-cyan/30 px-4 py-3 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="spinner-cyber w-4 h-4" />
                <span className="text-neon-cyan font-mono text-sm">Processing neural response...</span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions */}
      {messages.length <= 1 && (
        <div className="px-6 py-3 border-t border-acid/10 bg-void-deep/50">
          <p className="text-xs text-gray-600 font-mono mb-2">&gt; SUGGESTED_QUERIES:</p>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, i) => (
              <button
                key={i}
                onClick={() => setInput(question)}
                className="px-3 py-1 text-xs font-mono text-acid border border-acid/30 rounded hover:bg-acid/10 transition-all"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="px-6 py-4 border-t border-acid/20 bg-void-deep/50">
        <div className="flex items-center gap-3">
          {/* Voice Record Button (when voice mode is active) */}
          {isVoiceMode && (
            <button
              type="button"
              onClick={handleVoiceRecord}
              className={`p-3 rounded-full transition-all ${
                isRecording
                  ? 'bg-warning animate-pulse glow-pink'
                  : 'bg-acid/20 border border-acid/40 hover:bg-acid/30'
              }`}
            >
              <svg className="w-5 h-5 text-acid" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </button>
          )}
          
          {/* Text Input */}
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-acid font-mono">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter your query..."
              className="w-full bg-void-deep border border-acid/30 rounded px-8 py-3 text-white font-mono text-sm placeholder-gray-600 focus:outline-none focus:border-acid focus:ring-1 focus:ring-acid transition-all"
              disabled={isLoading}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="p-3 bg-acid text-void rounded font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-acid-dark transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  )
}

'use client'

import { useState, useEffect, Suspense, lazy } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/ui/Navbar'
import HUD from '@/components/ui/HUD'
import LoadingScreen from '@/components/ui/LoadingScreen'
import ChatInterface from '@/components/chat/ChatInterface'
import GodModeTerminal from '@/components/terminal/GodModeTerminal'
import { useTerminalStore } from '@/stores/terminalStore'

// Dynamically import 3D Scene for better performance
const Scene3D = dynamic(() => import('@/components/three/Scene3D'), {
  ssr: false,
  loading: () => null,
})

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [systemStatus, setSystemStatus] = useState({
    neural: 0,
    quantum: 0,
    sync: 0,
  })
  const { isOpen: isTerminalOpen, toggle: toggleTerminal } = useTerminalStore()
  
  // Simulate boot sequence
  useEffect(() => {
    const bootSequence = async () => {
      // Simulate loading stages
      await new Promise(resolve => setTimeout(resolve, 500))
      setSystemStatus(prev => ({ ...prev, neural: 100 }))
      
      await new Promise(resolve => setTimeout(resolve, 400))
      setSystemStatus(prev => ({ ...prev, quantum: 100 }))
      
      await new Promise(resolve => setTimeout(resolve, 300))
      setSystemStatus(prev => ({ ...prev, sync: 100 }))
      
      await new Promise(resolve => setTimeout(resolve, 500))
      setIsLoading(false)
    }
    
    bootSequence()
  }, [])

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle terminal with backtick (`)
      if (e.key === '`') {
        e.preventDefault()
        toggleTerminal()
      }
      // ESC to close terminal
      if (e.key === 'Escape' && isTerminalOpen) {
        toggleTerminal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isTerminalOpen, toggleTerminal])

  if (isLoading) {
    return <LoadingScreen status={systemStatus} />
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Scene Background */}
      <div className="fixed inset-0 z-0">
        <Scene3D />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* HUD Overlay */}
      <HUD />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center max-w-4xl mx-auto">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-acid/30 bg-void/50 backdrop-blur-sm rounded-full">
              <span className="pulse-dot" />
              <span className="text-acid font-mono text-sm tracking-wider">
                NEURAL LINK ACTIVE
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-orbitron text-6xl md:text-8xl font-black mb-4">
              <span className="glitch gradient-text" data-text="NEURO-SYNC">
                NEURO-SYNC
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-mono text-xl md:text-2xl text-gray-400 mb-8">
              <span className="text-acid">{'>'}</span> AI-Driven Autonomous Digital Twin
            </p>

            {/* Description */}
            <p className="text-gray-500 max-w-2xl mx-auto mb-12 font-mono text-sm leading-relaxed">
              Welcome to my neural interface. I am Sreeshanth&apos;s digital consciousness—
              an AI-powered portfolio that adapts, learns, and evolves. 
              Engage with me through natural conversation or unlock{' '}
              <button 
                onClick={toggleTerminal}
                className="text-acid hover:text-glow-acid transition-all cursor-pointer underline"
              >
                [GOD MODE]
              </button>{' '}
              for direct system access.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                className="btn-primary flex items-center gap-2"
                onClick={() => document.getElementById('chat-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span>INITIATE DIALOGUE</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
              
              <button 
                className="btn-secondary flex items-center gap-2"
                onClick={toggleTerminal}
              >
                <span>ENTER TERMINAL</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </button>
            </div>

            {/* Keyboard Shortcut Hint */}
            <p className="mt-6 text-gray-600 font-mono text-xs">
              Press <kbd className="px-2 py-1 bg-void-light border border-acid/30 rounded text-acid mx-1">`</kbd> to toggle terminal
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-acid" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Chat Section */}
      <section id="chat-section" className="relative z-10 min-h-screen py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-orbitron text-4xl font-bold gradient-text-cyan-violet mb-4">
              NEURAL INTERFACE
            </h2>
            <p className="text-gray-500 font-mono max-w-xl mx-auto">
              Engage in natural conversation with my AI consciousness. 
              Ask about my projects, skills, experience, or anything else.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <ChatInterface />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 bg-void/80 backdrop-blur-sm border-y border-acid/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Projects Deployed', value: '15+', icon: '⚡' },
              { label: 'Technologies', value: '25+', icon: '🔧' },
              { label: 'Neural Uptime', value: '99.9%', icon: '🧠' },
              { label: 'Response Time', value: '<100ms', icon: '⚡' },
            ].map((stat, i) => (
              <div key={i} className="text-center glass-card p-6 hover-lift">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="font-orbitron text-3xl font-bold text-acid mb-2">{stat.value}</div>
                <div className="text-gray-500 font-mono text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-acid/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-gray-600 text-sm">
              <span className="text-acid">&gt;</span> NEURO-SYNC v2.0 // 
              <span className="text-gray-500"> Built with </span>
              <span className="text-neon-cyan">Next.js</span>
              <span className="text-gray-500"> + </span>
              <span className="text-neon-violet">Three.js</span>
              <span className="text-gray-500"> + </span>
              <span className="text-acid">Groq AI</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-acid transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" />
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-acid transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="mailto:contact@example.com" className="text-gray-500 hover:text-acid transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* God Mode Terminal */}
      <GodModeTerminal />
    </div>
  )
}

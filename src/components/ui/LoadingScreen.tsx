'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface LoadingScreenProps {
  status?: {
    neural: number
    quantum: number
    sync: number
  }
}

const bootSequence = [
  { text: '[NEURO-SYNC] Initializing neural network...', delay: 0 },
  { text: '[MEMORY] Loading consciousness matrix...', delay: 300 },
  { text: '[QUANTUM] Establishing quantum coherence...', delay: 600 },
  { text: '[3D-ENGINE] Rendering holographic interface...', delay: 900 },
  { text: '[VOICE] Calibrating speech synthesis...', delay: 1200 },
  { text: '[RAG] Connecting to knowledge base...', delay: 1500 },
  { text: '[SYSTEM] All systems operational.', delay: 1800 },
  { text: '', delay: 2000 },
  { text: '> NEURAL LINK ESTABLISHED', delay: 2000 },
]

export default function LoadingScreen({ status }: LoadingScreenProps) {
  const [currentLines, setCurrentLines] = useState<string[]>([])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    bootSequence.forEach(({ text, delay }) => {
      setTimeout(() => {
        setCurrentLines(prev => [...prev, text])
        setProgress(Math.min((delay / 2000) * 100, 100))
      }, delay)
    })
  }, [])

  const overallProgress = status 
    ? Math.round((status.neural + status.quantum + status.sync) / 3) 
    : progress

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-void z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      
      {/* Scanlines */}
      <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.15),rgba(0,0,0,0.15)_1px,transparent_1px,transparent_2px)]" />

      {/* Content */}
      <div className="relative w-full max-w-2xl px-8">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-acid rounded-full animate-pulse" />
            <span className="font-mono text-acid text-sm tracking-widest">INITIALIZING</span>
          </div>
          
          <h1 className="font-orbitron text-5xl md:text-7xl font-black mb-2">
            <span className="gradient-text">NEURO-SYNC</span>
          </h1>
          <p className="text-gray-500 font-mono text-sm">AI-Driven Autonomous Digital Twin</p>
        </motion.div>

        {/* Boot sequence terminal */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 font-mono text-sm"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-acid/20">
            <div className="w-3 h-3 rounded-full bg-warning" />
            <div className="w-3 h-3 rounded-full bg-acid" />
            <div className="w-3 h-3 rounded-full bg-neon-cyan" />
            <span className="text-gray-500 ml-2">boot_sequence.sh</span>
          </div>
          
          {/* Terminal content */}
          <div className="space-y-1 min-h-[200px]">
            {currentLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`${
                  line.includes('NEURAL LINK') 
                    ? 'gradient-text font-bold text-lg mt-4' 
                    : line.includes('operational')
                      ? 'text-acid'
                      : 'text-gray-500'
                }`}
              >
                {line}
                {i === currentLines.length - 1 && line && (
                  <span className="terminal-cursor ml-1" />
                )}
              </motion.div>
            ))}
          </div>

          {/* System Status */}
          {status && (
            <div className="mt-4 pt-4 border-t border-acid/20 grid grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>NEURAL</span>
                  <span className="text-acid">{status.neural}%</span>
                </div>
                <div className="h-1 bg-void-deep rounded overflow-hidden">
                  <motion.div
                    className="h-full bg-acid"
                    initial={{ width: 0 }}
                    animate={{ width: `${status.neural}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>QUANTUM</span>
                  <span className="text-neon-cyan">{status.quantum}%</span>
                </div>
                <div className="h-1 bg-void-deep rounded overflow-hidden">
                  <motion.div
                    className="h-full bg-neon-cyan"
                    initial={{ width: 0 }}
                    animate={{ width: `${status.quantum}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>SYNC</span>
                  <span className="text-neon-violet">{status.sync}%</span>
                </div>
                <div className="h-1 bg-void-deep rounded overflow-hidden">
                  <motion.div
                    className="h-full bg-neon-violet"
                    initial={{ width: 0 }}
                    animate={{ width: `${status.sync}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Overall Progress bar */}
          <div className="mt-4 pt-4 border-t border-acid/20">
            <div className="flex justify-between text-xs text-gray-600 mb-2">
              <span>SYSTEM INITIALIZATION</span>
              <span className="text-acid">{Math.round(overallProgress)}%</span>
            </div>
            <div className="h-2 bg-void-deep rounded overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-acid via-neon-cyan to-neon-violet"
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 0.3 }}
              />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Loading message */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-gray-600 font-mono text-xs mt-6"
        >
          Establishing neural link with Sreeshanth&apos;s consciousness...
        </motion.p>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-acid/30" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-acid/30" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-acid/30" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-acid/30" />
    </motion.div>
  )
}

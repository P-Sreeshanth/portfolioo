'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function HUD() {
  const [time, setTime] = useState(new Date())
  const [fps, setFps] = useState(60)

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // Simple FPS counter
  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()
    
    const countFrames = () => {
      frameCount++
      const currentTime = performance.now()
      
      if (currentTime - lastTime >= 1000) {
        setFps(frameCount)
        frameCount = 0
        lastTime = currentTime
      }
      
      requestAnimationFrame(countFrames)
    }
    
    const animationId = requestAnimationFrame(countFrames)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <>
      {/* Top Left HUD */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="fixed top-24 left-6 z-30 pointer-events-none"
      >
        <div className="font-mono text-xs space-y-2">
          <HUDItem label="LOCAL" color="acid">
            {time.toLocaleTimeString('en-US', { hour12: false })}
          </HUDItem>
          <HUDItem label="FPS" color="neon-cyan">
            {fps}
          </HUDItem>
          <HUDItem label="MODEL" color="neon-violet">
            LLAMA-3.1-8B
          </HUDItem>
        </div>
      </motion.div>

      {/* Top Right HUD */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="fixed top-24 right-6 z-30 pointer-events-none"
      >
        <div className="font-mono text-xs space-y-2 text-right">
          <HUDItem label="STATUS" color="acid" right>
            ONLINE
          </HUDItem>
          <HUDItem label="RAG" color="neon-cyan" right>
            ACTIVE
          </HUDItem>
          <HUDItem label="VOICE" color="neon-violet" right>
            READY
          </HUDItem>
        </div>
      </motion.div>

      {/* Bottom Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
      >
        <div className="glass-card px-6 py-2 font-mono text-xs text-gray-500 flex items-center gap-4">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-acid animate-pulse" />
            <span className="text-acid">NEURO-SYNC</span>
          </span>
          <span className="text-acid/30">|</span>
          <span>
            Press <kbd className="px-1.5 py-0.5 bg-void-deep border border-acid/30 rounded text-acid">`</kbd> for terminal
          </span>
          <span className="text-acid/30">|</span>
          <span>Drag to orbit</span>
        </div>
      </motion.div>

      {/* Corner Brackets */}
      <div className="fixed top-20 left-4 w-8 h-8 border-l-2 border-t-2 border-acid/30 pointer-events-none z-20" />
      <div className="fixed top-20 right-4 w-8 h-8 border-r-2 border-t-2 border-acid/30 pointer-events-none z-20" />
      <div className="fixed bottom-20 left-4 w-8 h-8 border-l-2 border-b-2 border-acid/30 pointer-events-none z-20" />
      <div className="fixed bottom-20 right-4 w-8 h-8 border-r-2 border-b-2 border-acid/30 pointer-events-none z-20" />
    </>
  )
}

function HUDItem({ 
  label, 
  children,
  color = 'acid',
  right = false
}: { 
  label: string
  children: React.ReactNode
  color?: 'acid' | 'neon-cyan' | 'neon-violet' | 'warning'
  right?: boolean
}) {
  const colorClasses = {
    acid: 'text-acid',
    'neon-cyan': 'text-neon-cyan',
    'neon-violet': 'text-neon-violet',
    warning: 'text-warning',
  }

  return (
    <div className={`flex items-center gap-2 ${right ? 'flex-row-reverse' : ''}`}>
      <span className="text-gray-600">{label}:</span>
      <span className={colorClasses[color]}>{children}</span>
    </div>
  )
}
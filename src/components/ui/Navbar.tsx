'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTerminalStore } from '@/stores/terminalStore'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { toggle: toggleTerminal } = useTerminalStore()

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-40 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="glass-card px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-acid rounded flex items-center justify-center">
                <span className="text-void font-orbitron font-black text-lg">N</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-orbitron font-bold text-lg text-acid">
                  NEURO-SYNC
                </h1>
                <p className="text-xs text-gray-500 font-mono">v2.0 // Digital Twin</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <NavLink href="#chat-section">Neural Interface</NavLink>
              <NavLink href="#">Projects</NavLink>
              <NavLink href="#">Skills</NavLink>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Terminal Toggle Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTerminal}
                className="flex items-center gap-2 bg-void-light border border-acid/50 text-acid px-4 py-2 rounded font-mono text-sm font-semibold hover:bg-acid hover:text-void transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="hidden sm:inline">Terminal</span>
              </motion.button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-acid hover:text-white"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pt-4 border-t border-acid/20"
            >
              <div className="flex flex-col gap-3">
                <MobileNavLink href="#chat-section" onClick={() => setMobileMenuOpen(false)}>Neural Interface</MobileNavLink>
                <MobileNavLink href="#" onClick={() => setMobileMenuOpen(false)}>Projects</MobileNavLink>
                <MobileNavLink href="#" onClick={() => setMobileMenuOpen(false)}>Skills</MobileNavLink>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="text-gray-400 hover:text-acid font-mono text-sm transition-colors relative group"
    >
      <span className="text-acid mr-1 opacity-0 group-hover:opacity-100 transition-opacity">&gt;</span>
      {children}
    </a>
  )
}

function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-gray-400 hover:text-acid font-mono text-sm transition-colors py-2"
    >
      <span className="text-acid mr-2">&gt;</span>
      {children}
    </a>
  )
}
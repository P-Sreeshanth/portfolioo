'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Terminal } from 'lucide-react';
import { useTerminalStore, terminalActions } from '@/stores/terminalStore';
import { PERSONA } from '@/config/persona';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system' | 'ascii';
  content: string;
}

const ASCII_LOGO = `
███████╗██████╗ ███████╗███████╗███████╗██╗  ██╗ █████╗ ███╗   ██╗████████╗██╗  ██╗
██╔════╝██╔══██╗██╔════╝██╔════╝██╔════╝██║  ██║██╔══██╗████╗  ██║╚══██╔══╝██║  ██║
███████╗██████╔╝█████╗  █████╗  ███████╗███████║███████║██╔██╗ ██║   ██║   ███████║
╚════██║██╔══██╗██╔══╝  ██╔══╝  ╚════██║██╔══██║██╔══██║██║╚██╗██║   ██║   ██╔══██║
███████║██║  ██║███████╗███████╗███████║██║  ██║██║  ██║██║ ╚████║   ██║   ██║  ██║
╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝
`;

const HELP_TEXT = `
Available commands:
  help              - Show this help message
  about             - About ${PERSONA.name}
  skills            - List technical skills
  projects          - Show projects
  contact           - Contact information
  resume            - View resume
  cat resume.txt    - Display resume content
  sudo hire --user  - Send hire request
  run diagnostics   - System diagnostics
  neofetch          - System information
  matrix            - Enter the matrix
  clear             - Clear terminal
  exit              - Close terminal
`;

const DIAGNOSTICS_SEQUENCE = [
  '[BOOT] Initializing Sreeshanth portfolio...',
  '[MEMORY] Allocating resources... 16GB OK',
  '[CPU] Multi-core inference engine... ONLINE',
  '[GPU] WebGL renderer... ACTIVE',
  '[NETWORK] API connections... ESTABLISHED',
  '[RAG] Vector database... CONNECTED',
  '[LLM] Groq Llama 3.3 70B... LOADED',
  '[TTS] Speech synthesis... READY',
  '[STT] Whisper transcription... READY',
  '[3D] Three.js scene... RENDERED',
  '',
  '╔══════════════════════════════════════╗',
  '║   ALL SYSTEMS OPERATIONAL            ║',
  '║   STATUS: READY FOR INTERACTION      ║',
  '╚══════════════════════════════════════╝',
];

export default function GodModeTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'ascii', content: ASCII_LOGO },
    { type: 'system', content: `Sreeshanth Terminal v1.0 | Type 'help' for commands` },
    { type: 'system', content: '' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const { close } = useTerminalStore();

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [lines]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addLine = (type: TerminalLine['type'], content: string) => {
    setLines(prev => [...prev, { type, content }]);
  };

  const addLines = (newLines: TerminalLine[]) => {
    setLines(prev => [...prev, ...newLines]);
  };

  const processCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const args = trimmedCmd.split(' ');
    const command = args[0];

    addLine('input', `> ${cmd}`);

    switch (command) {
      case 'help':
        addLine('output', HELP_TEXT);
        break;

      case 'about':
        addLine('output', `
╔══════════════════════════════════════════════════════════════╗
║  ${PERSONA.name}
║  ${PERSONA.title}
╠══════════════════════════════════════════════════════════════╣
║  A passionate developer focused on AI/ML and full-stack
║  development. Building the future one commit at a time.
║  
║  Education: ${PERSONA.education.degree}
║  Focus: ${PERSONA.education.focus}
╚══════════════════════════════════════════════════════════════╝
`);
        break;

      case 'skills':
        addLine('output', `
┌─────────────────────────────────────────────────────────────┐
│ TECHNICAL SKILLS                                            │
├─────────────────────────────────────────────────────────────┤
│ Languages:  ${PERSONA.skills.languages.join(', ')}
│ Frontend:   ${PERSONA.skills.frontend.join(', ')}
│ Backend:    ${PERSONA.skills.backend.join(', ')}
│ AI/ML:      ${PERSONA.skills.ai_ml.join(', ')}
│ Databases:  ${PERSONA.skills.databases.join(', ')}
│ Tools:      ${PERSONA.skills.tools.join(', ')}
└─────────────────────────────────────────────────────────────┘
`);
        break;

      case 'projects':
        let projectOutput = '\n┌─ PROJECTS ─────────────────────────────────────────────────┐\n';
        PERSONA.projects.forEach((p, i) => {
          projectOutput += `│ ${i + 1}. ${p.name}\n`;
          projectOutput += `│    ${p.description}\n`;
          projectOutput += `│    Tech: ${p.tech.join(', ')}\n│\n`;
        });
        projectOutput += '└────────────────────────────────────────────────────────────┘';
        addLine('output', projectOutput);
        break;

      case 'contact':
        addLine('output', `
┌─ CONTACT ──────────────────────────────────────────────────┐
│ Email:    ${PERSONA.email}
│ GitHub:   ${PERSONA.github}
│ LinkedIn: ${PERSONA.linkedin}
└────────────────────────────────────────────────────────────┘
`);
        break;

      case 'resume':
      case 'cat':
        if (trimmedCmd === 'cat resume.txt' || command === 'resume') {
          addLine('output', `
═══════════════════════════════════════════════════════════════
                         R E S U M E
═══════════════════════════════════════════════════════════════

${PERSONA.name}
${PERSONA.title}

EDUCATION
─────────
${PERSONA.education.degree}
${PERSONA.education.university} | ${PERSONA.education.year}
Focus: ${PERSONA.education.focus}

SKILLS
──────
Languages: ${PERSONA.skills.languages.join(', ')}
Frontend: ${PERSONA.skills.frontend.join(', ')}
Backend: ${PERSONA.skills.backend.join(', ')}
AI/ML: ${PERSONA.skills.ai_ml.join(', ')}

PROJECTS
────────
${PERSONA.projects.map(p => `• ${p.name}: ${p.description}`).join('\n')}

CONTACT
───────
${PERSONA.email} | ${PERSONA.github}

═══════════════════════════════════════════════════════════════
          Download full resume: /resume.pdf
═══════════════════════════════════════════════════════════════
`);
        } else {
          addLine('error', `cat: ${args[1] || 'file'}: No such file or directory`);
        }
        break;

      case 'sudo':
        if (trimmedCmd.includes('hire')) {
          addLine('system', '[SUDO] Elevated privileges granted...');
          addLine('output', `
┌─────────────────────────────────────────────────────────────┐
│  🎉 HIRE REQUEST INITIATED                                  │
├─────────────────────────────────────────────────────────────┤
│  Candidate: ${PERSONA.name}
│  Status: AVAILABLE
│  Response Time: < 24 hours
│                                                             │
│  Contact: ${PERSONA.email}
│  LinkedIn: ${PERSONA.linkedin}
│                                                             │
│  [Opening email client...]                                  │
└─────────────────────────────────────────────────────────────┘
`);
          setTimeout(() => {
            window.open(`mailto:${PERSONA.email}?subject=Job Opportunity&body=Hi ${PERSONA.name},%0D%0A%0D%0AI found your portfolio and I'm interested in discussing an opportunity.`, '_blank');
          }, 1000);
        } else {
          addLine('error', 'sudo: command not found. Try: sudo hire --user [name]');
        }
        break;

      case 'run':
        if (args[1] === 'diagnostics') {
          addLine('system', '[DIAGNOSTICS] Running system check...');
          // Add lines with delay for effect
          DIAGNOSTICS_SEQUENCE.forEach((line, i) => {
            setTimeout(() => {
              addLine('output', line);
            }, i * 200);
          });
        } else {
          addLine('error', `run: '${args[1]}' is not a valid program`);
        }
        break;

      case 'neofetch':
        addLine('output', `
        ⠀⠀⠀⠀⠀⠀⢀⣤⣶⣾⣿⣶⣤⡀⠀⠀⠀⠀⠀⠀   ${PERSONA.name}@portfolio
        ⠀⠀⠀⠀⢀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣦⡀⠀⠀⠀⠀   ─────────────────────
        ⠀⠀⠀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⠀⠀⠀   OS: Sreeshanth Portfolio v1.0
        ⠀⠀⣼⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣧⠀⠀   Host: ${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}
        ⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇⠀   Kernel: Next.js 14 (App Router)
        ⠀⢸⣿⣿⣿⣿⣿⡿⠿⠿⠿⠿⢿⣿⣿⣿⣿⣿⡇⠀   Uptime: Since ${new Date().getFullYear()}
        ⠀⠘⣿⣿⣿⣿⠏⠀⠀⠀⠀⠀⠀⠹⣿⣿⣿⣿⠃⠀   Shell: Terminal
        ⠀⠀⠹⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀⠀⢻⣿⣿⠏⠀⠀   Resolution: ${typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : '1920x1080'}
        ⠀⠀⠀⠙⢿⣇⠀⠀⠀⠀⠀⠀⠀⠀⣸⡿⠋⠀⠀⠀   Theme: Beach Sunset
        ⠀⠀⠀⠀⠀⠙⠻⢶⣤⣤⣤⣤⡶⠟⠋⠀⠀⠀⠀⠀   CPU: Groq Llama 3.3 70B
        ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀   GPU: Three.js WebGL
                                               Memory: RAG + pgvector
`);
        break;

      case 'matrix':
        addLine('system', 'Entering the matrix...');
        addLine('output', '01001110 01000101 01010101 01010010 01001111 00101101 01010011 01011001 01001110 01000011');
        addLine('output', 'Wake up, Neo... The Matrix has you...');
        addLine('output', 'Follow the white rabbit. 🐰');
        break;

      case 'clear':
        setLines([
          { type: 'system', content: 'Terminal cleared. Type "help" for commands.' },
        ]);
        break;

      case 'exit':
        addLine('system', 'Closing terminal...');
        setTimeout(() => close(), 500);
        break;

      case '':
        break;

      default:
        addLine('error', `Command not found: ${command}. Type 'help' for available commands.`);
    }

    // Add to history
    if (cmd.trim()) {
      setCommandHistory(prev => [...prev, cmd]);
      setHistoryIndex(-1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Escape') {
      close();
    }
  };

  return (
    <motion.div
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: '-100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 20 }}
      className="fixed inset-x-0 top-0 h-[60vh] z-50 p-4"
    >
      <div 
        className="h-full bg-dusk/95 backdrop-blur-md border border-sunset-coral/20 rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-sunset-coral/20"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-dusk/80 border-b border-sunset-coral/20">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-sunset-coral cursor-pointer hover:brightness-110" onClick={close} />
              <div className="w-3 h-3 rounded-full bg-sunset-gold" />
              <div className="w-3 h-3 rounded-full bg-ocean-blue" />
            </div>
            <div className="flex items-center gap-2 text-sand">
              <Terminal size={16} className="text-sunset-coral" />
              <span className="font-mono text-sm">sreeshanth@portfolio:~</span>
            </div>
          </div>
          <button
            onClick={close}
            className="p-1.5 text-sand/50 hover:text-sunset-coral hover:bg-sunset-coral/10 rounded transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Terminal Content */}
        <div 
          ref={terminalRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm"
        >
          {lines.map((line, i) => (
            <div
              key={i}
              className={`whitespace-pre-wrap ${
                line.type === 'input' ? 'text-sunset-coral' :
                line.type === 'error' ? 'text-red-400' :
                line.type === 'system' ? 'text-sunset-gold' :
                line.type === 'ascii' ? 'bg-gradient-to-r from-sunset-coral to-sunset-gold bg-clip-text text-transparent text-xs' :
                'text-sand'
              }`}
            >
              {line.content}
            </div>
          ))}
          
          {/* Input Line */}
          <div className="flex items-center text-sunset-coral mt-2">
            <span className="mr-2">{'>'}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-white caret-sunset-coral"
              autoFocus
              spellCheck={false}
            />
            <span className="animate-pulse text-sunset-coral">█</span>
          </div>
        </div>

        {/* Footer hint */}
        <div className="px-4 py-2 bg-dusk/50 border-t border-sunset-coral/10 text-xs text-sand/50 font-mono">
          Press <kbd className="px-1 py-0.5 bg-dusk border border-sunset-coral/30 rounded text-sunset-coral">ESC</kbd> or <kbd className="px-1 py-0.5 bg-dusk border border-sunset-coral/30 rounded text-sunset-coral">~</kbd> to close • <kbd className="px-1 py-0.5 bg-dusk border border-sunset-coral/30 rounded text-sunset-coral">↑</kbd>/<kbd className="px-1 py-0.5 bg-dusk border border-sunset-coral/30 rounded text-sunset-coral">↓</kbd> for history
        </div>
      </div>
    </motion.div>
  );
}

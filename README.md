# 🧠 Project NEURO-SYNC

> **The Autonomous Digital Twin Portfolio**

An AI-driven, self-hosted personal website that acts as a sentient extension of the developer. Built with Next.js 14, Three.js, Groq API, and Supabase.

![Theme: Industrial Brutalism / Cyberpunk Neon](https://img.shields.io/badge/Theme-Cyberpunk%20Neon-ccff00)
![Budget: $0.00](https://img.shields.io/badge/Budget-%240.00-00ff00)
![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

---

## ✨ Features

### 🎮 3D Holodeck Environment
- Full WebGL 3D scene using React Three Fiber
- Interactive objects with Easter eggs (click the coffee mug → GitHub!)
- Auto-rotating camera with OrbitControls
- Bloom, chromatic aberration, and scanline effects

### 🧠 RAG-Powered Neural Brain
- Context-aware responses using Retrieval-Augmented Generation
- Powered by Groq's Llama 3.3 70B (blazing fast inference)
- Vector similarity search with Supabase pgvector
- No hallucinations - answers based on your actual resume/projects

### 🎙️ Bi-Directional Voice Mode
- Voice input with Groq Whisper (near real-time transcription)
- Voice output with Edge TTS (free, natural-sounding voices)
- "Call Mode" for hands-free conversation

### ⌨️ God Mode Terminal
- Press `~` for Quake-style dropdown terminal
- CLI commands: `cat resume.txt`, `sudo hire --user`, `neofetch`, etc.
- System diagnostics boot sequence
- Full command history with arrow key navigation

### 🎨 Industrial Brutalism UI
- CRT scanline overlay
- Glitch text effects
- Neon glow animations
- Monospace typography (JetBrains Mono)
- Colors: Acid Green (#ccff00), Warning Orange (#ff4d00), Deep Void (#0a0a0a)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Free API keys (see below)

### Installation

```bash
# Clone the repository
git clone https://github.com/P-Sreeshanth/neuro-sync.git
cd neuro-sync

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Environment Variables

Create `.env.local` with:

```env
# Groq API (FREE - get at console.groq.com)
GROQ_API_KEY=your_groq_api_key

# Supabase (FREE - get at supabase.com)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Persona Configuration
NEXT_PUBLIC_PERSONA_NAME=Your Name
NEXT_PUBLIC_GITHUB_URL=https://github.com/yourusername
NEXT_PUBLIC_LINKEDIN_URL=https://linkedin.com/in/yourprofile
NEXT_PUBLIC_EMAIL=your@email.com
```

---

## 🗄️ Supabase Setup

### 1. Create a new Supabase project

### 2. Enable pgvector extension

Go to **SQL Editor** and run:

```sql
-- Enable the pgvector extension
create extension if not exists vector;

-- Create the documents table
create table documents (
  id text primary key,
  content text not null,
  metadata jsonb,
  embedding vector(384),
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create an index for faster similarity search
create index on documents using ivfflat (embedding vector_cosine_ops)
with (lists = 100);

-- Create the similarity search function
create or replace function match_documents (
  query_embedding vector(384),
  match_count int default 5,
  match_threshold float default 0.7
)
returns table (
  id text,
  content text,
  metadata jsonb,
  similarity float
)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where 1 - (documents.embedding <=> query_embedding) > match_threshold
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;
```

### 3. Populate with your data

Edit `scripts/generate-embeddings.js` with your resume and projects, then run:

```bash
npm run embed
```

---

## 📁 Project Structure

```
neuro-sync/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/route.ts      # AI chat endpoint
│   │   │   ├── transcribe/route.ts # Voice transcription
│   │   │   └── tts/route.ts       # Text-to-speech config
│   │   ├── globals.css            # Global styles + effects
│   │   ├── layout.tsx             # Root layout
│   │   └── page.tsx               # Main page
│   ├── components/
│   │   ├── chat/
│   │   │   └── ChatInterface.tsx  # AI chat component
│   │   ├── terminal/
│   │   │   └── GodModeTerminal.tsx # Terminal component
│   │   ├── three/
│   │   │   ├── Scene3D.tsx        # Main 3D scene
│   │   │   ├── Avatar3D.tsx       # 3D avatar with lip sync
│   │   │   ├── ServerRack.tsx     # Server rack object
│   │   │   ├── HolographicDesk.tsx # Desk object
│   │   │   └── FloatingOrbs.tsx   # Ambient particles
│   │   └── ui/
│   │       ├── Navbar.tsx         # Navigation
│   │       ├── HUD.tsx            # Heads-up display
│   │       └── LoadingScreen.tsx  # Boot sequence
│   ├── config/
│   │   └── persona.ts             # Your persona config
│   ├── lib/
│   │   ├── groq.ts               # Groq API client
│   │   └── supabase.ts           # Supabase client
│   └── stores/
│       └── terminalStore.ts      # Terminal state
├── scripts/
│   └── generate-embeddings.js    # RAG pipeline
├── public/
│   └── (your assets)
└── package.json
```

---

## 🎨 Customization

### Update Your Persona

Edit `src/config/persona.ts`:

```typescript
export const PERSONA = {
  name: 'Your Name',
  title: 'Your Title',
  skills: {
    languages: ['Your', 'Skills'],
    // ...
  },
  projects: [
    {
      name: 'Your Project',
      description: 'What you built',
      tech: ['Tech', 'Stack'],
    },
  ],
  // ...
};
```

### Customize the System Prompt

The AI personality is defined in `src/config/persona.ts` under `SYSTEM_PROMPT`. Adjust the tone, rules, and behavior to match your style.

### Add Your Avatar

Replace the procedural avatar in `Avatar3D.tsx` with a GLB model from [Ready Player Me](https://readyplayer.me) for a more realistic look.

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables

Set these in your Vercel dashboard:
- `GROQ_API_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

---

## 💰 Cost Breakdown

| Component | Provider | Cost |
|-----------|----------|------|
| AI Brain | Groq (Llama 3.3 70B) | **FREE** (14,400 req/day) |
| Voice Input | Groq Whisper | **FREE** |
| Voice Output | Browser Speech API | **FREE** |
| Vector DB | Supabase | **FREE** (500MB) |
| Hosting | Vercel | **FREE** |
| 3D Graphics | Three.js | **FREE** |
| **TOTAL** | | **$0.00** 🎉 |

---

## 🛡️ Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Groq Rate Limits | Fallback to Google Gemini (also free) |
| Supabase Pause | GitHub Action cron job to ping daily |
| Heavy 3D on Mobile | Auto-detect and serve CSS-only fallback |

---

## 📜 License

MIT License - Use this however you want!

---

## 🙏 Credits

- [Groq](https://groq.com) - Blazing fast LLM inference
- [Supabase](https://supabase.com) - Vector database
- [Three.js](https://threejs.org) - 3D graphics
- [Framer Motion](https://framer.com/motion) - Animations
- [Tailwind CSS](https://tailwindcss.com) - Styling

---

**Built with 💚 and lots of ☕ by [P-Sreeshanth](https://github.com/P-Sreeshanth)**

*"Don't just tell them you can code. Let them argue with your AI about it."*
#   p o r t f o l i o o  
 
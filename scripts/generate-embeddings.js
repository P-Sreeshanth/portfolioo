/**
 * RAG Data Pipeline Script
 * 
 * This script:
 * 1. Reads your resume and project files
 * 2. Chunks them into smaller pieces
 * 3. Generates embeddings (using simple approach or API)
 * 4. Pushes to Supabase vector database
 * 
 * Run: node scripts/generate-embeddings.js
 */

const fs = require('fs');
const path = require('path');

// Configuration
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Sample data - CUSTOMIZE THIS with your actual information!
const RESUME_DATA = `
P-Sreeshanth
Computer Science Student | AI/ML Engineer | Full Stack Developer

SUMMARY
-------
Passionate Computer Science student with expertise in AI/ML and full-stack development. 
Experienced in building production-grade applications using modern technologies.
Strong foundation in machine learning, natural language processing, and web development.

EDUCATION
---------
Bachelor of Computer Science
Your University Name | Expected 2024
Focus: Artificial Intelligence & Machine Learning
GPA: X.XX/4.0

TECHNICAL SKILLS
----------------
Languages: Python, JavaScript, TypeScript, Java, C++, SQL
Frontend: React, Next.js, Three.js, Tailwind CSS, Framer Motion
Backend: Node.js, FastAPI, Django, Express, REST APIs, GraphQL
AI/ML: TensorFlow, PyTorch, Scikit-learn, LangChain, RAG, LLMs, Computer Vision
Databases: PostgreSQL, MongoDB, Redis, Supabase, Pinecone
Tools: Git, Docker, AWS, Vercel, Linux, VS Code

PROJECTS
--------

1. NEURO-SYNC (AI Digital Twin Portfolio)
   - Built an AI-driven portfolio with 3D WebGL environment
   - Implemented RAG pipeline for context-aware responses
   - Technologies: Next.js 14, Three.js, Groq API, Supabase, Edge TTS
   - Features: Voice interaction, real-time 3D rendering, God Mode terminal

2. Project Two Name
   - Description of what you built
   - Technologies used
   - Key achievements/metrics

3. Project Three Name
   - Description of what you built
   - Technologies used
   - Key achievements/metrics

EXPERIENCE
----------

Role Title | Company Name | Duration
- Achievement or responsibility 1
- Achievement or responsibility 2
- Achievement or responsibility 3

CERTIFICATIONS
--------------
- Relevant certification 1
- Relevant certification 2

CONTACT
-------
Email: your-email@example.com
GitHub: github.com/P-Sreeshanth
LinkedIn: linkedin.com/in/your-profile
`;

const PROJECT_DATA = [
  {
    name: 'NEURO-SYNC',
    description: `
NEURO-SYNC is an AI-driven autonomous digital twin portfolio. It's not just a portfolio - 
it's a self-hosted, AI-powered personal website that acts as a sentient extension of the developer.

FEATURES:
- RAG (Retrieval-Augmented Generation) pipeline for accurate, context-aware responses
- 3D WebGL environment using React Three Fiber
- Voice interaction with Groq Whisper for STT and Edge TTS for synthesis
- "God Mode" terminal with CLI commands
- Industrial Brutalism / Cyberpunk Neon theme

TECH STACK:
- Frontend: Next.js 14, React Three Fiber, Tailwind CSS, Framer Motion
- AI: Groq API (Llama 3.3 70B), RAG with Supabase pgvector
- Voice: Groq Whisper, Browser Speech Synthesis
- Deployment: Vercel (Edge network)

This project demonstrates expertise in:
- Modern React patterns and Next.js App Router
- 3D graphics programming with Three.js
- AI/LLM integration and prompt engineering
- Vector databases and semantic search
- Real-time voice processing
    `,
  },
  // Add more projects here
];

// Simple chunking function
function chunkText(text, chunkSize = 500, overlap = 100) {
  const chunks = [];
  const sentences = text.split(/[.!?]+/).filter(s => s.trim());
  
  let currentChunk = '';
  
  for (const sentence of sentences) {
    if ((currentChunk + sentence).length > chunkSize && currentChunk) {
      chunks.push(currentChunk.trim());
      // Keep overlap
      const words = currentChunk.split(' ');
      currentChunk = words.slice(-Math.floor(overlap / 10)).join(' ') + ' ';
    }
    currentChunk += sentence + '. ';
  }
  
  if (currentChunk.trim()) {
    chunks.push(currentChunk.trim());
  }
  
  return chunks;
}

// Simple embedding function (placeholder - use real embeddings in production)
function simpleEmbed(text) {
  // This creates a simple 384-dimensional embedding based on word frequencies
  // In production, use a proper embedding model like all-MiniLM-L6-v2
  const embedding = new Array(384).fill(0);
  const words = text.toLowerCase().split(/\s+/);
  
  words.forEach((word) => {
    const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    embedding[hash % 384] += 1 / words.length;
  });
  
  // Normalize
  const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
  return embedding.map(val => val / (magnitude || 1));
}

// Generate document chunks
function generateDocuments() {
  const documents = [];
  
  // Process resume
  const resumeChunks = chunkText(RESUME_DATA);
  resumeChunks.forEach((chunk, i) => {
    documents.push({
      id: `resume-${i}`,
      content: chunk,
      metadata: {
        source: 'resume',
        type: 'resume',
        title: 'Resume',
      },
      embedding: simpleEmbed(chunk),
    });
  });
  
  // Process projects
  PROJECT_DATA.forEach((project, pi) => {
    const projectChunks = chunkText(project.description);
    projectChunks.forEach((chunk, ci) => {
      documents.push({
        id: `project-${pi}-${ci}`,
        content: chunk,
        metadata: {
          source: 'project',
          type: 'project',
          title: project.name,
        },
        embedding: simpleEmbed(chunk),
      });
    });
  });
  
  return documents;
}

// Main execution
async function main() {
  console.log('🚀 NEURO-SYNC RAG Pipeline');
  console.log('========================\n');
  
  // Generate documents
  console.log('📝 Generating document chunks...');
  const documents = generateDocuments();
  console.log(`   Generated ${documents.length} chunks\n`);
  
  // Save to JSON for reference
  const outputPath = path.join(__dirname, '..', 'data', 'embeddings.json');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(documents, null, 2));
  console.log(`💾 Saved embeddings to ${outputPath}\n`);
  
  // If Supabase is configured, upload
  if (SUPABASE_URL && SUPABASE_KEY) {
    console.log('☁️  Uploading to Supabase...');
    
    const { createClient } = require('@supabase/supabase-js');
    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
    
    // Clear existing documents
    await supabase.from('documents').delete().neq('id', '');
    
    // Insert new documents
    for (const doc of documents) {
      const { error } = await supabase.from('documents').insert({
        id: doc.id,
        content: doc.content,
        metadata: doc.metadata,
        embedding: doc.embedding,
      });
      
      if (error) {
        console.error(`   Error inserting ${doc.id}:`, error.message);
      }
    }
    
    console.log('   ✅ Upload complete!\n');
  } else {
    console.log('⚠️  Supabase not configured. Skipping upload.');
    console.log('   Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable.\n');
  }
  
  console.log('✨ Pipeline complete!');
  console.log('\nNext steps:');
  console.log('1. Customize RESUME_DATA and PROJECT_DATA in this script');
  console.log('2. Configure Supabase with pgvector extension');
  console.log('3. Run this script again to upload your data');
  console.log('4. Your AI twin will now have context-aware responses!');
}

main().catch(console.error);

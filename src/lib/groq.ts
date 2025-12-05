import Groq from 'groq-sdk';
import { SYSTEM_PROMPT, PERSONA } from '@/config/persona';

// Initialize Groq client (server-side only)
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatResponse {
  content: string;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

/**
 * Generate a chat response using Groq's Llama model
 */
export async function generateChatResponse(
  messages: Message[],
  ragContext?: string
): Promise<ChatResponse> {
  try {
    // Build system prompt with RAG context if available
    let systemPrompt = SYSTEM_PROMPT;
    
    if (ragContext) {
      systemPrompt += `\n\n═══════════════════════════════════════════════════════════════
RELEVANT CONTEXT FROM MY DOCUMENTS
═══════════════════════════════════════════════════════════════

${ragContext}

Use this context to provide accurate, specific answers. If the context doesn't contain relevant information, rely on your general knowledge about me.`;
    }

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile', // Fast and powerful!
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.8,
      max_tokens: 500,
      top_p: 0.9,
      stream: false,
    });

    return {
      content: completion.choices[0]?.message?.content || 'I seem to be experiencing a neural glitch. Try again?',
      usage: completion.usage ? {
        prompt_tokens: completion.usage.prompt_tokens,
        completion_tokens: completion.usage.completion_tokens,
        total_tokens: completion.usage.total_tokens,
      } : undefined,
    };
  } catch (error: any) {
    console.error('Groq API Error:', error);
    
    // Handle rate limiting
    if (error.status === 429) {
      return {
        content: "My neural pathways are a bit overloaded right now. Give me a moment and try again.",
      };
    }
    
    // Handle other errors
    return {
      content: "Experiencing a temporary disconnect from my neural core. Please try again.",
    };
  }
}

/**
 * Generate embeddings for text (for RAG)
 * Note: Groq doesn't have embedding API, so we'll use a simple approach
 * In production, you'd use a dedicated embedding service
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  // For a free solution, we'll use the API route that calls transformers.js
  // This is handled client-side or in a separate embedding service
  throw new Error('Use the /api/embed endpoint for embeddings');
}

/**
 * Stream chat response (for real-time typing effect)
 */
export async function streamChatResponse(
  messages: Message[],
  ragContext?: string,
  onToken: (token: string) => void
): Promise<void> {
  try {
    let systemPrompt = SYSTEM_PROMPT;
    
    if (ragContext) {
      systemPrompt += `\n\nRELEVANT CONTEXT:\n${ragContext}`;
    }

    const stream = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      temperature: 0.8,
      max_tokens: 500,
      stream: true,
    });

    for await (const chunk of stream) {
      const token = chunk.choices[0]?.delta?.content;
      if (token) {
        onToken(token);
      }
    }
  } catch (error) {
    console.error('Stream error:', error);
    onToken("Neural stream interrupted. Please try again.");
  }
}

/**
 * Transcribe audio using Groq's Whisper
 */
export async function transcribeAudio(audioBuffer: Buffer): Promise<string> {
  try {
    // Create a File-like object from the buffer
    const file = new File([audioBuffer], 'audio.webm', { type: 'audio/webm' });
    
    const transcription = await groq.audio.transcriptions.create({
      file: file,
      model: 'whisper-large-v3',
      response_format: 'text',
    });

    return transcription as unknown as string;
  } catch (error) {
    console.error('Transcription error:', error);
    throw error;
  }
}

export default groq;

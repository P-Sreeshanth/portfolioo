// Z.AI GLM Integration (Main LLM Provider)
// Model: GLM 4.5 Air (FREE)

import { SYSTEM_PROMPT } from '@/config/persona';

const ZAI_API_KEY = process.env.ZAI_API_KEY || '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';
const ZAI_BASE_URL = 'https://openrouter.ai/api/v1';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatResponse {
  content: string;
  model: string;
}

/**
 * Generate chat response using Z.AI GLM 4.5 Air
 * Main LLM provider for NEURO-SYNC
 */
export async function generateZAIResponse(
  messages: Message[],
  ragContext?: string
): Promise<string> {
  try {
    let systemPrompt = SYSTEM_PROMPT;
    
    if (ragContext) {
      systemPrompt += `\n\n═══════════════════════════════════════════════════════════════
RELEVANT CONTEXT FROM MY DOCUMENTS
═══════════════════════════════════════════════════════════════

${ragContext}

Use this context to provide accurate, specific answers.`;
    }

    const response = await fetch(`${ZAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${ZAI_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'NEURO-SYNC Digital Twin',
      },
      body: JSON.stringify({
        model: 'google/gemma-3-1b-it:free', // Free model on OpenRouter
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.slice(-10), // Keep last 10 messages for context
        ],
        temperature: 0.8,
        max_tokens: 500,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Z.AI API error:', response.status, errorText);
      throw new Error(`Z.AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Neural pathway disrupted. Try again.';
  } catch (error: any) {
    console.error('Z.AI Error:', error);
    
    // Fallback responses
    const fallbacks = [
      "My neural circuits are experiencing interference. Please try again.",
      "Temporary disconnect from my core. Give me another shot?",
      "Processing overload - let me recalibrate. Try again?"
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
}

/**
 * Stream chat response (for real-time typing effect)
 */
export async function streamZAIResponse(
  messages: Message[],
  ragContext?: string,
  onToken: (token: string) => void
): Promise<void> {
  try {
    let systemPrompt = SYSTEM_PROMPT;
    
    if (ragContext) {
      systemPrompt += `\n\nRELEVANT CONTEXT:\n${ragContext}`;
    }

    const response = await fetch(`${ZAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${ZAI_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        'X-Title': 'NEURO-SYNC Digital Twin',
      },
      body: JSON.stringify({
        model: 'zhipu/glm-4-air',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
        temperature: 0.8,
        max_tokens: 500,
        stream: true,
      }),
    });

    if (!response.ok || !response.body) {
      throw new Error('Stream failed');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.startsWith('data: '));

      for (const line of lines) {
        const data = line.replace('data: ', '');
        if (data === '[DONE]') break;

        try {
          const parsed = JSON.parse(data);
          const token = parsed.choices[0]?.delta?.content;
          if (token) onToken(token);
        } catch {
          // Skip invalid JSON
        }
      }
    }
  } catch (error) {
    console.error('Stream error:', error);
    onToken("Neural stream interrupted. Please try again.");
  }
}

export default generateZAIResponse;

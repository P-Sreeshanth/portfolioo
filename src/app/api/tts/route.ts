import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

// Edge TTS voices
const VOICES = {
  male: 'en-US-ChristopherNeural',
  female: 'en-US-JennyNeural',
  british: 'en-GB-RyanNeural',
  indian: 'en-IN-PrabhatNeural',
};

/**
 * Generate speech using Edge TTS (via browser's SpeechSynthesis API)
 * This endpoint provides configuration for client-side TTS
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, voice = 'male' } = body;

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Return TTS configuration for client-side synthesis
    // The actual synthesis happens in the browser for free Edge TTS
    return NextResponse.json({
      text,
      voice: VOICES[voice as keyof typeof VOICES] || VOICES.male,
      rate: 1.0,
      pitch: 1.0,
      // For advanced TTS, you could use edge-tts npm package server-side
      // But browser SpeechSynthesis is completely free
      useClientSide: true,
    });
  } catch (error) {
    console.error('TTS API Error:', error);
    return NextResponse.json(
      { error: 'TTS generation failed' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'online',
    voices: Object.keys(VOICES),
    method: 'client-side-synthesis',
  });
}

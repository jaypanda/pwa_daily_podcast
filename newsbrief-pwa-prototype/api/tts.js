import fetch from 'node-fetch';

export async function GET(request) {
  const url = new URL(request.url);
  const text = url.searchParams.get('text');
  const lang = url.searchParams.get('lang') || 'de';
  if (!text) return new Response('Missing text', { status: 400 });

  // ElevenLabs TTS endpoint - replace with actual ElevenLabs API usage
  const voiceId = lang === 'en' ? process.env.ELEVENLABS_VOICE_EN : process.env.ELEVENLABS_VOICE_DE;

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: 'POST',
    headers: {
      'xi-api-key': process.env.ELEVENLABS_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text })
  });

  if (!response.ok) {
    return new Response('TTS failed', { status: 500 });
  }

  const audioBuffer = await response.arrayBuffer();
  return new Response(audioBuffer, {
    status: 200,
    headers: {
      'Content-Type': 'audio/mpeg'
    }
  });
}
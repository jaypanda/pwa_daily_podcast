# NewsBrief PWA Prototype

## Setup

1. Clone or unzip this repo.
2. Install dependencies in `frontend`:
```
cd frontend
npm install
npm run dev
```
3. Deploy to Vercel (or Netlify):
- Make sure to set these environment variables:
  - `DEEPL_API_KEY`
  - `ELEVENLABS_API_KEY`
  - `ELEVENLABS_VOICE_EN` (optional)
  - `ELEVENLABS_VOICE_DE` (optional)

## Features

- Fetch news from 20 Minuten and SRF RSS feeds
- Summarize and show bullets
- Play German or English TTS audio on demand via ElevenLabs
- On-demand Daily Briefing button
- PWA installable on iPhone

## Deployment

Deploy with:
```
vercel
```
or
```
netlify deploy
```
Set environment variables via their dashboards.

## Notes

- This is a prototype for demo only.
- RSS parsing is simple and should be improved for production.
- Costs may be incurred from DeepL and ElevenLabs API usage.
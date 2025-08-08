import React, { useState, useEffect } from 'react';

type NewsItem = {
  title: string;
  summary: string[];
};

export default function App() {
  const [briefing, setBriefing] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<'de' | 'en'>('de');
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const fetchBriefing = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/briefing', { method: 'POST' });
      const data = await res.json();
      setBriefing(data.items);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  };

  const playAudioForItem = (text: string) => {
    if (audio) {
      audio.pause();
      setAudio(null);
    }
    fetch(`/api/tts?lang=${lang}&text=${encodeURIComponent(text)}`)
      .then((r) => r.blob())
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = new Audio(url);
        a.play();
        setAudio(a);
      });
  };

  return (
    <main style={{ padding: 20 }}>
      <h1>NewsBrief Daily</h1>
      <button onClick={fetchBriefing} disabled={loading}>
        {loading ? 'Loading...' : 'Daily Briefing'}
      </button>
      <label style={{ marginLeft: 10 }}>
        <input
          type="radio"
          checked={lang === 'de'}
          onChange={() => setLang('de')}
        />{' '}
        German
      </label>
      <label style={{ marginLeft: 10 }}>
        <input
          type="radio"
          checked={lang === 'en'}
          onChange={() => setLang('en')}
        />{' '}
        English
      </label>
      <ul>
        {briefing.map((item, i) => (
          <li key={i}>
            <h3>{item.title}</h3>
            <ul>
              {item.summary.map((bullet, idx) => (
                <li key={idx}>
                  {bullet}{' '}
                  <button onClick={() => playAudioForItem(bullet)}>🔊</button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
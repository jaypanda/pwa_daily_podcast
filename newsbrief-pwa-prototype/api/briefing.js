import fetch from 'node-fetch';

const RSS_URLS = [
  'https://www.20min.ch/rss/ticker/standard',
  'https://www.srf.ch/news/bnf/rss.xml'
];

export async function POST() {
  const items = [];
  for (const url of RSS_URLS) {
    try {
      const res = await fetch(url);
      const text = await res.text();
      // Simple parsing: grab titles and descriptions by regex (for prototype only)
      const regex = /<item>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<description>(.*?)<\/description>[\s\S]*?<\/item>/g;
      let match;
      while ((match = regex.exec(text)) !== null && items.length < 5) {
        items.push({
          title: match[1],
          summary: [match[2].replace(/<[^>]+>/g, '')]
        });
      }
    } catch {
      // ignore errors
    }
  }
  return new Response(JSON.stringify({ items }), { status: 200 });
}
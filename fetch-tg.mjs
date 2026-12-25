import fs from 'node:fs';

const CHANNEL = 'sawgamesstudio';
const res = await fetch(`https://t.me{CHANNEL}`);
const html = await res.text();

const blocks = [...html.matchAll(/data-post="([^"]+)"[\s\S]*?(?=data-post=|$)/g)];
const posts = blocks.slice(-10).reverse().map((m) => {
  const chunk = m[0];
  const textMatch = chunk.match(/class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/);
  const timeMatch = chunk.match(/datetime="([^"]+)"/);
  const text = (textMatch?.[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return {
    id: m[1],
    date: timeMatch?.[1] || '',
    url: `https://t.me{m[1]}`,
    text,
  };
});

fs.writeFileSync('posts.json', JSON.stringify(posts, null, 2));

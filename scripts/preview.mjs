// Serves the wallet with sample data at http://localhost:4173. Add ?lang=zh to see the wallet's own words in Chinese.
// The page is built again on every load, so a change in src/ shows after a refresh.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('../', import.meta.url));
const FACTO = 'https://facto-agent-beta.vercel.app';
const port = Number(process.env.PORT) || 4173;
// The pictures of the sample cards, listed the way a Bot lists an owner's.
const PICTURES = ['face-pulsar-ultra', 'face-ethena', 'face-ether-fi-luxe', 'face-infini--lite', 'face-kast-premium', 'face-kem--digital', 'face-plasma-platinum', 'icon-pulsar', 'icon-ethena', 'icon-ether-fi', 'icon-infini', 'icon-kast', 'icon-kem', 'icon-plasma', 'cards'];

const wallet = async (lang) => {
  const out = await build({
    entryPoints: [`${root}preview/main.tsx`], bundle: true, write: false, format: 'iife', jsx: 'automatic', logLevel: 'silent',
    define: { 'process.env.NODE_ENV': '"development"' },
    alias: { 'grok/canvas': `${root}preview/grok-canvas.tsx` },
    plugins: [{
      name: 'marked-lines',
      setup(b) {
        b.onLoad({ filter: /wallet\.canvas\.tsx$/ }, async ({ path }) => {
          let source = await readFile(path, 'utf8');
          source = source.replace('["asset:none"]', JSON.stringify(PICTURES.map((name) => `asset:${name}`)));
          if (lang === 'en') source = source.replace('const LANG = "zh"', 'const LANG = "en"').replace('args: { lang: "zh" }', 'args: { lang: "en" }');
          return { contents: source, loader: 'tsx' };
        });
      },
    }],
  });
  return out.outputFiles[0].text;
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const send = (status, type, body) => res.writeHead(status, { 'content-type': `${type}; charset=utf-8`, 'cache-control': 'no-store' }).end(body);
  const lang = url.searchParams.get('lang') === 'zh' ? 'zh' : 'en';
  try {
    if (url.pathname === '/') return send(200, 'text/html', (await readFile(`${root}preview/index.html`, 'utf8')).replace('/wallet.js', `/wallet.js?lang=${lang}`));
    if (url.pathname === '/wallet.js') return send(200, 'text/javascript', await wallet(lang));
    if (url.pathname === '/picture/cards') {
      const picture = await fetch(`${FACTO}/grok/cards.webp`);
      if (!picture.ok) return send(404, 'text/plain', 'No such picture');
      return res.writeHead(200, { 'content-type': 'image/webp' }).end(Buffer.from(await picture.arrayBuffer()));
    }
    const [, kind, key] = /^\/picture\/(face|icon)-([a-z0-9-]+)$/.exec(url.pathname) ?? [];
    if (kind) {
      const picture = await fetch(kind === 'face' ? `${FACTO}/card-faces/${key}.webp` : `${FACTO}/card-icons/issuer/${key}.jpg`);
      if (!picture.ok) return send(404, 'text/plain', 'No such picture');
      return res.writeHead(200, { 'content-type': picture.headers.get('content-type') }).end(Buffer.from(await picture.arrayBuffer()));
    }
    send(404, 'text/plain', 'Not found');
  } catch (error) {
    send(500, 'text/plain', String(error.message ?? error));
  }
}).listen(port, '127.0.0.1', () => console.log(`Facto wallet with sample data: http://localhost:${port}`));

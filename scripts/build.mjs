import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { minify } from './minify.mjs';

const root = new URL('../', import.meta.url);
const out = await minify(readFileSync(new URL('src/wallet.canvas.tsx', root), 'utf8'));
const sum = createHash('sha256').update(out).digest('hex');
writeFileSync(new URL('dist/facto-wallet.canvas.tsx', root), out);
writeFileSync(new URL('dist/SHA256SUMS', root), `${sum}  facto-wallet.canvas.tsx\n`);
console.log(`dist/facto-wallet.canvas.tsx  ${Buffer.byteLength(out)} bytes  sha256 ${sum}`);

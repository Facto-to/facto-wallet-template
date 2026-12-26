// Fails when dist/ is out of date, a marked line is missing, or the source uses something Grok refuses in a Page.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { minify } from './minify.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const source = read('src/wallet.canvas.tsx'), dist = read('dist/facto-wallet.canvas.tsx');
const sum = createHash('sha256').update(dist).digest('hex');
const code = dist.replace(/^\s*\/\/.*$/gm, '');
const count = (pattern) => (dist.match(pattern) ?? []).length;

const checks = [
  ['dist/ was built from src/', (await minify(source)) === dist],
  ['dist/SHA256SUMS matches', read('dist/SHA256SUMS').startsWith(sum)],
  ['template/wallet-page.md names this version of the file', read('template/wallet-page.md').includes(sum)],
  ['its address names a full commit', /facto-wallet-template\/[0-9a-f]{40}\/dist\//.test(read('template/wallet-page.md'))],
  ['one pictures line, naming no card', count(/^const ASSETS = \["asset:none"\]; \/\/ pictures/gm) === 1],
  ['two language lines', count(/language 1 of 2/g) === 1 && count(/language 2 of 2/g) === 1],
  ['imports only grok/canvas', [...code.matchAll(/^import .* from (["'])(.+)\1/gm)].every((m) => m[2] === 'grok/canvas')],
  ['definePage comes right after the import', /^import [^\n]+\n\s*export const page = definePage\(/m.test(code)],
  ...['innerHTML', 'setAttribute', 'matchMedia', 'prefers-color-scheme', '<form'].map((word) => [`no ${word}`, !code.includes(word)]),
  ['every "asset:" text is a full asset name (Grok refuses the bare prefix)', !/["'`]asset:["'`$]/.test(code)],
  ['no fetch', !/\bfetch\(/.test(code)],
];
for (const [what, ok] of checks) console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}`);
if (checks.some(([, ok]) => !ok)) process.exit(1);

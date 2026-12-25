// Turns src/wallet.canvas.tsx into the file Bots publish. Grok wants short lines and one file, and a Bot must still find the
// lines it may change, so only the styles and the body of mount() are minified. The tool list, the language and picture lines and
// the JSX at the end stay as written.
import { transform } from 'esbuild';

export async function minify(source) {
  const cssAt = source.indexOf('const CSS_TEXT ='), issuersAt = source.indexOf('const ISSUERS =');
  const mountAt = source.indexOf('const mount ='), iconAt = source.indexOf('const Icon =');
  if ([cssAt, issuersAt, mountAt, iconAt].some((i) => i < 0)) throw new Error('src/wallet.canvas.tsx lost one of its landmarks: CSS_TEXT, ISSUERS, mount, Icon');

  const cssText = source.slice(source.indexOf('`', cssAt) + 1, source.lastIndexOf('`', issuersAt));
  const css = (await transform(cssText, { loader: 'css', minify: true, target: 'chrome120' })).code.trim();
  if (/[`\\]/.test(css)) throw new Error('the styles hold a backtick or a backslash, which would break the string around them');

  const body = await transform(source.slice(mountAt, iconAt) + '\nexport { mount };', {
    loader: 'js', minify: true, format: 'esm', charset: 'utf8', target: 'es2022', lineLimit: 400,
  });
  const exported = /export\{(\S+) as mount\};?\s*$/;
  const name = exported.exec(body.code)[1];

  return (
    source.slice(0, cssAt) + 'const CSS_TEXT = `' + css + '`;\n\n' + source.slice(issuersAt, mountAt) +
    body.code.replace(exported, `\nconst mount = ${name};\n\n`) + source.slice(iconAt)
  );
}

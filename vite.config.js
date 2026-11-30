import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

// Puts the one stylesheet inside index.html so the first paint doesn't wait for a CSS request,
// then allows exactly that <style> in the CSP by its sha256 (dist/_headers), keeping style-src strict.
const inlineCss = () => {
  let hash;
  return {
    name: 'inline-css',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html');
      const css = Object.values(bundle).filter((f) => f.fileName.endsWith('.css'));
      if (!html || css.length !== 1) return; // only the single-stylesheet case this site has
      const code = css[0].source.toString();
      hash = createHash('sha256').update(code).digest('base64');
      html.source = html.source.replace(
        new RegExp(`<link rel="stylesheet"[^>]*href="/${css[0].fileName}"[^>]*>`),
        () => `<style>${code}</style>`
      );
      delete bundle[css[0].fileName];
      // the hero name uses this font; fetch it with the page instead of after the CSS is parsed
      const font = Object.keys(bundle).find((n) => /red-hat-display-latin-900-normal-.*\.woff2$/.test(n));
      if (font)
        html.source = html.source.replace(
          '<style>',
          () => `<link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin><style>`
        );
    },
    closeBundle() {
      if (!hash) return;
      const file = 'dist/_headers';
      const headers = readFileSync(file, 'utf8');
      if (!headers.includes("style-src 'self'")) throw new Error('inline-css: style-src not found in _headers');
      writeFileSync(file, headers.replace("style-src 'self'", `style-src 'self' 'sha256-${hash}'`));
    },
  };
};

export default defineConfig({ plugins: [react(), inlineCss()] });

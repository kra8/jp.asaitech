// @ts-check
import { globSync, readFileSync } from 'node:fs';

import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

/**
 * 日本語フォントは、サイトで使う文字だけを含むサブセットを取得する。
 * src/ の文言から文字を集めるので、文言を変えても自動で追従する（約 120 個に分かれたファイルを読み込まずに済む）。
 */
const glyphs = [
  ...new Set(
    globSync('src/**/*.{astro,ts}', { cwd: import.meta.dirname })
      .map((file) => readFileSync(new URL(file, import.meta.url), 'utf8'))
      .join('')
      .concat(String.fromCharCode(...Array.from({ length: 95 }, (_, i) => i + 32))),
  ),
].filter((char) => char.trim() !== '' || char === ' ');

/**
 * 公開 URL は独自ドメイン（https://asai.work/）。リポジトリ名には依存しない。
 * 別の場所で確認したいときだけ SITE_URL / BASE_PATH で上書きする。
 */
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://asai.work',
  base: process.env.BASE_PATH ?? '/',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Noto Sans JP',
      cssVariable: '--font-noto-sans-jp',
      weights: [400, 500, 700],
      styles: ['normal'],
      fallbacks: ['Hiragino Sans', 'Noto Sans CJK JP', 'sans-serif'],
      options: { experimental: { glyphs } },
    },
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: [300, 400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

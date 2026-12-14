// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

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
      subsets: ['japanese', 'latin'],
      fallbacks: ['Hiragino Sans', 'Noto Sans CJK JP', 'sans-serif'],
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

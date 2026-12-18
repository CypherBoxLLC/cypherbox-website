// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cypherbox.io',
  // WordPress used /slug/ URLs, so keep the trailing slash and old links keep working.
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  markdown: {
    // Highlighting writes colours inline, which the security policy blocks. Code blocks get plain styles instead.
    syntaxHighlight: false,
  },
  build: {
    // Keep every stylesheet and script in its own file, so the strict
    // Content-Security-Policy in public/_headers needs no 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});

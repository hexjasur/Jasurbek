import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeContent from './src/plugins/rehype-content.mjs';

// Redirect stubs and the desktop-only window are not pages people should land on from search.
const NOT_INDEXED = ['/Jasurbek/', '/updater/', '/entry/privacy/', '/blog/git-guide/'];

export default defineConfig({
  site: 'https://jasurdev.uz',
  integrations: [
    sitemap({ filter: (page) => !NOT_INDEXED.includes(new URL(page).pathname) }),
  ],
  // Fetch a page when its link is hovered or focused, so navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: { rehypePlugins: [rehypeContent] },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/src-tauri/**'],
      },
    },
  },
});

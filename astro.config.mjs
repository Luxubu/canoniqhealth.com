import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://about.canoniqhealth.com',
  // the product's old name: keep links to its page working
  redirects: { '/verity-light': '/canoniq-health/' },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});

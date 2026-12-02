import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://noir.example',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwind()] },
  i18n: { defaultLocale: 'hu', locales: ['hu','en'], routing: { prefixDefaultLocale: true } }
});
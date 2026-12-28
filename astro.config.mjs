import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.loredanadagosta.dev',
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: process.env.VERCEL_ENV === 'production' },
  }),
});

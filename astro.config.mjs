import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://peopleig.github.io',
  base: process.env.PORTFOLIO_BASE || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});

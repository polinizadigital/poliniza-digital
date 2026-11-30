import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://polinizadigital.com.br',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});

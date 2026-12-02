import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // GitHub's configure-pages action supplies these for project sites,
  // account sites and custom domains without hard-coding a repository name.
  site: process.env.PUBLIC_SITE_URL || undefined,
  base: process.env.PAGES_BASE_PATH || '/',
  trailingSlash: 'always',
});

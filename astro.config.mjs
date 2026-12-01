import { defineConfig } from 'astro/config';
// The blog lives in a subfolder of the domain, so internal links go through url() in src/lib/url.ts.
export default defineConfig({
  site: 'https://delatterfemke.be',
  base: '/passionproject/',
});

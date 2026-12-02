import { defineConfig } from 'astro/config';

const base = '/passionproject/';

// Local only: sends localhost:4321/ (and /passionproject) to the blog.
const redirectToBase = {
  name: 'redirect-to-base',
  apply: 'serve',
  enforce: 'post',
  configureServer(server) {
    const redirect = (req, res, next) => {
      const path = (req.originalUrl ?? req.url).split('?')[0];
      if (path !== '/' && path !== base.slice(0, -1)) return next();
      res.writeHead(302, { Location: base });
      res.end();
    };
    // Run before Astro's own base check, which would answer 404 first.
    return () => server.middlewares.stack.unshift({ route: '', handle: redirect });
  },
};

// The blog lives in a subfolder of the domain, so internal links go through url() in src/lib/url.ts.
export default defineConfig({
  site: 'https://delatterfemke.be',
  base,
  vite: { plugins: [redirectToBase] },
});

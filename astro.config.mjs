// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The site's address, for Google (sitemap, robots.txt and each page's canonical link).
  // Netlify sets URL to the project's main address on every build, so a new name or
  // domain is picked up by the next publish.
  site: process.env.URL || 'https://bejofi.netlify.app',
  integrations: [sitemap()],
  env: {
    schema: {
      // Also set by Netlify: "production" for the live site, "branch-deploy" for preview.
      CONTEXT: envField.string({ context: 'server', access: 'public', default: 'production' }),
    },
  },
});

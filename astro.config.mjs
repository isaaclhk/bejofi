// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The site's address, for Google (sitemap, robots.txt and each page's canonical link).
  // Cloudflare doesn't pass on the main address, so after a new name or domain, set SITE_URL
  // there and publish. Netlify sets URL itself.
  site:
    process.env.SITE_URL ||
    (process.env.CF_PAGES ? 'https://bejofi.pages.dev' : process.env.URL || 'https://bejofi.netlify.app'),
  integrations: [sitemap()],
  env: {
    schema: {
      // Which build this is. Cloudflare sets the branch ("main" is the live site); Netlify
      // sets "production" for the live site and "branch-deploy" for preview.
      CF_PAGES_BRANCH: envField.string({ context: 'server', access: 'public', optional: true }),
      CONTEXT: envField.string({ context: 'server', access: 'public', default: 'production' }),
    },
  },
});

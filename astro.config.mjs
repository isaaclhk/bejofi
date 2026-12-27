// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // The site's address, for Google (sitemap, robots.txt and each page's canonical link).
  // Cloudflare doesn't pass on the main address, so after a new name or domain, set SITE_URL
  // there and publish.
  site: process.env.SITE_URL || 'https://bejofi.pages.dev',
  integrations: [sitemap()],
  env: {
    schema: {
      // Which branch Cloudflare is building: "main" is the live site, "preview" the preview site.
      CF_PAGES_BRANCH: envField.string({ context: 'server', access: 'public', default: 'main' }),
    },
  },
});

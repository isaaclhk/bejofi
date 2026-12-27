# BE JoFi website

Marketing and ordering site for BE JoFi's handmade crochet. Built with [Astro](https://astro.build); orders go through WhatsApp, so there is no checkout or server.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`. `npm run check` looks for code errors; it also runs, with Prettier, before every commit.

## Working on the site

Do all work on `preview`, code and content alike, and check it on the preview site. Publishing (below) is what puts it live.

## Google

Each build writes a sitemap (`/sitemap-index.xml`), `robots.txt` and canonical links using the site's address. Netlify passes that in by itself. On Cloudflare, after changing the name or adding a domain, set `SITE_URL` (e.g. `https://bejofi.sg`) under the project's Settings → Variables and Secrets, then publish once. The preview site and the not-found page ask Google not to list them.

The admin's sign-in needs to know too: add the new address to `ALLOWED_DOMAINS` on the `sveltia-cms-auth` Worker in Cloudflare.

## Moving to Cloudflare Pages

Netlify's free plan only builds one person's saves on a private repository, so the site is moving to Cloudflare Pages. It builds on both until that's done.

1. Cloudflare dashboard → Workers & Pages → Create application → the link to Pages at the bottom → Import an existing Git repository → GitHub → `bejofi`.
2. Project name `bejofi`, production branch `main`, framework preset Astro (`npm run build`, output `dist`).
3. Settings → Build → Branch control → Preview branch → Custom branches → include only `preview`. The preview site is then `preview.<project>.pages.dev`.

## Editing content: the admin

The makers edit products, yarn colours and shop details at `/admin/` ([Sveltia CMS](https://github.com/sveltia/sveltia-cms), set up in `public/admin/config.yml`).

- **Saving** stores the change on the `preview` branch. The live site doesn't change; Netlify rebuilds the preview site (`preview--<site>.netlify.app`) so you can check it.
- After each save, GitHub checks that the site still builds (`.github/workflows/site.yml`).
- The admin's **Publish changes** button builds once more and, only if that works, moves everything to `main`. Netlify then makes one production deploy. If the build fails, nothing goes live and GitHub emails whoever pressed the button.
- **Show on site**, on each product, hides a piece without deleting it.
- **Available colours**, on each product, picks which shades from the yarn chart customers are offered. Left blank, they see them all.
- **Fixed colours**, on each product, takes the colour choice away and shows a note to ask about custom colours on WhatsApp.

What's behind the forms:

- Products: one Markdown file each in `src/content/products/`, checked by `src/content.config.ts`
- Yarn colours: `src/data/yarns.json`, checked by `src/data/yarns.ts`
- Shop details (WhatsApp number, links, delivery, craft fairs): `src/data/settings.json`, checked by `src/data/site.ts`

Photos uploaded in the admin are shrunk and saved as WebP in `public/products/` and `public/yarn/`.

### One-time setup

1. Push this repository to GitHub and create a `preview` branch from `main`.
2. Netlify: connect the repository with `main` as the production branch, and under branch deploys add only `preview`.
3. Sign-in: the admin uses [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth), a Cloudflare Worker, with a GitHub App installed on this repository only. The Worker needs `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS` (`bejofi.pages.dev, *.bejofi.pages.dev`), set with `npx wrangler secret put <name> --name sveltia-cms-auth`. The App's redirect URI is the Worker's address plus `/callback`.
4. Each maker makes a free GitHub account; add them under the repository's Settings → Collaborators with **Write** access.

## Still to fill in

- In the admin: the WhatsApp number, Instagram and Facebook links, delivery details, craft fairs, prices, making times, yarn and sizes for each product, and real yarn colours (then turn off "These are placeholder colours").
- In `src/data/site.ts`: `makers`, the other three members' names, if they'd like to be named.
- Photos: the home page hero uses product photos (`src/components/Hero.astro`), the category tiles use `public/home/` and the Our story page uses `public/story/`.

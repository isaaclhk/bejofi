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

Each build writes a sitemap (`/sitemap-index.xml`), `robots.txt` and canonical links using the address Netlify gives it, so after changing the site's name or adding a domain, publish once and they follow. The preview site and the not-found page ask Google not to list them.

The admin's sign-in address doesn't follow: if the Netlify name changes, update `site_domain` in `public/admin/config.yml`.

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
3. Sign-in: the admin uses Netlify's built-in GitHub sign-in. Register a GitHub OAuth app (callback URL `https://api.netlify.com/auth/done`) and add its client ID and secret in Netlify under Project configuration → Access & security → OAuth → Install provider → GitHub.
4. Each maker makes a free GitHub account; add them under the repository's Settings → Collaborators with **Write** access.

## Still to fill in

- In the admin: the WhatsApp number, Instagram and Facebook links, delivery details, craft fairs, prices, making times, yarn and sizes for each product, and real yarn colours (then turn off "These are placeholder colours").
- In `src/data/site.ts`: `makers`, the other three members' names, if they'd like to be named.
- Photos: the home page hero uses product photos (`src/components/Hero.astro`), the category tiles use `public/home/` and the Our story page uses `public/story/`.

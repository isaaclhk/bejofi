import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['bags', 'bag-charms', 'plushies', 'wearables', 'seasonal', 'gifts', 'home']),
    // One short sentence for cards and search results.
    summary: z.string(),
    // Price in S$. Leave out until it's confirmed.
    price: z.number().nullable().default(null),
    // e.g. "about 2 weeks"
    makingTime: z.string().nullable().default(null),
    personalisable: z.boolean().default(false),
    // e.g. "Add a name, up to 10 letters"
    personalisationNote: z.string().optional(),
    // Codes from the yarn chart (src/data/yarns.json) this piece comes in. Empty means all of them.
    colours: z.array(z.string()).default([]),
    // On when the piece only comes as shown: no colour choice, just a note to ask on WhatsApp.
    fixedColours: z.boolean().default(false),
    // For limited editions, when ordering closes, e.g. "Order by 31 December".
    limited: z.string().optional(),
    details: z
      .object({
        fibre: z.string().optional(),
        size: z.string().optional(),
        care: z.string().optional(),
      })
      .default({}),
    // Put photos in public/products/ and list them here, main photo first.
    images: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    // Off hides the piece from the site without deleting it, e.g. a limited edition out of season.
    show: z.boolean().default(true),
    // Marks a placeholder product. Delete these once real products are in.
    example: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { products };

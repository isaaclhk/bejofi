// Shop-wide settings. The editable ones live in settings.json, which the makers
// change in the admin (/admin/). Checked here so a mistake there stops the build.
// The admin leaves out fields that are empty, hence the defaults.
import { z } from 'astro/zod';
import data from './settings.json';
import categoryData from './categories.json';

const settings = z
  .object({
    // WhatsApp Business number, digits only with the country code (e.g. '6591234567').
    // While empty, order buttons open WhatsApp and let the customer pick who to message.
    whatsappNumber: z.string().regex(/^\d*$/, 'WhatsApp number: digits only, e.g. 6591234567').default(''),
    instagram: z.string().default(''),
    facebook: z.string().default(''),
    // How pieces reach customers. Shown on the How to order page.
    delivery: z.string().default(''),
    // Upcoming craft fairs.
    fairs: z
      .array(z.object({ name: z.string().min(1), date: z.string().min(1), place: z.string().min(1) }))
      .default([]),
  })
  .parse(data);

export const site = {
  name: 'BE JoFi',
  description:
    'Handmade crochet bags, pouches, bag charms, wearables, seasonal pieces, gifts and home accessories, made to order by four mothers in Singapore.',
  whatsappNumber: settings.whatsappNumber,
  instagram: settings.instagram,
  facebook: settings.facebook,
  delivery: settings.delivery || null,
};

export const fairs = settings.fairs;

// The four initials in the name, each in its own colour (see global.css).
export const makers = [
  { initial: 'B', colour: 'saffron', name: 'Brenda' },
  { initial: 'E', colour: 'pink-ink', name: 'Esther' },
  { initial: 'J', colour: 'teal', name: 'Joyce' },
  { initial: 'F', colour: 'violet', name: 'Fiona' },
] as const;

export const availabilityLabels = {
  'made-to-order': 'Made to order',
  'in-stock': 'In stock',
  'sold-out': 'Sold out',
} as const;

// What we make, in the order shown. Products refer to a category by its id, so names can change.
export const categories = z
  .object({
    categories: z.array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        // What to call one piece, e.g. "Bag charm".
        singular: z.string().optional(),
        // Its picture on the home page.
        photo: z.string().optional(),
      }),
    ),
  })
  .parse(categoryData)
  .categories.map((c) => ({ id: c.id, label: c.name, singular: c.singular || c.name, photo: c.photo }));

// Undefined if the category has since been removed in the admin.
export function findCategory(id: string) {
  return categories.find((c) => c.id === id);
}

export function formatPrice(price: number | null | undefined) {
  return price == null ? 'Ask for price' : `S$${price.toFixed(price % 1 ? 2 : 0)}`;
}

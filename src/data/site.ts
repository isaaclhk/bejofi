// Shop-wide settings. The editable ones live in settings.json, which the makers
// change in the admin (/admin/). Checked here so a mistake there stops the build.
// The admin leaves out fields that are empty, hence the defaults.
import { z } from 'astro/zod';
import data from './settings.json';
import photos from './category-photos.json';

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

export const categories = [
  { id: 'bags', label: 'Bags & pouches', singular: 'Bag or pouch' },
  { id: 'bag-charms', label: 'Bag charms', singular: 'Bag charm' },
  { id: 'plushies', label: 'Plushies', singular: 'Plushie' },
  { id: 'wearables', label: 'Wearables', singular: 'Wearable' },
  { id: 'seasonal', label: 'Seasonal', singular: 'Seasonal piece' },
  // Was called Gifts; the id stays so saved products and links keep working.
  { id: 'gifts', label: 'Icord', singular: 'Icord piece' },
  { id: 'home', label: 'Home & accessories', singular: 'Home piece' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

// The picture chosen for each category in the admin; blank ones are left out.
export const categoryPhotos = z.partialRecord(z.enum(categories.map((c) => c.id)), z.string()).parse(photos);

export function categoryLabel(id: string) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(price: number | null | undefined) {
  return price == null ? 'Ask for price' : `S$${price.toFixed(price % 1 ? 2 : 0)}`;
}

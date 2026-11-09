// Shop-wide settings. The editable ones live in settings.json, which the makers
// change in the admin (/admin/). Checked here so a mistake there stops the build.
// The admin leaves out fields that are empty, hence the defaults.
import { z } from 'astro/zod';
import data from './settings.json';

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
    'Handmade crochet bags, pouches, bag charms, accessories, amigurumi, home decor and personalised gifts, made to order by four mothers in Singapore.',
  whatsappNumber: settings.whatsappNumber,
  instagram: settings.instagram,
  facebook: settings.facebook,
  delivery: settings.delivery || null,
};

export const fairs = settings.fairs;

// The four initials in the name, each in its own colour (see global.css).
// TODO: add the other members' names when they're happy to be named.
export const makers = [
  { initial: 'B', colour: 'saffron', name: null },
  { initial: 'E', colour: 'pink-ink', name: 'Esther' },
  { initial: 'J', colour: 'teal', name: null },
  { initial: 'F', colour: 'violet', name: null },
] as const;

export const categories = [
  { id: 'bags', label: 'Bags', singular: 'Bag' },
  { id: 'pouches', label: 'Pouches', singular: 'Pouch' },
  { id: 'bag-charms', label: 'Bag charms', singular: 'Bag charm' },
  { id: 'accessories', label: 'Accessories', singular: 'Accessory' },
  { id: 'amigurumi', label: 'Amigurumi', singular: 'Amigurumi' },
  { id: 'home', label: 'Home & seasonal', singular: 'Home piece' },
  { id: 'personalised', label: 'Personalised gifts', singular: 'Personalised gift' },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export function categoryLabel(id: string) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(price: number | null | undefined) {
  return price == null ? 'S$ —' : `S$${price.toFixed(price % 1 ? 2 : 0)}`;
}

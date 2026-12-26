// Our yarn colours, one chart for everything we make.
// Customers use the codes to say which colours they'd like ("03 and 17, please").
// The colours themselves live in yarns.json, which the makers edit in the admin (/admin/).
// Checked here so a mistake there stops the build instead of reaching the live site.
import { z } from 'astro/zod';
import data from './yarns.json';

const schema = z.object({
  // True while the colours are placeholders.
  examples: z.boolean(),
  colours: z.array(
    z.object({
      code: z.string().min(1),
      name: z.string().min(1),
      // Shown until there's a photo.
      hex: z.string().regex(/^#[0-9a-f]{6}$/i, 'Colour must look like #C9962B'),
      // A photo of the yarn in public/yarn/.
      image: z.string().nullish(),
      // Run out for now; stays on the chart.
      out: z.boolean().optional(),
    }),
  ),
});

const yarns = schema.parse(data);

export type YarnColour = (typeof yarns.colours)[number];
export const yarnsAreExamples = yarns.examples;
export const yarnColours: YarnColour[] = yarns.colours;

// The shades a product comes in, in chart order; all of them if it doesn't list any.
// Codes no longer on the chart are skipped, so removing a colour there never breaks a product.
export function coloursFor(codes: string[]): YarnColour[] {
  const listed = yarnColours.filter((c) => codes.includes(c.code));
  return listed.length > 0 ? listed : yarnColours;
}

import { site } from '../data/site';

export function whatsappLink(text: string, number = site.whatsappNumber) {
  const base = number ? `https://wa.me/${number}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(text)}`;
}

export const greeting = 'Hi BE JoFi!';

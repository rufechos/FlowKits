import { en } from './en';
import { es } from './es';
import type { Lang } from '../config';

export const copy = { en, es } as const;
export const t = (lang: Lang) => copy[lang];

// Price data for JSON-LD. Display prices live in the copy files.
export const price: Record<Lang, { amount: string; currency: string }> = {
  en: { amount: '39.00', currency: 'USD' },
  es: { amount: '29.00', currency: 'EUR' },
};

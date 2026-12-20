import type { Lang } from '../config';

type Item = { h: string; p: string };

export interface Copy {
  lang: Lang;
  locale: string;
  path: string;
  thanksPath: string;
  meta: { title: string; description: string };
  nav: { kit: string; free: string; faq: string; buy: string; switchLabel: string; switchHref: string };
  hero: { eyebrow: string; title: string; lead: string; cta: string; secondary: string; stats: { n: string; l: string }[] };
  pain: { title: string; items: Item[]; agitate: string };
  solution: { title: string; lead: string; steps: Item[]; safety: string };
  kit: { title: string; lead: string; modules: { h: string; tag: string; items: string[] }[] };
  offer: { title: string; price: string; note: string; bullets: string[]; cta: string; soon: string };
  lead: { title: string; lead: string; label: string; placeholder: string; cta: string; consent: string; soon: string };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; disclaimer: string; contact: string; privacy: string; privacyPath: string };
  thanks: { title: string; lead: string; steps: string[]; back: string };
}

import type { Lang } from '../config';

type Item = { h: string; p: string };

export interface Copy {
  lang: Lang;
  locale: string;
  path: string;
  thanksPath: string;
  meta: { title: string; description: string };
  nav: { kit: string; free: string; faq: string; downloads: string; buy: string; switchLabel: string; switchHref: string };
  hero: {
    audience: string; title: string; lead: string; cta: string; secondary: string; inside: string;
    trust: string[]; stats: { n: string; l: string }[];
  };
  // The approval tray in the hero: example drafts taken from the kit's own example outputs.
  tray: {
    label: string; count: string;
    main: { kind: string; to: string; subject: string; body: string[]; sign: string };
    queued: { kind: string; to: string }[];
    edit: string; approve: string; stamp: string;
  };
  pain: { title: string; items: Item[]; agitate: string };
  solution: { title: string; lead: string; steps: Item[]; safetyTitle: string; safety: string };
  kit: { title: string; lead: string; modules: { h: string; tag: string; items: string[] }[] };
  offer: {
    title: string; lead: string; price: string; note: string; includesTitle: string; includes: string[];
    bullets: string[]; cta: string; soon: string; trust: string[]; sticky: string;
  };
  lead: { title: string; lead: string; cta: string; file: string; href: string; note: string };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: { tagline: string; disclaimer: string; contact: string; privacy: string; privacyPath: string; legal: string; legalPath: string };
  thanks: {
    meta: string; stamp: string; title: string; lead: string; portal: string; portalNote: string;
    planTitle: string; plan: { h: string; p: string; time: string }[];
    treeTitle: string; treeRoot: string; tree: { path: string; note?: string }[];
    helpTitle: string; help: string[]; contact: string;
    back: string;
  };
}

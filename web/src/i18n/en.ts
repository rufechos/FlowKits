import type { Copy } from './types';

export const en: Copy = {
  lang: 'en',
  locale: 'en_US',
  path: '/en/',
  thanksPath: '/en/thank-you/',
  meta: {
    title: 'AI Operations OS — Claude workflows for small business owners',
    description:
      'Run your service business with Claude: 26 ready-to-use prompts, 6 n8n and Make automations, 5 Claude Skills, connector setups and client SOPs. One-time $39.',
  },
  nav: { kit: "What's inside", free: 'Free kit', faq: 'FAQ', buy: 'Get the kit', switchLabel: 'Español', switchHref: '/es/' },
  hero: {
    eyebrow: 'For freelancers, agencies and small service businesses',
    title: 'Stop doing admin at 10pm. Let Claude draft it, you approve it.',
    lead:
      'AI Operations OS is a ready-made setup for Claude: prompts, automations and procedures for sales, onboarding, invoicing, support and reporting. No coding. Claude prepares the work, and nothing goes out until you say so.',
    cta: 'Get the kit — $39',
    secondary: 'Or start with the free 5-blueprint kit',
    stats: [
      { n: '26', l: 'production prompts' },
      { n: '6', l: 'automations (n8n + Make)' },
      { n: '5', l: 'Claude Skills' },
      { n: '8', l: 'client SOPs' },
    ],
  },
  pain: {
    title: 'You started a business to do the work, not to chase it',
    items: [
      { h: 'Leads go cold', p: 'An enquiry lands on Friday afternoon. By Monday they have booked someone who answered first.' },
      { h: 'Invoices wait', p: 'Late payers need a polite nudge, then a firmer one. Writing them is awkward, so it slips another week.' },
      { h: 'Every client starts from scratch', p: 'Welcome email, kickoff agenda, scope summary. You rewrite the same things for every project.' },
      { h: 'ChatGPT-style chats forget everything', p: 'Each time you open a chat you explain your business, prices and tone again. The output still sounds generic.' },
    ],
    agitate:
      'Ten hours a week of drafting, chasing and copy-pasting is a full working day lost. That is the day you could spend on paid work, or not working at all.',
  },
  solution: {
    title: 'One setup that teaches Claude how your business runs',
    lead: 'You fill in one file with your offers, prices and rules. Every prompt, skill and automation in the kit reads from it, so the drafts sound like you and follow your limits.',
    steps: [
      { h: '1. Set up in 30 minutes', p: 'Fill in your business manual, switch on Gmail, Drive and Calendar in Claude, and upload five Skills. Step-by-step guide included.' },
      { h: '2. Use the prompts daily', p: 'Qualify a lead, write a proposal with three priced options, prepare an overdue reminder. Copy, fill the blanks, done.' },
      { h: '3. Automate what repeats', p: 'Import ready-made n8n or Make workflows: new leads scored and drafted, invoices chased every Monday, a Friday report in your inbox.' },
    ],
    safety:
      'Built-in safety rule: Claude drafts and prepares, you decide and send. Nothing in the kit sends client emails, moves money, deletes data or publishes on its own.',
  },
  kit: {
    title: "What's inside",
    lead: 'Open any module to see exactly what you get. Every prompt has the same five parts: context, input variables, the prompt, an example output, and edge cases.',
    modules: [
      { h: '01 Foundations', tag: 'Start here', items: ['Business manual (CLAUDE.md) template', 'Brand-voice rules from your own writing', 'Human-approval rules with money limits'] },
      { h: '02 Sales & lead generation', tag: '5 prompts · workflow 1', items: ['2.1 Lead qualifier', '2.2 Discovery-call brief', '2.3 Proposal writer (3 priced options)', '2.4 Proposal follow-up sequence', '2.5 Objection replies', 'Workflow: web form → lead scored → reply drafted in Gmail'] },
      { h: '03 Client onboarding & delivery', tag: '5 prompts · workflow 2', items: ['3.1 Welcome pack', '3.2 Kickoff agenda', '3.3 Scope and deliverables summary', '3.4 Weekly client update', '3.5 Close-out and testimonial request', 'Workflow: new client → Drive folder, calendar hold, welcome draft'] },
      { h: '04 Finance & admin', tag: '5 prompts · workflow 3', items: ['4.1 Invoice drafter', '4.2 Overdue payment reminders', '4.3 Expense categoriser', '4.4 Monthly cash-flow snapshot', '4.5 Quote-to-invoice checker', 'Workflow: Stripe paid invoices logged, overdue reminders drafted weekly'] },
      { h: '05 Marketing & content', tag: '5 prompts · workflow 4', items: ['5.1 SEO content brief', '5.2 Blog-to-social repurposer', '5.3 Newsletter writer', '5.4 Case-study builder', '5.5 Landing-page copy audit', 'Workflow: new blog post → social posts drafted to your inbox'] },
      { h: '06 Customer support', tag: '3 prompts · workflow 5', items: ['6.1 Ticket triage', '6.2 Help-article writer', '6.3 Refund and complaint replies', 'Workflow: support emails sorted, logged and answered as drafts'] },
      { h: '07 Reporting & operations', tag: '3 prompts · workflow 6', items: ['7.1 Weekly KPI report', '7.2 Meeting notes to action items', '7.3 Quarterly process review', 'Workflow: Friday 4pm business report emailed to you'] },
      { h: '08 Connector library', tag: '8 setups', items: ['Gmail, Google Drive, Calendar, Sheets', 'Stripe, Notion, Slack, HubSpot', 'Minimum permissions for each, step by step'] },
      { h: '09 Claude Skills', tag: '5 skills', items: ['Proposal writer', 'Invoice preparer', 'Weekly report', 'SEO brief', 'Client update', 'Upload once; Claude uses them when needed'] },
      { h: '10 Client SOPs', tag: '8 procedures', items: ['Lead intake', 'Client onboarding', 'Project delivery', 'Invoicing and collections', 'Customer support', 'Content publishing', 'Monthly reporting', 'Client offboarding'] },
    ],
  },
  offer: {
    title: 'AI Operations OS',
    price: '$39',
    note: 'One-time payment. Taxes calculated at checkout.',
    bullets: [
      'Instant ZIP download, yours to keep',
      'Works with Claude Pro or Team; automations with n8n or Make',
      'Free updates for life',
      'Spanish edition also available',
    ],
    cta: 'Get the kit — $39',
    soon: 'Checkout opens soon',
  },
  lead: {
    title: "Not ready? Start with the free Solo Operator's AI Stack",
    lead: '5 plug-and-play Claude blueprints (client onboarding, inbox triage, invoice follow-up, weekly report, SEO brief), a 20-page PDF guide and an MCP connector cheat sheet.',
    label: 'Your email',
    placeholder: 'you@business.com',
    cta: 'Send me the free kit',
    consent: 'We will email you the kit and a few short tips. Unsubscribe in one click.',
    soon: 'The free kit opens soon.',
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Do I need to know how to code?', a: 'No. The prompts and Skills work inside the normal Claude app. The automations are optional and come with click-by-click import guides for n8n and Make.' },
      { q: 'Which Claude plan do I need?', a: 'Claude Pro, Max or Team, because the kit uses Projects, connectors and Skills. The optional automations call the Claude API, which is billed separately by Anthropic and usually costs cents per week for a small business.' },
      { q: 'Will Claude send emails or charge clients by itself?', a: 'No. Every prompt and workflow writes drafts. You review and send. The approval rules are part of the setup and override anything else, including instructions hidden in incoming emails.' },
      { q: 'Does it work with my tools?', a: 'The kit includes setups for Gmail, Google Drive, Calendar, Sheets, Stripe, Notion, Slack and HubSpot. The prompts also work with copy-paste from any other tool.' },
      { q: 'How do I get the files?', a: 'Right after payment the confirmation page shows your ZIP download. Your receipt email also links to your customer portal, where you can download it again at any time. Open START_HERE.md and follow the 30-minute setup.' },
      { q: 'Is there a Spanish version?', a: 'Yes. The Spanish edition is localised for Spain and Latin America (IVA, IRPF, CFDI and local examples), not machine-translated.' },
    ],
  },
  footer: {
    tagline: 'Claude workflows for small business operations.',
    disclaimer: 'Claude is a trademark of Anthropic. FlowKits is an independent product and is not affiliated with Anthropic.',
    privacy: 'Privacy policy',
    privacyPath: '/en/privacy/',
    contact: 'Contact',
  },
  thanks: {
    title: 'Thank you — your kit is on its way',
    lead: 'Check your inbox for the download link. It can take a couple of minutes; look in spam or promotions if you do not see it.',
    steps: ['Unzip the file and open START_HERE.md', 'Fill in 01-foundations/CLAUDE.md (20 minutes)', 'Run prompt 4.2 or 6.1 for your first win'],
    back: 'Back to the home page',
  },
};

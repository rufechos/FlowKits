// Every external link of the store lives here, set through environment
// variables in Vercel (Project → Settings → Environment Variables).
// While a value is empty the page shows a "coming soon" state instead of a broken link.

export type Lang = 'en' | 'es';

export const checkoutUrl: Record<Lang, string> = {
  en: import.meta.env.PUBLIC_CHECKOUT_URL_EN ?? '',
  es: import.meta.env.PUBLIC_CHECKOUT_URL_ES ?? '',
};

// Form endpoint for the free lead magnet (Klaviyo, Phase 5).
export const leadFormUrl: Record<Lang, string> = {
  en: import.meta.env.PUBLIC_LEAD_FORM_URL_EN ?? '',
  es: import.meta.env.PUBLIC_LEAD_FORM_URL_ES ?? '',
};

export const supportEmail: string = import.meta.env.PUBLIC_SUPPORT_EMAIL ?? '';

export const brand = 'FlowKits';

// Polar customer portal, where buyers sign in with their email and download their files.
// Sandbox: https://sandbox.polar.sh/flowkits/portal · Production: https://polar.sh/flowkits/portal
export const portalUrl: string = import.meta.env.PUBLIC_PORTAL_URL || 'https://sandbox.polar.sh/flowkits/portal';

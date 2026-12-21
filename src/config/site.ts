/**
 * Central site settings. Anything wrapped in [BRACKETS] is a placeholder
 * the owner still needs to supply — search the repo for "[" to find them all.
 * Offer details (price, standards, promises, terms) live in ./offer.ts.
 */
export const site = {
  name: 'Signal Ridge IT',
  legalName: 'Signal Ridge IT LLC',
  url: 'https://signalridgeit.com',
  tagline: 'Clear signal. Solid ground.',
  secondaryTagline: 'Security first. Lights always on.',
  description:
    'Security-first managed IT for small offices in Southern Maryland and the DC/MD/VA area. Fast remote help desk, Microsoft 365 and Google Workspace, managed security and tested backups, for one flat per-user price.',

  phone: '240-622-5562',
  inquiryEmail: 'hello@signalridgeit.com',
  formsEnabled: Boolean(import.meta.env.PUBLIC_TURNSTILE_SITE_KEY && import.meta.env.PUBLIC_INQUIRIES_ENABLED === 'true'),
  supportPortal: '',
  checkBookingUrl: '', // 15-minute IT Check introduction
  get phoneHref() { return 'tel:+1' + this.phone.replace(/\D/g, ''); },
  supportEmail: 'support@signalridgeit.com',
  get callRequest() { return `mailto:${this.inquiryEmail}?subject=Discovery%20call%20request`; },
  salesEmail: 'sales@signalridgeit.com', // [CONFIRM mailbox is live]
  supportHours: '8:00 AM – 6:00 PM ET, Monday–Friday',
  emergencyCover: '24/7 for office-wide outages and security incidents',
  serviceArea: 'Southern Maryland and the DC/MD/VA region',
  remoteArea: 'remote clients anywhere on the East Coast',
  bookingUrl: '', // [BOOKING LINK: Microsoft Bookings or Calendly]

  founder: {
    name: 'Imhotep Yakub',
    title: 'Founder',
  },

  // Cloudflare Web Analytics beacon token. Leave empty until the site is live.
  cfAnalyticsToken: '',
} as const;

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/services/#pricing', label: 'Pricing' },
  { href: '/security/', label: 'Security' },
  { href: '/resources/', label: 'Resources' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

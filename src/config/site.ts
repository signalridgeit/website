/**
 * Central site settings. Anything wrapped in [BRACKETS] is a placeholder
 * the owner still needs to supply — search the repo for "[" to find them all.
 */
export const site = {
  name: 'Signal Ridge IT',
  legalName: 'Signal Ridge IT LLC',
  url: 'https://signalridgeit.com',
  tagline: 'Clear signal. Solid ground.',
  secondaryTagline: 'Security first. Lights always on.',
  description:
    'Security-first managed IT for small and mid-sized organizations in Southern Maryland and the DC/MD/VA area. Remote help desk, monitoring, patching, Microsoft 365 and managed security, with AI-assisted automation and a human in charge.',

  phone: '[PHONE NUMBER]',
  phoneHref: '', // e.g. 'tel:+13015550100' once supplied
  supportEmail: 'support@signalridgeit.com', // [CONFIRM mailbox is live]
  salesEmail: 'sales@signalridgeit.com', // [CONFIRM mailbox is live]
  supportHours: '[SUPPORT HOURS, e.g. Mon–Fri 8am–6pm ET]',
  responseTime: '[RESPONSE-TIME COMMITMENT]',
  serviceArea: 'Southern Maryland and the DC/MD/VA region',
  serviceCounties: '[SERVICE COUNTIES AND CITIES]',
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
  { href: '/security/', label: 'Security' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

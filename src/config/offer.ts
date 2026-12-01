/**
 * The offer, from Signal Ridge IT Business Plan v1 (Dec 1, 2026), sections 4–6.
 * Owner approved publishing these on the site on Dec 1, 2026.
 * Keep the website and the client agreement in the same words: change them here.
 */

export const plan = {
  name: 'Signal Ridge Complete',
  price: 149,
  unit: 'per user per month',
  minimumUsers: 10,
  priceNote: 'Minimum 10 users. Price locked for the initial term.',
  included: [
    'Unlimited remote support during help desk hours',
    '24/7 response to outages and security incidents, at no extra charge when handled remotely',
    'Microsoft 365 or Google Workspace administration, including adding and removing staff',
    'Endpoint protection with managed detection and response, patching, email filtering and DNS filtering',
    'MFA and Conditional Access baseline, reviewed quarterly',
    'Microsoft 365 or Google Workspace backup, with tested restores',
    'Security awareness training and phishing tests',
    'Vendor liaison for internet, phones, printers and line-of-business software',
    'Weekly report, quarterly review, and your client runbook',
    'An AI acceptable-use policy starter for your staff',
    'An annual security summary you can give your insurer',
  ],
};

export const priceList = [
  { item: 'Onboarding', price: "One month's fee, flat", rule: 'Quoted before signing' },
  { item: 'Scheduled on-site visit, DMV', price: '$175 per hour, 2-hour minimum', rule: 'Booked 3 business days ahead; no travel charge' },
  { item: 'On-site half day / full day', price: '$650 / $1,200', rule: 'For rollouts and office moves' },
  { item: 'Emergency on-site, same or next business day', price: '$265 per hour, 2-hour minimum', rule: 'You approve before dispatch' },
  { item: 'After-hours or weekend on-site', price: '$350 per hour, 2-hour minimum', rule: 'You approve before dispatch' },
  { item: 'After-hours remote work that is not an emergency', price: '$225 per hour, 1-hour minimum', rule: 'You approve before work starts' },
  { item: 'Projects', price: 'Fixed fee', rule: 'Written quote, approved before work starts' },
  { item: 'Hardware and third-party software', price: 'Cost plus 10%', rule: 'Quoted in advance' },
  { item: 'Microsoft and Google licenses', price: "Publisher's list price", rule: 'No markup' },
  { item: 'On-site outside the DMV', price: "Partner's rate card plus 10%", rule: 'Quoted per client at onboarding' },
];

export const promises = [
  { title: 'No surprise invoices', text: 'Nothing outside the plan is billed without a written quote you approved first. If it was not approved, it is free.' },
  { title: '90-day exit', text: 'Leave in the first 90 days with 30 days’ notice and no fee.' },
  { title: 'Response credit', text: 'Each missed emergency response target earns a 5% credit on that month’s fee, up to 25%.' },
  { title: 'You own everything', text: 'Admin accounts, licenses, domains and the runbook are in your name and handed over on exit, with 30 days of offboarding help at no charge.' },
  { title: 'Emergencies are not a profit center', text: 'Remote emergency response is included at any hour.' },
];

export const standards = [
  { label: 'Help desk hours', value: '9am to 5pm ET, Monday to Friday' },
  { label: 'Emergency line', value: '24/7 for an office-wide outage or a security incident' },
  { label: 'First response', value: 'Emergency 15 minutes, urgent 1 hour, routine 4 business hours' },
  { label: 'Backup restore tests', value: 'Monthly sample restore; quarterly full restore of one mailbox, site or server, with the result and restore time in your report' },
  { label: 'Weekly report', value: 'One screen every Monday: tickets, response times, open items, security and backup status, decisions needed' },
  { label: 'Ticket feedback', value: 'One-click rating on every closed ticket; any poor rating gets a call from the founder within one business day' },
  { label: 'Check-ins', value: '30 minutes at day 30, 60 and 90, then a quarterly review' },
  { label: 'Repeat issues', value: 'Anything that recurs three times in 30 days gets a root-cause fix' },
  { label: 'Never explain twice', value: 'Every ticket opens with your setup summary from the runbook' },
];

export const responseTargets = [
  { level: 'Emergency', time: '15 minutes', note: 'Office-wide outage or security incident, any hour' },
  { level: 'Urgent', time: '1 hour', note: 'A person or team cannot work' },
  { level: 'Routine', time: '4 business hours', note: 'Requests, changes and questions' },
];

export const onboarding = {
  summary: 'Up to three weeks, longer only if your outgoing provider is slow to hand over. You get a status update every Friday, and daily during cutover week.',
  steps: [
    { n: 'Week 0', title: 'Paperwork', text: 'Signed agreement, a letter of authorization you send to your outgoing provider, and the access request list.' },
    { n: 'Week 1', title: 'Discovery', text: 'Scripted Microsoft 365 or Google Workspace and network assessment, device inventory, and the first draft of your runbook.' },
    { n: 'Week 2', title: 'Build', text: 'Monitoring and endpoint protection deployed, MFA and Conditional Access baseline applied, backup configured and the first restore test passed.' },
    { n: 'Week 3', title: 'Go-live', text: 'Staff welcome message with the support number, runbook handed to the help desk, and your first weekly report.' },
  ],
};

export const contract = {
  summary: 'A 12-month initial term that rolls to month-to-month, with a no-fee exit in the first 90 days.',
  terms: [
    { label: 'Initial term', value: '12 months, then month-to-month' },
    { label: 'Early exit', value: 'No fee in the first 90 days, with 30 days’ notice' },
    { label: 'Exit after day 90', value: '60 days’ notice; the fee is the lesser of three months’ fees or the fees left in the term' },
    { label: 'After the initial term', value: 'Either side may end with 60 days’ notice' },
    { label: 'Price changes', value: 'None in the initial term; after that, at most once a year with 60 days’ notice, capped at 5% plus any vendor increase passed through at cost' },
    { label: 'Billing', value: 'Monthly in advance by ACH autopay; user count trued up each month' },
    { label: 'Your data', value: 'You own your data, accounts, licenses and runbook; we return everything on exit' },
  ],
  minimumStandards: [
    'MFA on every account, with no exceptions for owners',
    'Supported operating systems and business-grade hardware; anything else replaced within 90 days',
    'Microsoft 365 Business Premium, or the Google Workspace equivalent',
    'Our security tools on every device that touches company data',
    'One named decision maker and one backup',
    'Cyber insurance in force, or a signed acknowledgment that you declined it',
  ],
  disclaimer: 'This is a plain-English summary. The signed master services agreement governs.',
};

/** Decided industries (plan section 2). */
export const industries = [
  'Law firms', 'Accounting firms', 'Architectural firms', 'Nonprofits', 'Associations',
  'Religious institutions', 'Real estate and property management', 'Small schools',
  'Service-based businesses', 'New businesses',
];

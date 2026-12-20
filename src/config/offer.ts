/**
 * The offer, from Signal Ridge IT Business Plan v1 (Dec 1, 2026), sections 4–6.
 * Owner approved publishing these on the site on Dec 1, 2026.
 * Keep the website and the client agreement in the same words: change them here.
 */

import { site } from './site';

export const coverage = {
  region: 'Serving the DMV and remote-first offices across the East Coast (Eastern Time).',
  travel: 'For East Coast offices outside the DMV, we travel to you once for in-person onboarding at our expense. We arrange vetted local partners for future on-site work.',
  platforms: 'Microsoft 365 specialists, with full day-one support for Google Workspace.',
  emergency: '24/7 remote emergency response is included at no extra charge for office-wide outages and security incidents.',
  visits: 'We resolve most issues remotely at no extra charge. We only dispatch someone on-site with your written approval.',
  backup: 'For each client, we restore a sample every month and fully restore one mailbox, site or server every quarter. Your report shows the pass/fail result and actual restore time for each test.',
  reviews: 'No standing weekly calls. We email a one-screen report every Monday and meet for 30 minutes on days 30, 60 and 90. Each 30-minute quarterly review covers what happened, what’s coming and what it will cost.',
  ownership: 'Your tenant, domains, licenses, admin accounts and runbook stay in your name. You own your data and get 30 days of free offboarding help.',
};

const disclosure = 'Every client receives the current AI tool list and data-handling exhibit in writing with their agreement. We give you advance notice before adding any new tool.';

export const ai = {
  rule: 'AI drafts, a human approves, and client data never trains anyone’s model.',
  commitments: [
    'We use only paid business or enterprise plans whose terms exclude training on customer data.',
    'We keep passwords, encryption keys, recovery codes and sensitive personal records out of prompts.',
    'We work inside your tenant whenever possible so your own access controls apply.',
    'An engineer reviews, tests and approves every AI-generated change before applying it to live systems.',
    disclosure,
    'Our help desk partner, on-call engineers and subcontractors sign and follow the same policy.',
  ],
  disclosure,
};

export const plan = {
  name: 'Signal Ridge Complete',
  price: 149,
  unit: 'per user per month',
  minimumUsers: 10,
  priceNote: '10-user minimum. Security included. Price locked for the initial term.',
  included: [
    'Unlimited remote support during help desk hours',
    coverage.emergency,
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

export const startup = { name: 'New Business Setup', price: '$750', scope: 'For up to 3 people' };
export const solo = {
  name: 'Signal Ridge Solo & Small Team',
  price: '$199/month',
  scope: `For the first user, plus $${plan.price}/month per additional user, up to 9 users`,
};
export const smallOffice = [solo, startup];

export const dmvVisits = [
  { item: 'Scheduled on-site visit, DMV', price: '$175 per hour, 2-hour minimum', rule: 'Booked 3 business days ahead. No travel charge.' },
  { item: 'DMV on-site half day / full day', price: '$650 / $1,200', rule: 'For rollouts and office moves' },
  { item: 'Emergency on-site, same or next business day', price: '$265 per hour, 2-hour minimum', rule: 'Written approval before dispatch' },
];

export const priceList = [
  { item: 'Complete onboarding', price: "One month's fee, flat", rule: 'Quoted before signing' },
  ...dmvVisits,
  { item: 'Non-emergency after-hours on-site', price: '$350 per hour, 2-hour minimum', rule: 'Written approval before dispatch' },
  { item: 'Non-emergency after-hours remote', price: '$225 per hour, 1-hour minimum', rule: 'Written approval before work starts' },
  { item: 'Projects', price: 'Fixed fee', rule: 'Written quote, approved before work starts' },
  { item: 'Hardware and third-party software', price: 'Cost plus 10%', rule: 'Quoted in advance' },
  { item: 'Microsoft and Google licenses', price: "Publisher's list price", rule: 'No markup' },
  { item: 'On-site outside the DMV', price: "Partner's rate card plus 10%", rule: 'Quoted per client at onboarding' },
];

export const promises = [
  { title: 'No surprise invoices', text: 'Nothing outside the plan is billed without a written quote you approved first. If it was not approved, it is free.' },
  { title: '90-day exit', text: 'Leave in the first 90 days with 30 days’ notice and no fee.' },
  { title: 'Response credit', text: 'Each missed emergency response target earns a 5% credit on that month’s fee, up to 25%.' },
  { title: 'You own everything', text: coverage.ownership },
  { title: 'Emergencies are not a profit center', text: 'Remote emergency response is included at any hour.' },
];



export const standards = [
  { label: 'Help desk hours', value: site.supportHours },
  { label: 'Emergency line', value: '24/7 for an office-wide outage or a security incident' },
  { label: 'First response', value: 'Emergency 15 minutes, urgent 1 hour, routine 4 business hours' },
  { label: 'Backup restore tests', value: coverage.backup },
  { label: 'Weekly report', value: 'One screen every Monday: tickets, response times, open items, security and backup status, decisions needed' },
  { label: 'Ticket feedback', value: 'One-click rating on every closed ticket; any poor rating gets a call from the founder within one business day' },
  { label: 'Check-ins', value: coverage.reviews },
  { label: 'Repeat issues', value: 'Anything that recurs three times in 30 days gets a root-cause fix' },
  { label: 'Never explain twice', value: 'Every ticket opens with your setup summary from the runbook' },
];

export const responseTargets = [
  { level: 'Emergency', time: '15 minutes', note: 'Office-wide outage or security incident, any hour' },
  { level: 'Urgent', time: '1 hour', note: 'A person or team cannot work' },
  { level: 'Routine', time: '4 business hours', note: 'Requests, changes and questions' },
];

export const onboarding = {
  summary: 'Allow up to 3 weeks for established offices and 5 business days for brand-new businesses. We handle the handoff with your outgoing provider. If they stall, we recover access directly with your authorization. Expect Friday updates and daily updates during cutover week.',
  steps: [
    { n: 'Week 0', title: 'Paperwork', text: 'Signed agreement, a letter of authorization you send to your outgoing provider, and the access request list.' },
    { n: 'Week 1', title: 'Discovery', text: 'Scripted Microsoft 365 or Google Workspace and network assessment, device inventory, and the first draft of your runbook.' },
    { n: 'Week 2', title: 'Build', text: 'Monitoring and endpoint protection deployed, MFA and Conditional Access baseline applied, backup configured and the first restore test passed.' },
    { n: 'Week 3', title: 'Go-live', text: 'Staff welcome message with the support number, runbook handed to the help desk, and your first weekly report.' },
  ],
};

export const contract = {
  summary: 'The initial 12-month term rolls over to month-to-month. During the first 90 days, you can exit with 30 days’ notice and no fee.',
  terms: [
    { label: 'Initial term', value: '12 months, then month-to-month' },
    { label: 'Early exit', value: 'No fee in the first 90 days, with 30 days’ notice' },
    { label: 'Exit after day 90', value: '60 days’ notice; the fee is the lesser of three months’ fees or the fees left in the term' },
    { label: 'After the initial term', value: 'Either side may end with 60 days’ notice' },
    { label: 'Price changes', value: 'None in the initial term; after that, at most once a year with 60 days’ notice, capped at 5% plus any vendor increase passed through at cost' },
    { label: 'Billing', value: 'Monthly in advance by ACH autopay; user count trued up each month' },
    { label: 'You own everything', value: coverage.ownership },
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

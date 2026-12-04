// Fixed-price offers. Edit prices, timelines and copy here; the homepage and
// /services both read from this file.

// Brand shown next to the offers. Change here if a studio name is chosen later.
export const brand = 'Naushad Punjani';

// Existing public booking link (also used by the homepage get-in-touch section).
export const bookingUrl = 'https://calendly.com/napunjani/30min';

export const paymentTerms = '50% upfront, 50% on delivery';

export const services = [
  {
    id: 'workspace-automation',
    name: 'Google Workspace and Apps Script automation',
    price: 250,
    timeline: '3 to 5 days',
    forWho: 'Small teams running their work on Google Sheets, Forms and Gmail who repeat the same steps every day.',
    deliverables: [
      'An Apps Script automation, for example form to sheet to email, or a scheduled report',
      'Setup in your own Google account, so you own everything',
      'A short written guide and a walkthrough call'
    ]
  },
  {
    id: 'ai-chatbot',
    name: 'AI chatbot for small businesses',
    price: 300,
    timeline: '5 to 7 days',
    forWho: 'Small businesses that answer the same customer questions again and again, or want to capture leads after hours.',
    deliverables: [
      'A chat widget on your website, trained on your own FAQ and documents',
      'Lead capture with an email to you for each new enquiry',
      'A handover guide for updating the answers yourself'
    ]
  },
  {
    id: 'landing-page',
    name: 'Landing page or small web app',
    price: 300,
    timeline: '4 to 6 days',
    forWho: 'Founders and small businesses that need a fast, clean page or a simple tool live this month.',
    deliverables: [
      'A responsive landing page or small web app, built to load fast',
      'A contact form or sign-up that reaches your inbox',
      'Deployment to your hosting or domain, with the code handed over'
    ]
  },
  {
    id: 'tradingview-indicator',
    name: 'TradingView indicator with alerts',
    price: 150,
    timeline: '3 to 7 days',
    forWho: 'Traders who have a clear rule set and want it drawn on the chart with alerts, instead of watching screens.',
    deliverables: [
      'A Pine Script indicator that plots your rules on the chart',
      'TradingView alerts for your entry and exit conditions',
      'Source code and a short guide to the settings'
    ],
    note: 'Charts and alerts only. No trade execution, and not investment advice.'
  }
];

export function formatPrice(usd) {
  return `from $${usd}`;
}

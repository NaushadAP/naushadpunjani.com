// Demo projects shown on /demos. Edit copy and status here; the page reads only this file.
//
// Screenshots: save a desktop crop as static/demos/<slug>-desktop.webp (or .png, under about
// 250 KB, no taller than 16:9) and optionally a phone crop as <slug>-mobile.webp, then rebuild.
// Crop on a clean section boundary; the frame takes the crop's own aspect ratio. The page is
// prerendered and picks the file up automatically (src/routes/demos/+page.server.js). Without a
// file, the card shows a designed mockup (src/lib/components/DemoMockup.svelte, keyed by `mockup`).
//
// `offer` links each demo to the fixed-price offer it proves (ids in $lib/services.js).
// Demo businesses are fictional and labelled as such on the page.

export const demos = [
  {
    slug: 'gmail-ai-triage',
    mockup: 'inbox',
    mockupAlt:
      'Illustration: a Gmail inbox where each email carries a Lead, Support, Invoice or Newsletter label, a lead shows a Draft ready chip, and a Google Sheet row logs each message.',
    name: 'Gmail AI triage',
    offer: 'workspace-automation',
    offerLabel: 'Google Workspace and Apps Script automation',
    lines: [
      'Sorts each new email into lead, support, invoice, newsletter or other, and applies a Gmail label.',
      'Logs every message to a Google Sheet, so the team sees the whole inbox at a glance.',
      'Drafts a reply for each lead and leaves it for you to review. It never sends anything on its own.'
    ],
    tech: ['Apps Script', 'Gemini', 'Gmail', 'Google Sheets'],
    status: 'Built and tested',
    statusDetail: '13 automated tests',
    hue: 'a'
  },
  {
    slug: 'clinic-chatbot',
    mockup: 'chat',
    mockupAlt:
      'Illustration: the Margalla Smile Dental website with a chat assistant answering a question about clinic hours and offering to take a booking request.',
    name: 'Clinic website with AI chat assistant',
    offer: 'ai-chatbot',
    offerLabel: 'AI chatbot for small businesses',
    fictional: 'Margalla Smile Dental',
    lines: [
      'A clinic website for a fictional practice, Margalla Smile Dental.',
      "The chat assistant answers only from the clinic's own FAQ, so it stays on topic.",
      'Visitors can leave a booking request, which reaches the clinic for follow-up.'
    ],
    tech: ['Next.js', 'AI chat', 'Booking requests'],
    status: 'Built and tested',
    statusDetail: '21 automated tests',
    hue: 'b'
  },
  {
    slug: 'real-estate',
    mockup: 'listings',
    mockupAlt:
      'Illustration: the Blue Area Realty landing page with a search hero, three property listing cards and a WhatsApp button.',
    name: 'Real-estate landing page',
    offer: 'landing-page',
    offerLabel: 'Landing page or small web app',
    fictional: 'Blue Area Realty',
    lines: [
      'A landing page for a fictional agency, Blue Area Realty, with property listings.',
      'An inquiry form and a WhatsApp button, so buyers can reach an agent their way.',
      'Built for search and accessibility: clean markup, fast loads, keyboard friendly.'
    ],
    tech: ['Next.js', 'SEO', 'Accessibility'],
    status: 'Built and tested',
    statusDetail: '18 automated tests, 0 accessibility violations',
    hue: 'c'
  },
  {
    slug: 'trading-indicators',
    mockup: 'chart',
    mockupAlt:
      'Illustration: a candlestick chart with a moving-average ribbon, volatility bands, buy and sell markers, and an alert notification.',
    name: 'TradingView and MT5 indicators',
    offer: 'tradingview-indicator',
    offerLabel: 'TradingView indicator with alerts',
    lines: [
      'A trend filter, volatility bands and multi-timeframe confirmation, with alerts.',
      'Built not to repaint: signals on closed bars stay where they were drawn.',
      'Includes an MT4 to MT5 conversion example.'
    ],
    tech: ['Pine Script', 'MQL5', 'MT4 to MT5'],
    status: 'Built',
    statusDetail: 'logic verified by 11 automated tests',
    note: 'Charts and alerts only. No trade execution, and not investment advice.',
    hue: 'd'
  }
];

export function demoForOffer(offerId) {
  return demos.find((d) => d.offer === offerId);
}

// Demo projects shown on /demos. Edit copy and status here; the page reads only this file.
//
// Screenshots: save a desktop capture as static/demos/<slug>-desktop.png (about 1600 x 1000),
// then set `screenshot: true` on that demo. Until then the card shows a gradient placeholder.
//
// `offer` links each demo to the fixed-price offer it proves (ids in $lib/services.js).
// Demo businesses are fictional and labelled as such on the page.

export const demos = [
  {
    slug: 'gmail-ai-triage',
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
    screenshot: false,
    hue: 'a'
  },
  {
    slug: 'clinic-ai-assistant',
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
    status: 'In progress',
    screenshot: false,
    hue: 'b'
  },
  {
    slug: 'real-estate-landing',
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
    status: 'In progress',
    screenshot: false,
    hue: 'c'
  },
  {
    slug: 'trading-indicators',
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
    note: 'Charts and alerts only. No trade execution, and not investment advice.',
    screenshot: false,
    hue: 'd'
  }
];

export function screenshotPath(slug) {
  return `/demos/${slug}-desktop.png`;
}

export function demoForOffer(offerId) {
  return demos.find((d) => d.offer === offerId);
}

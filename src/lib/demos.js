// Demo projects shown on /demos. Edit copy and status here; the page reads only this file.
//
// Screenshots: save a desktop crop as static/demos/<slug>-desktop.webp (or .png, under about
// 250 KB, no taller than 16:9) and optionally a phone crop as <slug>-mobile.webp, then rebuild.
// Crop on a clean section boundary; the frame takes the crop's own aspect ratio. The page is
// prerendered and picks the file up automatically (src/routes/demos/+page.server.js). Without a
// file, the card shows a designed mockup (src/lib/components/DemoMockup.svelte, keyed by `mockup`).
//
// `offer` links each demo to the fixed-price offer it proves (ids in $lib/services.js). Leave it out
// and set `kindLabel` for work that is not one of the offers (shown as plain text, no link).
// `group` is an id from `groups` below; cards render under their group heading, in array order.
// `pending: true` draws the status pill hollow (not released yet). `links` adds plain text links under the card copy.
// Demo businesses are fictional and labelled as such on the page.

export const groups = [
  { id: 'ai', title: 'Automation and AI' },
  { id: 'web', title: 'Web apps' },
  { id: 'mobile', title: 'Mobile' }
];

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
    hue: 'a',
    group: 'ai'
  },
  {
    slug: 'n8n-lead-automation',
    group: 'ai',
    mockup: 'inbox',
    mockupAlt: 'Illustration of a lead follow-up inbox with draft replies.',
    name: 'Website lead follow-up automation',
    kindLabel: 'An automation I built',
    fictional: 'Harborlight Renovations',
    lines: [
      'A lead form for a fictional renovation firm, Harborlight Renovations. Each enquiry is checked, saved and sorted into hot, warm or cold by an AI model.',
      'A draft reply waits for your team to approve. Nothing is sent to a customer automatically, and anything the AI cannot read is flagged for a person.',
      'No double replies, spam gets no answer, and you get a one-page digest of new leads every morning.'
    ],
    tech: ['n8n', 'Ollama local AI', 'Mailpit', 'Node.js'],
    status: 'Built and tested',
    statusDetail: '46 automated tests',
    note: 'Walkthrough on request. Runs locally for now: the AI runs on one laptop and test mail goes to a local inbox, so no real emails are sent.',
    hue: 'c'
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
      'Visitors can leave a booking request, which reaches the clinic for follow-up.',
      'It can also run fully on your own machine with a local open-source model, so no API key is needed.'
    ],
    tech: ['Next.js', 'AI chat', 'Booking requests', 'Local model option'],
    status: 'Built and tested',
    statusDetail: '21 automated tests',
    hue: 'b',
    group: 'ai'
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
    hue: 'd',
    group: 'ai'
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
    hue: 'c',
    group: 'web'
  },
  {
    slug: 'client-portal',
    group: 'web',
    mockup: 'listings',
    mockupAlt: 'Illustration of the Weftroom client portal.',
    name: 'Client portal for an agency',
    offer: 'landing-page',
    offerLabel: 'Landing page or small web app',
    fictional: 'Alder & Quill',
    lines: [
      'Weftroom: a client portal for a fictional agency, Alder & Quill. Staff and clients each get their own view.',
      'Clients approve deliverables or request changes, comment on each project, upload files and see their invoices.',
      'Each client sees only their own work, and internal-only items never reach the client view.'
    ],
    tech: ['Next.js', 'Cloudflare D1', 'Sign-in and roles', 'Accessibility'],
    status: 'Built and tested',
    statusDetail: '160 automated tests, 0 accessibility violations',
    note: 'Walkthrough on request. Runs locally for now: no payments, and no emails are sent.',
    hue: 'a'
  },
  {
    slug: 'crm-portal',
    group: 'web',
    mockup: 'listings',
    mockupAlt: 'Illustration of a patient request pipeline board.',
    name: 'Lightweight CRM with patient portal',
    kindLabel: 'A web app I built',
    fictional: 'Margalla Smile Dental',
    lines: [
      'A pipeline board for a fictional clinic: chat leads arrive as new, then contacted, booked, won or lost.',
      'Staff add notes and dated tasks to each lead, and see what is overdue or due today.',
      'Each patient gets a private link that shows only their status, next step and booked time.'
    ],
    tech: ['Next.js', 'Cloudflare D1', 'Signed lead intake', 'Private patient links'],
    status: 'Built and tested',
    note: 'Walkthrough on request. Runs locally for now, with fictional data only.',
    hue: 'c'
  },
  {
    slug: 'call-center',
    group: 'web',
    mockup: 'chart',
    mockupAlt: 'Illustration of a live call queue wall-board.',
    name: 'Live call-queue wall-board',
    kindLabel: 'A live dashboard I built',
    fictional: 'Harbor & Pine Support',
    lines: [
      'A live wall-board on a real open-source phone system (Asterisk) for a fictional support team.',
      'Shows waiting callers with live timers, agent states, wait times, and answered, abandoned and missed calls.',
      'Trend charts for the last 15 minutes, and a replay mode that plays back a recorded fictional session.'
    ],
    tech: ['Asterisk', 'Node.js', 'Live updates', 'Replay mode'],
    status: 'Built and tested',
    statusDetail: '84+ automated tests, plus end-to-end tests on a real phone system',
    note: 'Walkthrough on request. Runs on a laptop for now, with fictional callers only.',
    hue: 'd'
  },
  {
    slug: 'grain',
    group: 'mobile',
    mockup: 'listings',
    mockupAlt: 'Illustration of the Grain habit tracker year grid.',
    name: 'Grain: habit tracker app for Android',
    kindLabel: 'A mobile app I built',
    lines: [
      'A calm habit tracker that shows your year as a grid of small squares, one per day.',
      'Works fully offline, with no account, no ads and no internet permission. Your data stays on the phone.',
      'Optional daily reminders for each habit, a home-screen widget, and backup and restore to a file.'
    ],
    tech: ['React Native', 'Expo', 'Offline first', 'TalkBack labels'],
    status: 'Android app, Play release planned',
    pending: true,
    statusDetail: '94 automated tests',
    note: 'Screens are rendered from the app itself, not captured on a phone.',
    links: [{ href: '/apps/grain/privacy', label: 'Read the privacy policy' }],
    hue: 'b'
  }
];

export function demoForOffer(offerId) {
  return demos.find((d) => d.offer === offerId);
}

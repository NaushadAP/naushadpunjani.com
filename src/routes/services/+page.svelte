<script>
  import { config } from '$lib/config.js';
  import Seo from '$lib/Seo.svelte';
  import ServicesList from '$lib/components/ServicesList.svelte';
  import { brand, bookingUrl, paymentTerms } from '$lib/services.js';
</script>

<Seo
  title="Services | {brand}, Solution Architect"
  description="Fixed-price builds from Solution Architect Naushad Punjani: Google Workspace automation, AI chatbots, landing pages and TradingView indicators. Clear scope, clear price."
  path="/services"
/>

<section class="container-prose pt-16 pb-8">
  <div class="label-mono mb-4">
    <span class="status-dot"></span>services · fixed price
  </div>

  <h1 class="font-serif" style="font-size: clamp(32px, 5vw, 42px); line-height: 1.08; margin: 0 0 6px; font-weight: 500;">
    Small, fixed-price builds that <span class="marker">ship in days</span>.
  </h1>

  <div class="font-hand" style="color: var(--accent); font-size: 20px; margin: 6px 0 22px; transform: rotate(-1.5deg); display: inline-block;">
    clear scope, clear price, no surprises
  </div>

  <p style="font-size: 16px; line-height: 1.7; max-width: 560px;">
    I design the solution, then lead an AI-assisted team that builds, tests and reviews it. You
    deal with me from the first call to handover. Prices below are starting points; I confirm a
    fixed price in writing after a short call about your exact needs.
  </p>

  <p class="font-mono mt-4" style="font-size: 12px; color: var(--muted);">
    payment: {paymentTerms.toLowerCase()} · prices in USD
  </p>
</section>

<section class="container-prose pb-12">
  <ServicesList />
</section>

<div class="container-prose">
  <div style="height: 1px; background: var(--line);"></div>
</div>

<section class="container-prose py-12">
  <div class="label-mono mb-4">bigger than these?</div>
  <p style="font-size: 15px; line-height: 1.7; max-width: 560px;">
    For larger systems, I scope the work as a Solution Architect: architecture, delivery plan and
    a fixed price per milestone. See <a href="/work/mission-control" class="link">Mission Control</a>
    for the kind of system I design and run.
  </p>
</section>

<div class="container-prose">
  <div style="height: 1px; background: var(--line);"></div>
</div>

<section class="container-prose py-14" id="contact">
  <div class="label-mono mb-4">
    <span class="status-dot"></span>start a project
  </div>

  <h2 class="font-serif" style="font-size: clamp(26px, 4vw, 34px); line-height: 1.15; font-weight: 500; max-width: 22ch; margin: 0 0 18px;">
    Tell me what you need, and I'll reply with a <span class="marker">fixed quote</span>.
  </h2>

  <div class="flex items-center gap-5 flex-wrap">
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      class="font-mono"
      style="font-size: 13px; padding: 12px 22px; border-radius: 8px; background: var(--accent-soft); border: 1px solid var(--accent); color: var(--accent); text-decoration: none;"
    >
      book a 30-min call →
    </a>
    <a href="mailto:{config.contact.email}" class="link font-mono" style="font-size: 13px;">email me</a>
    <a href={config.contact.linkedinUrl} target="_blank" rel="noopener noreferrer" class="link font-mono" style="font-size: 13px;">linkedin</a>
  </div>

  <div class="font-mono mt-5" style="font-size: 11px; color: var(--muted);">
    {config.contact.email} · islamabad (gmt+5) · usually replies within a day
  </div>
</section>

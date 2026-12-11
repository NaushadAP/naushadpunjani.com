<script>
  import Seo from '$lib/Seo.svelte';
  import DemoMockup from '$lib/components/DemoMockup.svelte';
  import { demos, groups } from '$lib/demos.js';
  import { bookingUrl } from '$lib/services.js';

  export let data;
  $: shots = data.shots ?? {};
</script>

<Seo
  title="Demos | Naushad Punjani, Solution Architect"
  description="Working demos: Gmail AI triage, a clinic website with an AI chat assistant, TradingView and MT5 indicators, a real-estate landing page, an agency client portal, a lightweight CRM, a live call-queue wall-board and an offline Android habit tracker."
  path="/demos"
/>

<section class="container-prose pt-16 pb-8">
  <div class="label-mono mb-4">
    <span class="status-dot"></span>demos · working builds
  </div>

  <h1 class="font-serif" style="font-size: clamp(32px, 5vw, 42px); line-height: 1.08; margin: 0 0 6px; font-weight: 500; text-wrap: balance;">
    See the work <span class="marker">before you buy it</span>.
  </h1>

  <div class="font-hand" style="color: var(--accent); font-size: 20px; margin: 6px 0 22px; transform: rotate(-1.5deg); display: inline-block;">
    real builds, fictional clients
  </div>

  <p style="font-size: 16px; line-height: 1.7; max-width: 60ch; text-wrap: pretty;">
    Most demos below are working builds of one of my <a href="/services" class="link">fixed-price offers</a>.
    Every business and person in them is fictional. Book a call and I will walk you
    through any of them live, then talk about your version.
  </p>
</section>

<section class="container-prose pb-12" aria-label="Demo projects">
  {#each groups as g, gi}
  <h2 id="group-{g.id}" class="group-title" class:first={gi === 0}>{g.title}</h2>
  <ul class="grid gap-6" aria-labelledby="group-{g.id}" style="list-style: none; margin: 0; padding: 0;">
    {#each demos.filter((x) => x.group === g.id) as d}
      <li id={d.slug} style="scroll-margin-top: 24px;">
        <article class="card-raised overflow-hidden" aria-labelledby="{d.slug}-title">
          {#if shots[d.slug]}
            {@const shot = shots[d.slug]}
            <figure
              class="shot has-img"
              style="--ar-d: {shot.desktop.width} / {shot.desktop.height}; --ar-m: {(shot.mobile ?? shot.desktop).width} / {(shot.mobile ?? shot.desktop).height};"
            >
              <picture>
                {#if shot.mobile}
                  <source
                    media="(max-width: 639px)"
                    srcset={shot.mobile.src}
                    width={shot.mobile.width}
                    height={shot.mobile.height}
                  />
                {/if}
                <img
                  src={shot.desktop.src}
                  alt="Screenshot of the {d.name} demo"
                  width={shot.desktop.width}
                  height={shot.desktop.height}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          {:else}
            <figure class="shot shot-{d.hue}">
              <div aria-hidden="true">
                <DemoMockup kind={d.mockup} title={d.slug} />
              </div>
              <span class="illus-chip" aria-hidden="true">Illustration</span>
              <figcaption class="sr-only">{d.mockupAlt}</figcaption>
            </figure>
          {/if}

          <div class="p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-3">
              {#if d.offer}
                <a href="/services#{d.offer}" class="label-mono offer-link">
                  proves: {d.offerLabel}
                </a>
              {:else}
                <span class="label-mono offer-link kind">{d.kindLabel}</span>
              {/if}
              <span class="status" class:status-done={d.status !== 'In progress' && !d.pending}>
                <span class="status-mark" aria-hidden="true"></span>{d.status}
              </span>
            </div>

            <h3 id="{d.slug}-title" class="section-title">{d.name}</h3>
            {#if d.statusDetail}
              <p class="font-mono" style="font-size: 12px; color: var(--muted); margin: 6px 0 0;">{d.statusDetail}</p>
            {/if}

            <ul class="mt-3 space-y-1.5" style="font-size: 15px; line-height: 1.6; list-style: none; padding: 0; margin-bottom: 0;">
              {#each d.lines as line}
                <li class="flex gap-3">
                  <span aria-hidden="true" style="color: var(--accent); flex-shrink: 0;">·</span>
                  <span>{line}</span>
                </li>
              {/each}
            </ul>

            <div class="flex flex-wrap gap-1.5 mt-4" aria-label="Tech used">
              {#each d.tech as t}<span class="tag">{t}</span>{/each}
            </div>

            {#if d.links}
              <p class="mt-3" style="font-size: 14px; margin-bottom: 0;">
                {#each d.links as l}<a href={l.href} class="link">{l.label}</a>{/each}
              </p>
            {/if}

            {#if d.note}
              <p class="font-mono" style="font-size: 12px; line-height: 1.5; color: var(--muted); margin: 12px 0 0;">{d.note}</p>
            {/if}

            <div class="mt-5 pt-4" style="border-top: 1px solid var(--line);">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                Ask for a live walkthrough <span class="arrow" aria-hidden="true">→</span>
                <span class="sr-only">of {d.name} (opens Calendly)</span>
              </a>
            </div>
          </div>
        </article>
      </li>
    {/each}
  </ul>
  {/each}
</section>

<div class="container-prose">
  <div class="divider"></div>
</div>

<section class="container-prose py-12">
  <h2 class="section-title mb-3">Want one of these for your business?</h2>
  <p style="font-size: 16px; line-height: 1.7; max-width: 60ch; margin-bottom: 24px; text-wrap: pretty;">
    Every demo maps to a fixed-price offer with a clear scope and timeline.
  </p>
  <div class="flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-2">
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" class="btn btn-primary">
      book a 30-min call <span class="arrow" aria-hidden="true">→</span>
    </a>
    <a href="/services" class="link-action">services and prices</a>
  </div>
</section>

<style>
  .shot {
    position: relative;
    margin: 0;
    container-type: inline-size;
    aspect-ratio: 16 / 9;
    border-bottom: 1px solid var(--line);
    overflow: hidden;
  }
  @media (min-width: 640px) {
    .shot {
      aspect-ratio: 2 / 1;
    }
  }
  /* Real screenshots: the frame takes the crop's own ratio (phone crop below 640px). */
  .shot.has-img {
    aspect-ratio: var(--ar-m);
  }
  @media (min-width: 640px) {
    .shot.has-img {
      aspect-ratio: var(--ar-d);
    }
  }
  .shot picture {
    display: block;
    height: 100%;
  }
  .illus-chip {
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 1;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 3px 8px;
    border-radius: 999px;
    background: var(--bg-card);
    border: 1px solid var(--line);
    color: var(--muted);
    box-shadow: var(--shadow-raised);
  }
  .shot img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
  }
  /* Gradient placeholders: brand accent over the paper tones, a different angle per demo. */
  .shot-a {
    background:
      radial-gradient(120% 90% at 0% 0%, var(--accent-soft) 0%, transparent 60%),
      linear-gradient(135deg, var(--bg-card), var(--bg));
  }
  .shot-b {
    background:
      radial-gradient(110% 90% at 100% 0%, var(--accent-soft) 0%, transparent 60%),
      linear-gradient(200deg, var(--bg-card), var(--bg));
  }
  .shot-c {
    background:
      radial-gradient(120% 100% at 50% 110%, var(--accent-soft) 0%, transparent 60%),
      linear-gradient(160deg, var(--bg-card), var(--bg));
  }
  .shot-d {
    background:
      radial-gradient(100% 80% at 100% 100%, var(--accent-soft) 0%, transparent 60%),
      linear-gradient(20deg, var(--bg), var(--bg-card));
  }
  .offer-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    color: var(--accent);
  }
  .offer-link.kind {
    color: var(--muted);
  }
  .group-title {
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--muted);
    margin: 44px 0 16px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--line);
  }
  .group-title.first {
    margin-top: 0;
  }
  .offer-link:not(.kind):hover {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--ink);
    white-space: nowrap;
  }
  .status-mark {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1.5px solid var(--muted);
  }
  .status-done .status-mark {
    border-color: var(--accent);
    background: var(--accent);
  }
</style>

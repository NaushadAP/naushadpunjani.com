<script>
  import Seo from '$lib/Seo.svelte';
  import { demos, screenshotPath } from '$lib/demos.js';
  import { bookingUrl } from '$lib/services.js';
</script>

<Seo
  title="Demos | Naushad Punjani, Solution Architect"
  description="Working demos behind each fixed-price offer: Gmail AI triage with Apps Script and Gemini, a clinic website with an AI chat assistant, a real-estate landing page, and TradingView and MT5 indicators."
  path="/demos"
/>

<section class="container-prose pt-16 pb-8">
  <div class="label-mono mb-4">
    <span class="status-dot"></span>demos · one per offer
  </div>

  <h1 class="font-serif" style="font-size: clamp(32px, 5vw, 42px); line-height: 1.08; margin: 0 0 6px; font-weight: 500; text-wrap: balance;">
    See the work <span class="marker">before you buy it</span>.
  </h1>

  <div class="font-hand" style="color: var(--accent); font-size: 20px; margin: 6px 0 22px; transform: rotate(-1.5deg); display: inline-block;">
    each demo proves one fixed-price offer
  </div>

  <p style="font-size: 16px; line-height: 1.7; max-width: 60ch; text-wrap: pretty;">
    Each demo below is a working build of one of my <a href="/services" class="link">fixed-price offers</a>.
    The businesses in the clinic and real-estate demos are fictional. Book a call and I will walk you
    through any of them live, then talk about your version.
  </p>
</section>

<section class="container-prose pb-12" aria-label="Demo projects">
  <ul class="grid gap-6" style="list-style: none; margin: 0; padding: 0;">
    {#each demos as d}
      <li id={d.slug} style="scroll-margin-top: 24px;">
        <article class="card-raised overflow-hidden" aria-labelledby="{d.slug}-title">
          <div class="shot shot-{d.hue}">
            {#if d.screenshot}
              <img
                src={screenshotPath(d.slug)}
                alt="Screenshot of the {d.name} demo"
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
              />
            {:else}
              <div class="shot-placeholder" aria-hidden="true">
                <div class="shot-chrome">
                  <span></span><span></span><span></span>
                </div>
                <div class="shot-label font-mono">{d.slug}</div>
              </div>
            {/if}
          </div>

          <div class="p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 mb-3">
              <a href="/services#{d.offer}" class="label-mono offer-link">
                proves: {d.offerLabel}
              </a>
              <span class="status" class:status-done={d.status !== 'In progress'}>
                <span class="status-mark" aria-hidden="true"></span>{d.status}{#if d.statusDetail}<span style="color: var(--muted);">&nbsp;· {d.statusDetail}</span>{/if}
              </span>
            </div>

            <h2 id="{d.slug}-title" class="section-title">{d.name}</h2>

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
    aspect-ratio: 16 / 9;
    border-bottom: 1px solid var(--line);
    overflow: hidden;
  }
  @media (min-width: 640px) {
    .shot {
      aspect-ratio: 2 / 1;
    }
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
  .shot-placeholder {
    position: absolute;
    inset: 12% 10% -6% 10%;
    border: 1px solid var(--line);
    border-radius: 8px 8px 0 0;
    background: color-mix(in srgb, var(--bg-card) 70%, transparent);
    box-shadow: var(--shadow-raised);
  }
  .shot-chrome {
    display: flex;
    gap: 6px;
    padding: 10px 12px;
    border-bottom: 1px solid var(--line);
  }
  .shot-chrome span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--line);
  }
  .shot-label {
    padding: 16px;
    font-size: 12px;
    color: var(--muted);
  }

  .offer-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: none;
    color: var(--accent);
  }
  .offer-link:hover {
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

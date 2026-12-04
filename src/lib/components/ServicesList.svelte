<script>
  import { services, paymentTerms, bookingUrl } from '$lib/services.js';
  import { demoForOffer } from '$lib/demos.js';

  // compact: one-line summaries for the homepage; full: who, what, timeline, terms.
  export let compact = false;
</script>

<div class="grid gap-4 {compact ? 'sm:grid-cols-2' : ''}">
  {#each services as s}
    {@const demo = demoForOffer(s.id)}
    <article class="card-raised flex flex-col p-5 sm:p-6" id={compact ? undefined : s.id}>
      <div class="flex items-start justify-between gap-4">
        <h3 class="font-serif" style="font-size: {compact ? 18 : 20}px; line-height: 1.25; font-weight: 500; margin: 0; text-wrap: balance;">
          {s.name}
        </h3>
        <div class="text-right shrink-0">
          <div class="price-from">from</div>
          <div class="price" style={compact ? 'font-size: 24px;' : ''}>
            <span style="font-size: 0.6em; vertical-align: 0.35em; margin-right: 1px;">$</span>{s.price}
          </div>
        </div>
      </div>

      <p style="font-size: {compact ? 14 : 15}px; line-height: 1.6; color: var(--muted); margin: 12px 0 0; text-wrap: pretty;">
        {s.forWho}
      </p>

      {#if !compact}
        <div class="label-mono mt-5 mb-3">what you get</div>
        <ul class="space-y-2" style="font-size: 15px; line-height: 1.55; margin: 0; padding: 0; list-style: none;">
          {#each s.deliverables as d}
            <li class="flex gap-3">
              <svg class="shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top: 4px;">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{d}</span>
            </li>
          {/each}
        </ul>
      {/if}

      <div class="flex flex-wrap gap-1.5 {compact ? 'mt-auto pt-4' : 'mt-5'}">
        <span class="tag">{s.timeline}</span>
        {#if !compact}<span class="tag">{paymentTerms}</span>{/if}
      </div>

      {#if s.note}
        <p class="font-mono" style="font-size: 12px; line-height: 1.5; color: var(--muted); margin: 12px 0 0;">{s.note}</p>
      {/if}

      {#if !compact}
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1 mt-5 pt-4" style="border-top: 1px solid var(--line);">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" class="link-action">
            ask for a fixed quote<span class="sr-only"> for {s.name} (opens Calendly)</span>
          </a>
          {#if demo}
            <a href="/demos#{demo.slug}" class="link-action">
              see the demo<span class="sr-only">: {demo.name}</span>
            </a>
          {/if}
        </div>
      {/if}
    </article>
  {/each}
</div>

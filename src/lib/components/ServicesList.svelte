<script>
  import { services, paymentTerms, formatPrice } from '$lib/services.js';

  // compact: one-line summaries for the homepage; full: who, what, timeline, terms.
  export let compact = false;
</script>

<div class="grid gap-4">
  {#each services as s}
    <article class="card" id={compact ? undefined : s.id}>
      <div class="flex items-baseline justify-between gap-3 flex-wrap">
        <h3 class="font-serif" style="font-size: 18px; font-weight: 500; margin: 0;">{s.name}</h3>
        <span class="font-mono whitespace-nowrap" style="font-size: 13px; color: var(--accent);">
          {formatPrice(s.price)}
        </span>
      </div>

      <p style="font-size: 14px; line-height: 1.6; color: var(--muted); margin: 6px 0 10px;">
        {s.forWho}
      </p>

      {#if !compact}
        <div class="label-mono mb-2">what you get</div>
        <ul class="list-disc list-inside space-y-1" style="font-size: 14px; line-height: 1.6; margin-bottom: 12px;">
          {#each s.deliverables as d}<li>{d}</li>{/each}
        </ul>
      {/if}

      <div class="flex flex-wrap gap-1.5">
        <span class="tag">{s.timeline}</span>
        {#if !compact}<span class="tag">{paymentTerms}</span>{/if}
      </div>

      {#if s.note}
        <p class="font-mono" style="font-size: 11px; color: var(--muted); margin-top: 10px;">{s.note}</p>
      {/if}
    </article>
  {/each}
</div>

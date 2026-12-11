<script>
  import { onMount, onDestroy } from 'svelte';
  import { dev } from '$app/environment';
  import { getConsent, setConsent, sendConsent, consentOpen } from '$lib/clarity.js';

  let visible = false;
  let shown = false;

  // Reopen request (footer "Cookie settings" link): show the banner again.
  $: if ($consentOpen && !visible) {
    visible = true;
    shown = false;
    requestAnimationFrame(() => requestAnimationFrame(() => (shown = true)));
  }

  onMount(() => {
    if (dev) return; // no Clarity and no banner in dev
    const saved = getConsent();
    if (saved) {
      if (saved === 'granted') sendConsent(saved); // only a remembered grant loads Clarity
    } else {
      visible = true;
      requestAnimationFrame(() => requestAnimationFrame(() => (shown = true)));
    }
  });

  // Tell the page the banner is up so it can reserve room at the bottom (see app.css).
  $: if (typeof document !== 'undefined') document.documentElement.classList.toggle('consent-open', visible);
  onDestroy(() => typeof document !== 'undefined' && document.documentElement.classList.remove('consent-open'));

  function choose(c) {
    setConsent(c);
    visible = false;
    consentOpen.set(false);
  }
</script>

{#if visible}
  <div class="consent" class:shown role="region" aria-label="Cookie consent">
    <p class="consent-text">This site uses cookies to understand how visitors use it.</p>
    <div class="consent-actions">
      <button type="button" class="consent-btn consent-no" on:click={() => choose('denied')}>No thanks</button>
      <button type="button" class="consent-btn consent-yes" on:click={() => choose('granted')}>Accept</button>
    </div>
  </div>
{/if}

<style>
  .consent {
    position: fixed;
    z-index: 50;
    left: 16px;
    bottom: 16px;
    width: min(360px, calc(100vw - 32px));
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px 16px;
    background: var(--bg-card);
    color: var(--ink);
    border: 0.5px solid var(--line);
    border-radius: 12px;
    box-shadow: var(--shadow-hover);
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.25s ease-out, transform 0.25s ease-out;
  }
  .consent.shown {
    opacity: 1;
    transform: none;
  }
  .consent-text {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--muted);
  }
  .consent-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
  .consent-btn {
    min-height: 44px;
    padding: 0 16px;
    white-space: nowrap;
    border-radius: 8px;
    border: 1px solid var(--accent);
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 13px;
    cursor: pointer;
    transition: background-color 0.15s ease-out, transform 0.1s ease-out;
  }
  .consent-btn:active {
    transform: scale(0.98);
  }
  .consent-yes {
    background: var(--accent);
    color: var(--bg);
  }
  .consent-yes:hover {
    background: color-mix(in srgb, var(--accent) 88%, var(--ink));
  }
  .consent-no {
    background: transparent;
    color: var(--ink);
    border-color: var(--line);
  }
  .consent-no:hover {
    background: var(--accent-soft);
  }
  @media (max-width: 480px) {
    .consent {
      left: 12px;
      bottom: 12px;
      width: calc(100vw - 24px);
      flex-direction: row;
      align-items: center;
      padding: 10px 12px;
    }
    .consent-text {
      flex: 1 1 auto;
      min-width: 0;
      font-size: 12px;
    }
    .consent-actions {
      flex: 0 0 auto;
      flex-direction: column;
      gap: 6px;
    }
    .consent-btn {
      min-height: 44px;
      padding: 0 12px;
      white-space: nowrap;
      width: 100%;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .consent {
      transition: none;
      transform: none;
    }
    .consent-btn {
      transition: none;
    }
    .consent-btn:active {
      transform: none;
    }
  }
</style>

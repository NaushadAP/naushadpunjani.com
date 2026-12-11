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
    <p class="consent-text">
      I use Microsoft Clarity to see how visitors use this site: clicks, scrolling and session replays. It sets cookies only if you accept.
      <a class="consent-link" href="/privacy">Privacy policy</a>
    </p>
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
  .consent-btn {
    background: transparent;
    color: var(--ink);
  }
  .consent-btn:hover {
    background: var(--accent-soft);
  }
  .consent-link {
    color: var(--ink);
    text-decoration: underline;
    text-underline-offset: 2px;
    padding: 2px 0;
  }
  .consent-link:hover {
    color: var(--accent);
  }
  .consent-actions {
    justify-content: stretch;
  }
  .consent-btn {
    flex: 1 1 0;
  }
  @media (max-width: 480px) {
    .consent {
      left: 12px;
      bottom: 12px;
      width: calc(100vw - 24px);
      padding: 14px;
      gap: 12px;
    }
    .consent-text {
      font-size: 12.5px;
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

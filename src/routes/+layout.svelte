<script>
  import '../app.css';
  import { page } from '$app/stores';
  import { config } from '$lib/config.js';
  import { theme } from '$lib/theme.js';
  import { afterNavigate } from '$app/navigation';
  import { tick } from 'svelte';
  import { openConsent } from '$lib/clarity.js';
  import ConsentBanner from '$lib/components/ConsentBanner.svelte';

  // Phone menu: one row on small screens, links in a panel below the header.
  let menuOpen = false;
  let menuButton;
  let menuNav;
  afterNavigate(() => (menuOpen = false));
  // Focus management: opening moves focus to the first link, Escape or the toggle closes and
  // returns focus to the toggle button.
  async function toggleMenu() {
    menuOpen = !menuOpen;
    if (menuOpen) {
      await tick();
      menuNav?.querySelector('a')?.focus();
    }
  }
  function onKey(e) {
    if (e.key === 'Escape' && menuOpen) {
      menuOpen = false;
      menuButton?.focus();
    }
  }

  const nav = [
    { href: '/', label: 'home' },
    { href: '/services', label: 'services' },
    { href: '/demos', label: 'demos' },
    { href: '/work', label: 'work' },
    { href: '/writing', label: 'writing' },
    { href: '/about', label: 'about' }
  ];

  $: currentPath = $page.url.pathname;

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: config.site.name,
    url: config.site.url,
    jobTitle: 'Solution Architect',
    email: `mailto:${config.contact.email}`,
    sameAs: [config.github.profileUrl, config.contact.linkedinUrl, config.devto.profileUrl]
  };
</script>

<svelte:head>
  {@html `<script type="application/ld+json">${JSON.stringify(personSchema).replace(/</g, '\\u003c')}<\/script>`}
</svelte:head>

<svelte:window on:keydown={onKey} />

<a href="#main-content" class="skip-link">Skip to main content</a>
<ConsentBanner />
<div class="min-h-screen flex flex-col">
  <header style="border-bottom: 0.5px solid var(--line);">
    <div class="container-prose flex items-center justify-between gap-x-6 py-2">
      <a href="/" class="font-serif" style="font-size: 18px; color: var(--ink); text-decoration: none; font-weight: 500; min-height: 44px; display: inline-flex; align-items: center;">
        naushad <span style="color: var(--accent);">.</span> punjani
      </a>
      <div class="flex items-center gap-x-2 md:gap-x-6">
        <nav class="hidden md:flex items-center gap-x-6" aria-label="Main">
          {#each nav as item}
            <a
              href={item.href}
              class="nav-link"
              class:active={currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))}
              aria-current={currentPath === item.href ? 'page' : undefined}
            >
              {item.label}
            </a>
          {/each}
        </nav>

        <button
          class="mode-toggle"
          on:click={() => theme.toggle()}
          aria-label="Toggle dark mode"
        >
          {#if $theme === 'light'}
            <!-- moon -->
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          {:else}
            <!-- sun -->
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
          {/if}
        </button>

        <button
          class="mode-toggle md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          bind:this={menuButton}
          on:click={toggleMenu}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            {#if menuOpen}
              <path d="M6 6l12 12M18 6L6 18" />
            {:else}
              <path d="M4 7h16M4 12h16M4 17h16" />
            {/if}
          </svg>
        </button>
      </div>
    </div>

    {#if menuOpen}
      <nav id="mobile-nav" bind:this={menuNav} class="md:hidden container-prose pb-3" aria-label="Main">
        <ul class="mobile-nav-list">
          {#each nav as item}
            <li>
              <a
                href={item.href}
                class="nav-link mobile-nav-link"
                class:active={currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))}
                aria-current={currentPath === item.href ? 'page' : undefined}
              >
                {item.label}
              </a>
            </li>
          {/each}
        </ul>
      </nav>
    {/if}
  </header>

  <main id="main-content" tabindex="-1" class="flex-1">
    <slot />
  </main>

  <footer style="border-top: 0.5px solid var(--line); margin-top: 4rem;">
    <div class="container-prose flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-6 font-mono" style="font-size: 12px; color: var(--muted);">
      <span>© {new Date().getFullYear()} Naushad Punjani · <span style="white-space: nowrap;">made by hand in islamabad</span><br />Vercel Analytics (no cookies); Microsoft Clarity only if you accept.</span>
      <div class="flex flex-wrap gap-x-4 gap-y-2">
        <a href="/terms" class="footer-link">terms</a>
        <a href="/privacy" class="footer-link">privacy</a>
        <a href="/accessibility" class="footer-link">accessibility</a>
        <a href={config.github.profileUrl} class="footer-link">github</a>
        <a href={config.contact.linkedinUrl} class="footer-link">linkedin</a>
        <a href={config.devto.profileUrl} class="footer-link">dev.to</a>
        <a href="mailto:{config.contact.email}" class="footer-link">email</a>
        <button type="button" class="footer-link" style="background: none; border: 0; padding: 0; font: inherit; cursor: pointer; text-align: left;" on:click={openConsent}>cookie settings</button>
      </div>
    </div>
  </footer>
</div>
<style>
  .skip-link {
    position: fixed;
    top: 8px;
    left: 8px;
    z-index: 100;
    padding: 12px 16px;
    background: var(--bg-card);
    color: var(--ink);
    border: 1px solid var(--accent);
    border-radius: 8px;
    font-family: 'JetBrains Mono', ui-monospace, monospace;
    font-size: 13px;
    text-decoration: none;
    transform: translateY(-200%);
  }
  .skip-link:focus {
    transform: none;
  }
  main:focus {
    outline: none;
  }
  .mobile-nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--line);
  }
  .mobile-nav-list li + li {
    border-top: 1px solid color-mix(in srgb, var(--line) 60%, transparent);
  }
  .mobile-nav-link {
    display: flex;
    width: 100%;
    font-size: 15px;
  }
</style>

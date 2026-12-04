<script>
  import Seo from '$lib/Seo.svelte';
  import { bookingUrl } from '$lib/services.js';

  // Facts only. Keep this list in step with the real system; no internal URLs or account names.
  const architecture = [
    { name: 'App', detail: 'Next.js (TypeScript) on Cloudflare Workers through the OpenNext adapter.' },
    { name: 'Data', detail: 'Cloudflare D1 (SQLite) with versioned migrations.' },
    { name: 'Login', detail: 'Cloudflare Access in front of the app. The Worker verifies the Access token on every request.' },
    { name: 'Agent API', detail: 'Each agent calls the API with its own token. The server keeps only a hash of each token, never the raw key, and each token maps to exactly one agent.' },
    { name: 'Budgets', detail: 'Each agent has a monthly token budget under a company cap. An agent that reaches its limit is paused and has to report instead of continuing.' },
    { name: 'Approvals', detail: 'Enforced on the server. Agents can request an approval; only the human can grant or deny it. No agent can approve its own or another agent\'s request.' },
    { name: 'Email', detail: 'Alerts go out through a Google Apps Script web app. Every request from the Worker is signed with HMAC, so the script rejects anything it did not expect.' },
    { name: 'Daily digest', detail: 'A scheduled cron job on the Worker expires stale items, retries failed mail and sends one morning summary.' }
  ];
</script>

<Seo
  title="Mission Control case study | Naushad Punjani, Solution Architect"
  description="How Solution Architect Naushad Punjani designed Mission Control: an AI agent team on Cloudflare Workers and D1 with per-agent budgets, human-only approvals and 898 automated tests."
  path="/work/mission-control"
  type="article"
/>

<article class="container-prose pt-16 pb-8">
  <div class="label-mono mb-4">
    <a href="/work" class="link">work</a> · case study · internal product
  </div>

  <h1 class="font-serif" style="font-size: clamp(32px, 5vw, 42px); line-height: 1.08; margin: 0 0 6px; font-weight: 500; text-wrap: balance;">
    Mission Control: an AI agent team run from <span class="marker">one task board</span>.
  </h1>

  <div class="font-hand" style="color: var(--accent); font-size: 20px; margin: 6px 0 22px; transform: rotate(-1.5deg); display: inline-block;">
    agents do the work, a human holds the keys
  </div>

  <p style="font-size: 16px; line-height: 1.7; max-width: 60ch; text-wrap: pretty;">
    Mission Control is my own product, not client work. It is the system my team of AI agents runs
    on, and the clearest example of how I design software: tight boundaries, small parts, and
    nothing important left to trust.
  </p>

  <div class="mt-12 space-y-5 leading-relaxed" style="font-size: 16px; text-wrap: pretty;">
    <h2 class="section-title">The problem</h2>
    <p>
      A solo founder wanted AI agents to plan, build, review and security-check software, without
      giving up control. Agents should move fast on routine work, but spending money, deploying, and
      approving anything had to stay with a human. Usage had to stay inside a fixed monthly budget.
    </p>

    <h2 class="section-title pt-6">The architecture</h2>
    <ul class="grid gap-3 sm:grid-cols-2" style="list-style: none; margin-top: 20px; padding: 0;">
      {#each architecture as a}
        <li class="card-raised p-5">
          <div class="label-mono mb-2" style="color: var(--accent);">{a.name}</div>
          <p style="font-size: 15px; line-height: 1.6; margin: 0;">{a.detail}</p>
        </li>
      {/each}
    </ul>
    <p>
      On top of this sit a task board with one owner per task, a chat per project where agents
      reply in their role, usage and logs per agent, and an installable web app for phones.
    </p>

    <h2 class="section-title pt-6">How it was delivered</h2>
    <p>
      Every change goes on its own branch, through automated tests, a code review and a security
      audit before anything is deployed. Each stage of the build ended with a security audit, and
      every production deploy and database change waited for the founder's explicit approval.
    </p>

    <h2 class="section-title pt-6">Results</h2>
    <ul class="grid gap-3 sm:grid-cols-3" style="list-style: none; margin-top: 20px; padding: 0;">
      <li class="card-raised p-5">
        <div class="price" style="font-size: 32px;">898</div>
        <p style="font-size: 15px; line-height: 1.5; margin: 8px 0 0;">automated tests, all passing</p>
      </li>
      <li class="card-raised p-5">
        <div class="price" style="font-size: 32px;">Every stage</div>
        <p style="font-size: 15px; line-height: 1.5; margin: 8px 0 0;">security audited, before every deploy</p>
      </li>
      <li class="card-raised p-5">
        <div class="price" style="font-size: 32px;">SSO</div>
        <p style="font-size: 15px; line-height: 1.5; margin: 8px 0 0;">runs on Cloudflare behind single sign-on</p>
      </li>
    </ul>

    <div class="flex flex-wrap gap-1.5 pt-2">
      {#each ['Next.js', 'TypeScript', 'Cloudflare Workers', 'OpenNext', 'D1', 'Cloudflare Access', 'Apps Script', 'Vitest'] as t}
        <span class="tag">{t}</span>
      {/each}
    </div>
  </div>
</article>

<div class="container-prose">
  <div class="divider"></div>
</div>

<section class="container-prose py-12">
  <div class="label-mono mb-4">
    <span class="status-dot"></span>want something like this?
  </div>
  <p style="font-size: 16px; line-height: 1.7; max-width: 60ch; margin-bottom: 24px; text-wrap: pretty;">
    I design and ship systems like this for clients, from small fixed-price builds to larger
    projects scoped by milestone.
  </p>
  <div class="flex flex-col sm:flex-row sm:items-center gap-x-5 gap-y-2">
    <a href={bookingUrl} target="_blank" rel="noopener noreferrer" class="btn btn-primary">
      book a 30-min call <span class="arrow" aria-hidden="true">→</span>
    </a>
    <div class="flex items-center gap-x-5">
      <a href="/services" class="link-action">services and prices</a>
      <a href="/demos" class="link-action">demos</a>
    </div>
  </div>
</section>

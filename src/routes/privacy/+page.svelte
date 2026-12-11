<script>
  import Seo from '$lib/Seo.svelte';
  import { openConsent } from '$lib/clarity.js';
</script>

<Seo
  title="Privacy Policy — Naushad Punjani"
  description="What data naushadpunjani.com collects and why."
  path="/privacy"
/>

<section class="container-prose py-12">
  <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">Privacy Policy</h1>
  <p class="mt-2 font-mono" style="font-size: 12px; color: var(--muted);">Last updated: December 11, 2026</p>

  <div class="mt-8 space-y-6 text-[color:var(--muted)] leading-relaxed">
    <p>
      This policy explains what data naushadpunjani.com collects and why. The site is run by
      Naushad Punjani, Islamabad, Pakistan. Contact:
      <a class="link" href="mailto:napunjani@gmail.com">napunjani@gmail.com</a>.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">What I collect</h2>
    <ul class="list-disc pl-5 space-y-3">
      <li>
        <strong class="text-[color:var(--ink)]">Usage analytics (Vercel Web Analytics).</strong>
        Counts of page views, referring sites, country, browser and device type. It does not use
        cookies and does not identify you personally.
      </li>
      <li>
        <strong class="text-[color:var(--ink)]">Behaviour analytics (Microsoft Clarity).</strong>
        I use Microsoft Clarity to see how visitors use the site, through behavioural metrics,
        heatmaps and session replay (clicks, scrolling and mouse movement on the page). Clarity
        uses first and third-party cookies and similar technologies. Text you type into fields is
        masked. Clarity is off by default: it only loads, and only sets cookies, after you click
        Accept on the cookie banner. If you choose No thanks it never loads. You can change your
        choice at any time with the
        <button type="button" class="link inline-link-button" on:click={openConsent}>Cookie settings</button>
        link in the footer. For more about how Microsoft collects and uses data, see the Microsoft
        Privacy Statement:
        <a class="link break-words" href="https://privacy.microsoft.com/privacystatement">https://privacy.microsoft.com/privacystatement</a>
        <span class="mt-3 block">I use Clarity only with your consent (GDPR Article 6(1)(a)). You can withdraw it at any time with the Cookie settings link in the footer; withdrawing does not affect use before you withdrew.</span>
        <span class="mt-3 block">Your choice is saved in your browser's local storage so the banner does not show on every page.</span>
        <span class="mt-3 block">If you withdraw, Clarity stops recording and its cookies on this site are removed. Data it had already collected may still be sent to Microsoft in the few seconds after you withdraw. Cookies Microsoft has already set on its own domains (such as clarity.ms and bing.com) stay until they expire; you can clear them in your browser settings.</span>
        <span class="mt-3 block">Microsoft may process Clarity data in the United States and other countries.</span>
        <span class="mt-3 block">Microsoft keeps Clarity data for a limited time and then deletes it; see Microsoft's <a class="link" href="https://learn.microsoft.com/en-gb/clarity/data-retention">Clarity data retention page</a>.</span>
      </li>
      <li>
        <strong class="text-[color:var(--ink)]">What you send me.</strong>
        If you email me or book a call through Calendly, I receive what you choose to share (name,
        email, message, meeting details). Calendly handles bookings under its own privacy policy.
      </li>
    </ul>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Why I use it</h2>
    <p>
      To understand which pages are useful, fix problems, improve the site, and reply to you. I do
      not sell your data and I do not use it for advertising.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">How long I keep it</h2>
    <p>
      Analytics data is kept by Vercel and Microsoft under their retention settings (Clarity keeps
      recordings for a limited period). Emails and booking details are kept as long as needed to
      deal with your enquiry or project.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Your rights</h2>
    <p>
      You can ask to see, correct or delete personal data I hold about you, or object to its use,
      by emailing <a class="link" href="mailto:napunjani@gmail.com">napunjani@gmail.com</a>. If you
      are in the EU or UK you can also complain to your local data protection authority. You can
      block cookies in your browser settings; the site still works.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Children</h2>
    <p>The site is not aimed at children under 16.</p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Changes</h2>
    <p>I may update this policy. The date at the top shows the latest version.</p>
    <p>
      Looking for the <a class="link" href="/apps/grain/privacy">privacy policy for the Grain Android app</a>?
    </p>
  </div>
</section>

<style>
  .inline-link-button {
    background: none;
    border: 0;
    border-bottom: 1.5px solid var(--line);
    padding: 0 0 1px;
    font: inherit;
    cursor: pointer;
  }
  .inline-link-button:hover {
    border-color: var(--accent);
  }
</style>

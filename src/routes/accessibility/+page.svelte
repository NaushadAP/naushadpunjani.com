<script>
  import Seo from '$lib/Seo.svelte';
</script>

<Seo
  title="Accessibility — Naushad Punjani"
  description="Accessibility statement for naushadpunjani.com: standard, what has been done, known limits and how to give feedback."
  path="/accessibility"
/>

<section class="container-prose py-12">
  <h1 class="text-3xl sm:text-4xl font-bold tracking-tight">Accessibility</h1>
  <p class="mt-2 font-mono" style="font-size: 12px; color: var(--muted);">Last updated: December 11, 2026</p>

  <div class="mt-8 space-y-6 text-[color:var(--muted)] leading-relaxed">
    <p>
      I want this site to be usable by everyone, including people who use screen readers, keyboard
      navigation, magnification or other assistive technology.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Standard</h2>
    <p>The site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">What I have done</h2>
    <ul class="list-disc pl-5 space-y-2">
      <li>Tested pages with automated checks (axe) and by keyboard only.</li>
      <li>
        Text and controls meet colour contrast requirements, images have text alternatives, and
        pages have a clear heading structure.
      </li>
      <li>
        Animations respect your device's "reduce motion" setting. Decorative 3D and motion effects
        are hidden from screen readers.
      </li>
    </ul>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Known limits</h2>
    <p>
      Some demo screenshots are images of software; their key content is described in the text
      around them.
    </p>

    <h2 class="text-xl font-semibold pt-4 -mb-3 text-[color:var(--ink)]">Feedback</h2>
    <p>
      If anything on the site is hard to use, email
      <a class="link" href="mailto:napunjani@gmail.com">napunjani@gmail.com</a> with the page and
      the problem. I aim to reply within 3 working days and will provide the information in another
      format if needed.
    </p>
  </div>
</section>

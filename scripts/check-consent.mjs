// Consent check: Clarity must not load or set cookies before consent.
// Usage: npm run build && node scripts/check-consent.mjs   (starts `vite preview` itself)
//        BASE_URL=http://localhost:4173 node scripts/check-consent.mjs
// Also saves banner screenshots to docs/screenshots (gitignored).
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const PORT = 4318;
const WIDTHS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 }
];
const TRACKER = /(clarity\.ms|bing\.com)/;
let failures = 0;
const ok = (cond, msg) => {
  console.log(`  ${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) failures++;
};

async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('server did not start');
}

async function run(browser, base, vp) {
  console.log(`\n== ${vp.width}px ==`);
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: vp.width < 800 ? 2 : 1 });
  const page = await ctx.newPage();
  let hits = [];
  page.on('request', (r) => TRACKER.test(r.url()) && hits.push(r.url()));
  const banner = page.getByRole('region', { name: 'Cookie consent' });
  const load = async () => {
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
  };
  const cookies = async () => (await ctx.cookies()).map((c) => c.name);

  await load();
  ok(await banner.isVisible(), 'banner visible on first visit');
  ok(hits.length === 0, `no clarity/bing requests before choice (${hits.length})`);
  ok((await cookies()).length === 0, `no cookies before choice (${(await cookies()).join(',')})`);
  await mkdir('docs/screenshots', { recursive: true });
  const shot = `docs/screenshots/consent-banner-${vp.width}.png`;
  await page.screenshot({ path: shot });
  console.log(`  screenshot ${shot}`);
  const boxes = await banner.getByRole('button').evaluateAll((els) =>
    els.map((e) => ({ h: Math.round(e.getBoundingClientRect().height), lines: Math.round(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight || 16)) , t: e.textContent, wrap: getComputedStyle(e).whiteSpace }))
  );
  ok(boxes.length === 2 && boxes[0].h === boxes[1].h, `buttons equal height (${boxes.map((b) => b.h).join(' vs ')})`);
  ok(boxes.every((b) => b.wrap === 'nowrap'), 'buttons are nowrap (single line)');

  // No thanks, then reload
  await banner.getByRole('button', { name: 'No thanks' }).click();
  await page.waitForTimeout(1000);
  ok(!(await banner.isVisible().catch(() => false)), 'banner hidden after No thanks');
  await load();
  ok(!(await banner.isVisible().catch(() => false)), 'banner hidden after reload (denied)');
  ok(hits.length === 0, `no clarity/bing requests after No thanks + reload (${hits.length})`);
  ok((await cookies()).length === 0, 'no cookies after No thanks + reload');

  // Cookie settings reopens, then Accept
  await page.getByRole('button', { name: /cookie settings/i }).click();
  await page.waitForTimeout(500);
  ok(await banner.isVisible(), 'Cookie settings reopens banner');
  await banner.getByRole('button', { name: 'Accept' }).click();
  await page.waitForTimeout(4000);
  ok(hits.length > 0, `clarity requests after Accept (${hits.length})`);
  ok((await cookies()).some((n) => n.startsWith('_cl')), `clarity cookies after Accept (${(await cookies()).join(',')})`);
  ok(!(await banner.isVisible().catch(() => false)), 'banner hidden after Accept');
  await load();
  ok(!(await banner.isVisible().catch(() => false)), 'banner hidden after reload (granted)');

  // Revoke via Cookie settings
  await page.getByRole('button', { name: /cookie settings/i }).click();
  await page.waitForTimeout(500);
  await banner.getByRole('button', { name: 'No thanks' }).click();
  await page.waitForTimeout(2500);
  console.log('  remaining cookies:', JSON.stringify((await ctx.cookies()).map((c) => c.name + '@' + c.domain)));
  const left = (await cookies()).filter((n) => /^(_clck|_clsk)$/.test(n));
  ok(left.length === 0, `Clarity first-party cookies (_clck,_clsk) cleared after revoke (${left.join(',') || 'none'})`);

  // Next load after revoke: nothing loads
  await ctx.clearCookies();
  hits = [];
  await load();
  ok(hits.length === 0, `no clarity/bing requests on next load after revoke (${hits.length})`);
  ok((await cookies()).length === 0, 'no cookies on next load after revoke');
  await ctx.close();
}

let server;
let base = process.env.BASE_URL;
if (!base) {
  base = `http://localhost:${PORT}`;
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], {
    stdio: ['ignore', 'ignore', 'inherit'],
    detached: true
  });
  await waitFor(base);
}
const browser = await chromium.launch();
try {
  for (const vp of WIDTHS) await run(browser, base, vp);
} finally {
  await browser.close();
  if (server) process.kill(-server.pid);
}
console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll consent checks passed');
process.exit(failures ? 1 : 0);

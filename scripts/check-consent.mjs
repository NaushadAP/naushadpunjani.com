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

async function portFree(port) {
  const { createServer } = await import('node:net');
  return new Promise((res) => {
    const s = createServer();
    s.once('error', () => res(false));
    s.once('listening', () => s.close(() => res(true)));
    s.listen(port);
  });
}

function killServer(server) {
  if (!server) return;
  try {
    process.kill(-server.pid);
  } catch {
    // already gone (ESRCH): nothing to stop
  }
}

async function waitFor(url, server) {
  for (let i = 0; i < 100; i++) {
    if (server && server.exitCode !== null) throw new Error(`preview server exited early (code ${server.exitCode}); run npm run build first`);
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('server did not start');
}

const SPY = () => {
  // Record every window.clarity(...) call (consentV2 payloads included).
  window.__clCalls = [];
  let fn;
  Object.defineProperty(window, 'clarity', {
    configurable: true,
    get: () => fn,
    set: (f) => {
      fn = typeof f === 'function'
        ? new Proxy(f, { apply(t, th, args) { try { window.__clCalls.push(JSON.parse(JSON.stringify(args))); } catch {} return Reflect.apply(t, th, args); } })
        : f;
    }
  });
};

async function run(browser, base, vp) {
  console.log(`\n== ${vp.width}px ==`);
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: vp.width < 800 ? 2 : 1 });
  await ctx.addInitScript(SPY);
  const page = await ctx.newPage();
  let hits = [];
  page.on('request', (r) => TRACKER.test(r.url()) && hits.push(r.url()));
  const banner = page.getByRole('region', { name: 'Cookie consent' });
  const load = async () => {
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.readyState === 'complete');
  };
  const cookies = async () => (await ctx.cookies()).map((c) => c.name);
  const hidden = async () => !(await banner.isVisible().catch(() => false));
  const clCalls = () => page.evaluate(() => window.__clCalls || []);

  await load();
  await banner.waitFor({ state: 'visible' });
  ok(await banner.isVisible(), 'banner visible on first visit');
  ok(/Microsoft Clarity/.test(await banner.innerText()) && (await banner.getByRole('link', { name: 'Privacy policy' }).getAttribute('href')) === '/privacy', 'banner names Clarity and links to /privacy');
  await page.waitForTimeout(1500); // settle: confirm nothing loads on its own
  ok(hits.length === 0, `no clarity/bing requests before choice (${hits.length})`);
  ok((await cookies()).length === 0, `no cookies before choice (${(await cookies()).join(',')})`);
  await mkdir('docs/screenshots', { recursive: true });
  const shot = `docs/screenshots/consent-banner-${vp.width}.png`;
  await page.screenshot({ path: shot });
  console.log(`  screenshot ${shot}`);
  const boxes = await banner.getByRole('button').evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect();
      const cs = getComputedStyle(e);
      return { h: Math.round(r.height), w: Math.round(r.width), wrap: cs.whiteSpace, style: [cs.backgroundColor, cs.color, cs.borderTopColor, cs.borderTopWidth, cs.fontSize, cs.fontWeight].join('|') };
    })
  );
  ok(boxes.length === 2 && boxes[0].h === boxes[1].h && boxes[0].style === boxes[1].style, `Accept and No thanks have equal size and style (${boxes.map((b) => b.w + 'x' + b.h).join(' vs ')})`);
  ok(boxes.every((b) => b.wrap === 'nowrap'), 'buttons are nowrap (single line)');

  // Tampered storage value: treated as no choice
  await page.evaluate(() => localStorage.setItem('np-consent', 'yes'));
  hits = [];
  await load();
  await banner.waitFor({ state: 'visible' });
  await page.waitForTimeout(1500);
  ok(await banner.isVisible(), 'tampered localStorage value ("yes") shows the banner');
  ok(hits.length === 0 && (await cookies()).length === 0, `tampered value loads nothing (${hits.length} requests)`);

  // No thanks, then reload
  await banner.getByRole('button', { name: 'No thanks' }).click();
  await banner.waitFor({ state: 'hidden' });
  ok(await hidden(), 'banner hidden after No thanks');
  await load();
  ok(await hidden(), 'banner hidden after reload (denied)');
  await page.waitForTimeout(1500);
  ok(hits.length === 0, `no clarity/bing requests after No thanks + reload (${hits.length})`);
  ok((await cookies()).length === 0, 'no cookies after No thanks + reload');

  // Cookie settings reopens, then Accept
  await page.getByRole('button', { name: /cookie settings/i }).click();
  await banner.waitFor({ state: 'visible' });
  ok(await banner.isVisible(), 'Cookie settings reopens banner');
  const req = page.waitForRequest((r) => TRACKER.test(r.url()), { timeout: 15000 }).catch(() => null);
  await banner.getByRole('button', { name: 'Accept' }).click();
  ok(!!(await req), `clarity requests after Accept (${hits.length})`);
  await page.waitForFunction(() => document.cookie.includes('_clck'), null, { timeout: 15000 }).catch(() => {});
  ok((await cookies()).some((n) => n.startsWith('_cl')), `clarity cookies after Accept (${(await cookies()).join(',')})`);
  ok(await hidden(), 'banner hidden after Accept');
  const grants = (await clCalls()).filter((c) => c[0] === 'consentv2' || c[0] === 'consentV2');
  console.log('  consent calls:', JSON.stringify(grants));
  ok(grants.length > 0, 'consentV2 call observed after Accept');
  ok(grants.every((c) => JSON.stringify(c).includes('"ad_Storage":"denied"')), 'ad_Storage stays denied on every consentV2 call');
  ok(grants.some((c) => JSON.stringify(c).includes('"analytics_Storage":"granted"')), 'analytics_Storage granted after Accept');

  // Revoke in the same session (no reload): no new tracker requests for 5 seconds
  await page.getByRole('button', { name: /cookie settings/i }).click();
  await banner.waitFor({ state: 'visible' });
  await banner.getByRole('button', { name: 'No thanks' }).click();
  await page.waitForFunction(() => !/(^|;\s*)_cl(ck|sk)=/.test(document.cookie), null, { timeout: 10000 }).catch(() => {});
  const all = await ctx.cookies();
  console.log('  remaining cookies:', JSON.stringify(all.map((c) => c.name + '@' + c.domain)));
  const gone = all.filter((c) => /^(_clck|_clsk)$/.test(c.name));
  ok(gone.length === 0, `_clck and _clsk are gone after revoke (${gone.map((c) => c.name).join(',') || 'none'})`);
  const thirdParty = all.filter((c) => /(clarity\.ms|bing\.com)$/.test(c.domain));
  console.log(`  third-party cookies still present after revoke (expected, they expire on their own): ${thirdParty.map((c) => c.name + '@' + c.domain).join(', ') || 'none'}`);
  // Clarity drains its upload queue for a few seconds after revoke (final collect POSTs of data
  // gathered before the revoke). Report that flush, then require 5 quiet seconds with no reload.
  const revokedAt = Date.now();
  let lastHit = revokedAt;
  hits = [];
  const seen = [];
  const onReq = (r) => {
    if (TRACKER.test(r.url())) {
      lastHit = Date.now();
      seen.push(`${((lastHit - revokedAt) / 1000).toFixed(1)}s ${r.method()} ${new URL(r.url()).host}${new URL(r.url()).pathname}`);
    }
  };
  page.on('request', onReq);
  while (Date.now() - lastHit < 5000 && Date.now() - revokedAt < 30000) await page.waitForTimeout(250);
  page.off('request', onReq);
  console.log(`  requests after revoke (final flush): ${seen.length ? seen.join(' | ') : 'none'}`);
  ok(Date.now() - lastHit >= 5000, `tracker requests stop after revoke and stay quiet for 5s, no reload (last at ${((lastHit - revokedAt) / 1000).toFixed(1)}s)`);
  ok(seen.every((x) => /POST [a-z]\.clarity\.ms\/collect$|GET c\.(clarity\.ms|bing\.com)\/c\.gif$/.test(x)), 'after revoke only collect flushes and the c.gif sync pixel (known Clarity behaviour, reported above); no script loads or other requests');
  const grants2 = (await clCalls()).filter((c) => JSON.stringify(c).toLowerCase().includes('consent'));
  ok(grants2.every((c) => !JSON.stringify(c).includes('"ad_Storage":"granted"')), 'ad_Storage never granted across the session');

  // Next load after revoke: nothing new loads (third-party cookies are left in place on purpose)
  hits = [];
  await load();
  await page.waitForTimeout(1500);
  ok(hits.length === 0, `no clarity/bing requests on next load after revoke (${hits.length})`);
  const after = (await cookies()).filter((n) => /^_cl(ck|sk)$/.test(n));
  ok(after.length === 0, 'no _clck/_clsk on next load after revoke');
  await ctx.close();
}

let server;
let base = process.env.BASE_URL;
if (!base) {
  base = `http://localhost:${PORT}`;
  if (!(await portFree(PORT))) {
    console.error(`Port ${PORT} is already in use (stale preview server?). Stop it and rerun.`);
    process.exit(2);
  }
  server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], {
    stdio: ['ignore', 'ignore', 'inherit'],
    detached: true
  });
  try {
    await waitFor(base, server);
  } catch (e) {
    console.error(e.message);
    killServer(server);
    process.exit(2);
  }
}
const browser = await chromium.launch();
try {
  for (const vp of WIDTHS) await run(browser, base, vp);
} finally {
  await browser.close();
  killServer(server);
}
console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll consent checks passed');
process.exit(failures ? 1 : 0);

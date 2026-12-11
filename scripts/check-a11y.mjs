// Accessibility check, WCAG 2.2 AA. Exits non-zero on any violation.
// Usage: npm run build && node scripts/check-a11y.mjs   (starts `vite preview` itself)
//        BASE_URL=http://localhost:4173 node scripts/check-a11y.mjs
//
// Per page, at 1440 and 390 wide, in light and dark themes:
//   axe (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) in these states:
//     banner   first visit, cookie banner showing
//     clean    consent already given, banner hidden
//     menu     (390 only) mobile menu open, banner hidden
//   keyboard walk (light theme, banner showing): skip link first and visible, every focus stop has a
//     visible focus indicator and is not covered, targets >= 24x24 (WCAG 2.5.8), no keyboard trap,
//     banner buttons reachable.
//   mobile menu (390): opens with Enter, focus moves into it, Escape closes and returns focus.
//   reduced motion: no running CSS animation/transition longer than 50ms with prefers-reduced-motion: reduce.
import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PORT = 4319;
const PAGES = [
  '/', '/services', '/demos', '/work', '/work/mission-control', '/work/web-builds',
  '/writing', '/about', '/projects', '/terms', '/privacy', '/accessibility'
];
const SIZES = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 }
];
const THEMES = ['light', 'dark'];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

let failures = 0;
let checks = 0;
const seenFails = new Map();
const fail = (where, msg) => {
  failures++;
  // Collapse repeats of the same problem on the same page state (e.g. 15 chips with one colour).
  const key = where + '|' + msg.replace(/:nth-child\(\d+\)/g, '').replace(/\d+x\d+ </, '<');
  if (seenFails.has(key)) return void seenFails.set(key, seenFails.get(key) + 1);
  seenFails.set(key, 1);
  console.log(`  FAIL ${where}: ${msg.slice(0, 260)}`);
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

async function open(browser, base, path, vp, theme, consent, extra = {}) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, ...extra });
  await ctx.addInitScript(([t, c]) => {
    try {
      localStorage.setItem('np-theme', t);
      if (c) localStorage.setItem('np-consent', c);
    } catch {}
  }, [theme, consent]);
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
  return { ctx, page };
}

async function axe(page, where) {
  checks++;
  const res = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  for (const v of res.violations) {
    for (const n of v.nodes) {
      fail(where, `${v.id} (${v.impact}) ${n.target.join(' ')} :: ${(n.failureSummary || '').split('\n')[1] || ''}`);
    }
  }
}

// Focus-walk helpers run in the page.
const describe = () => {
  const el = document.activeElement;
  if (!el || el === document.body || el === document.documentElement) return null;
  const r = el.getBoundingClientRect();
  const cs = getComputedStyle(el);
  const outlined = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
  const shadow = cs.boxShadow && cs.boxShadow !== 'none';
  const cx = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1);
  const cy = Math.min(Math.max(r.top + r.height / 2, 0), innerHeight - 1);
  const top = document.elementFromPoint(cx, cy);
  const inView = r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  return {
    name: `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''} "${(el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 30)}"`,
    key: el.tagName + '|' + Math.round(r.left + scrollX) + '|' + Math.round(r.top + scrollY),
    visibleRing: outlined || shadow,
    coveredBy: top ? top.tagName + '.' + String(top.className).slice(0, 30) : 'none',
    covered: !(top === el || el.contains(top) || (top && top.contains(el))),
    inView,
    w: Math.round(r.width),
    h: Math.round(r.height),
    inline: cs.display === 'inline',
    visible: r.width > 0 && r.height > 0 && cs.visibility !== 'hidden'
  };
};

async function keyboardWalk(page, where) {
  checks++;
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await page.mouse.move(0, 0);
  const seen = new Set();
  let first = true;
  let bannerStops = 0;
  const hasBanner = await page.evaluate(() => !!document.querySelector('[aria-label="Cookie consent"]'));
  const end = () => {
    if (hasBanner && bannerStops < 2) fail(where, 'consent banner buttons not reached by Tab');
  };
  for (let i = 0; i < 250; i++) {
    await page.keyboard.press('Tab');
    // wait for smooth scrolling to settle before measuring
    await page.evaluate(() => new Promise((res) => {
      let last = -1, same = 0, n = 0;
      const tick = () => {
        const y = scrollY + scrollX;
        same = y === last ? same + 1 : 0;
        last = y;
        if (same >= 3 || ++n > 60) res();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }));
    const d = await page.evaluate(describe);
    if (!d) return end(); // focus left the page: walked the full cycle
    if (first) {
      first = false;
      if (!/skip/i.test(d.name)) fail(where, `first tab stop is not the skip link (${d.name})`);
      if (!d.visibleRing || !d.inView || d.covered) fail(where, `skip link not visible on focus (${d.name})`);
    }
    if (seen.has(d.key)) return end(); // wrapped to start: no trap
    seen.add(d.key);
    if (!d.visible) fail(where, `focus on an invisible element ${d.name}`);
    if (!d.visibleRing) fail(where, `no visible focus indicator on ${d.name}`);
    if (d.covered) fail(where, `focused element is covered by ${d.coveredBy}: ${d.name}`);
    if (!d.inline && (d.w < 24 || d.h < 24)) fail(where, `target ${d.w}x${d.h} < 24x24: ${d.name}`);
    if (/No thanks|Accept/.test(d.name)) bannerStops++;
  }
  fail(where, 'keyboard trap suspected: 250 tab stops without leaving or wrapping');
}

async function bannerReach(page, where) {
  checks++;
  const n = await page.evaluate(() => {
    const b = document.querySelector('[aria-label="Cookie consent"]');
    return b ? b.querySelectorAll('button').length : 0;
  });
  if (n !== 2) fail(where, `expected 2 banner buttons, found ${n}`);
  let reached = new Set();
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  for (let i = 0; i < 250 && reached.size < 2; i++) {
    await page.keyboard.press('Tab');
    const t = await page.evaluate(() => {
      const el = document.activeElement;
      return el && el.closest('[aria-label="Cookie consent"]') ? el.textContent.trim() : '';
    });
    if (t) reached.add(t);
  }
  if (reached.size < 2) fail(where, `banner buttons reachable by Tab: ${[...reached].join(',') || 'none'}`);
}

async function skipLinkWorks(page, where) {
  checks++;
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.keyboard.press('Tab'); // first stop
  const name = await page.evaluate(() => document.activeElement?.textContent?.trim());
  if (!/skip/i.test(name || '')) return; // reported by the walk
  await page.keyboard.press('Enter');
  await page.waitForTimeout(200);
  const ok = await page.evaluate(() => {
    const m = document.getElementById('main-content');
    return !!m && (document.activeElement === m || m.contains(document.activeElement));
  });
  if (!ok) fail(where, 'skip link does not move focus to #main-content');
}

async function mobileMenu(page, where) {
  checks++;
  const btn = page.locator('button[aria-controls="mobile-nav"]');
  await btn.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(250);
  const inMenu = await page.evaluate(() => !!document.activeElement?.closest('#mobile-nav'));
  if (!inMenu) fail(where, 'focus did not move into the menu on open');
  if ((await btn.getAttribute('aria-expanded')) !== 'true') fail(where, 'aria-expanded not true when open');
  // tab order: menu links then on; shift-tab goes back to toggle
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  const closed = (await page.locator('#mobile-nav').count()) === 0;
  if (!closed) fail(where, 'Escape did not close the menu');
  const back = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'));
  if (back !== 'Open menu') fail(where, `focus not returned to the menu button after Escape (on: ${back})`);
  // toggle again with Space, close with the button
  await page.keyboard.press('Space');
  await page.waitForTimeout(250);
  if ((await page.locator('#mobile-nav').count()) !== 1) fail(where, 'Space did not open the menu');
  await page.getByRole('button', { name: 'Close menu' }).press('Enter');
  await page.waitForTimeout(250);
  if ((await page.locator('#mobile-nav').count()) !== 0) fail(where, 'Enter on the toggle did not close the menu');
}

async function reducedMotion(browser, base, path, where) {
  checks++;
  const { ctx, page } = await open(browser, base, path, SIZES[0], 'light', 'denied', { reducedMotion: 'reduce' });
  const bad = await page.evaluate(() =>
    document.getAnimations().filter((a) => {
      const t = a.effect?.getComputedTiming?.();
      if (!t) return false;
      const dur = typeof t.duration === 'number' ? t.duration : 0;
      return a.playState === 'running' && (dur > 50 || t.iterations === Infinity) && a.effect.target;
    }).map((a) => (a.effect.target.className || a.effect.target.tagName).toString().slice(0, 40))
  );
  if (bad.length) fail(where, `animations still running with reduced motion: ${[...new Set(bad)].join(', ')}`);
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
  for (const path of (process.env.ONLY ? process.env.ONLY.split(",") : PAGES)) {
    for (const vp of SIZES) {
      for (const theme of THEMES) {
        const tag = `${path} ${vp.width} ${theme}`;
        // banner showing
        let { ctx, page } = await open(browser, base, path, vp, theme, null);
        await axe(page, `${tag} [banner]`);
        if (theme === 'light') {
          await keyboardWalk(page, `${tag} [keyboard]`);
          await bannerReach(page, `${tag} [banner keys]`);
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.evaluate(() => document.activeElement && document.activeElement.blur());
          await skipLinkWorks(page, `${tag} [skip]`);
        }
        await ctx.close();
        // banner dismissed
        ({ ctx, page } = await open(browser, base, path, vp, theme, 'denied'));
        await axe(page, `${tag} [clean]`);
        if (vp.width < 768) {
          await page.getByRole('button', { name: 'Open menu' }).click();
          await page.waitForTimeout(300);
          await axe(page, `${tag} [menu open]`);
          if (theme === 'light') {
            await page.getByRole('button', { name: 'Close menu' }).click();
            await mobileMenu(page, `${tag} [menu keys]`);
          }
        }
        await ctx.close();
      }
    }
    await reducedMotion(browser, base, path, `${path} [reduced motion]`);
    console.log(`checked ${path}`);
  }
} finally {
  await browser.close();
  killServer(server);
}
console.log(failures ? `\n${failures} violation(s) in ${checks} checks` : `\n0 violations, ${checks} checks across ${(process.env.ONLY ? process.env.ONLY.split(",") : PAGES).length} pages x 2 sizes x 2 themes`);
process.exit(failures ? 1 : 0);

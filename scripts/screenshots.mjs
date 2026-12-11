// Full-page screenshots of key pages at desktop and mobile widths, for design review.
//
// Usage:
//   npm run build && npm run screenshots          (starts `vite preview` itself)
//   BASE_URL=http://localhost:5173 npm run screenshots   (use a server you already run)
//
// Output: docs/screenshots/<page>-<width>.png (gitignored). Light theme unless THEME=dark.

import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const PAGES = [
  { name: 'home', path: '/' },
  { name: 'services', path: '/services' },
  { name: 'demos', path: '/demos' },
  { name: 'mission-control', path: '/work/mission-control' },
  { name: 'terms', path: '/terms' },
  { name: 'privacy', path: '/privacy' },
  { name: 'accessibility', path: '/accessibility' }
];
const WIDTHS = [
  { width: 1440, height: 900 },
  { width: 390, height: 844 }
];
const OUT_DIR = 'docs/screenshots';
const PORT = 4317;
const THEME = process.env.THEME === 'dark' ? 'dark' : 'light';

async function waitFor(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // server not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not start at ${url} within ${timeoutMs} ms`);
}

async function main() {
  let server;
  let base = process.env.BASE_URL;
  if (!base) {
    base = `http://localhost:${PORT}`;
    // Run vite directly in its own process group so the whole tree is stopped at the end
    // (killing an npx wrapper can leave vite running and holding the port).
    server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort'], {
      stdio: ['ignore', 'ignore', 'inherit'],
      detached: true
    });
    server.on('exit', (code) => {
      if (code) console.error(`vite preview exited with code ${code}`);
    });
    await waitFor(base);
  }

  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const written = [];
  try {
    for (const vp of WIDTHS) {
      const context = await browser.newContext({
        viewport: vp,
        deviceScaleFactor: vp.width < 800 ? 2 : 1,
        colorScheme: THEME
      });
      // The site stores the theme in localStorage; set it before any page script runs.
      await context.addInitScript((t) => {
        try {
          localStorage.setItem('np-theme', t);
          localStorage.setItem('np-consent', 'denied'); // keep the banner out of full-page shots
        } catch {
          // ignore
        }
      }, THEME);
      const page = await context.newPage();
      for (const p of PAGES) {
        await page.goto(base + p.path, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Scroll through once so lazy-loaded images below the fold load before the full-page capture.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
          await Promise.all(
            [...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => (i.onload = i.onerror = r)))
          );
        });
        await page.waitForTimeout(400);
        const suffix = THEME === 'dark' ? '-dark' : '';
        const file = `${OUT_DIR}/${p.name}-${vp.width}${suffix}.png`;
        await page.screenshot({ path: file, fullPage: true });
        written.push(file);
      }
      if (vp.width < 800) {
        // Phone menu open, viewport only.
        await page.goto(base + '/', { waitUntil: 'networkidle' });
        await page.getByRole('button', { name: 'Open menu' }).click();
        const file = `${OUT_DIR}/menu-open-${vp.width}${THEME === 'dark' ? '-dark' : ''}.png`;
        await page.screenshot({ path: file });
        written.push(file);
      }
      await context.close();
    }
  } finally {
    await browser.close();
    if (server) {
      try {
        process.kill(-server.pid);
      } catch {
        // already stopped
      }
    }
  }
  console.log(written.join('\n'));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

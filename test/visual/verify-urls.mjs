import { preview } from 'astro';
import { chromium, webkit } from 'playwright';

const WIDTHS = [320, 360, 375, 384, 390, 393, 412, 414, 430, 445, 448, 600, 900, 1280];
const HEIGHT = 844;
const HOST = '127.0.0.1';

function checkLinks(width) {
  const errors = [];
  const root = document.documentElement;
  if (root.clientWidth !== width) errors.push(`unexpected viewport width ${root.clientWidth}px`);
  if (root.scrollWidth > root.clientWidth) {
    errors.push(`page overflows by ${root.scrollWidth - root.clientWidth}px`);
  }

  const rows = document.querySelectorAll('.links .row-link');
  const expected = Number(document.querySelector('.links')?.dataset.rowCount);
  if (!rows.length || rows.length !== expected) errors.push(`expected ${expected} links, found ${rows.length}`);

  for (const row of rows) {
    const url = row.getAttribute('href').replace(/^https:\/\/(www\.)?/, '');
    if (row.scrollWidth > row.clientWidth) errors.push(`${url} overflows its row`);

    // Read rendered lines independently of the markup used to suggest breaks
    const lines = new Map();
    const walk = document.createTreeWalker(row.querySelector('.target'), NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let node;
    while ((node = walk.nextNode())) {
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (!rect.width && !rect.height) continue;
        const top = Math.round(rect.top);
        lines.set(top, (lines.get(top) ?? '') + node.data[i]);
      }
    }
    const parts = [...lines.values()];
    if (parts.join('') !== url || parts.slice(0, -1).some(line => !line.endsWith('/'))) {
      errors.push(`invalid URL wrapping for ${url}: ${parts.join(' | ')}`);
    }
    const arrow = row.querySelector('.arrow').getClientRects();
    if (arrow.length !== 1 || Math.round(arrow[0].top) !== lines.keys().next().value) {
      errors.push(`arrow detached from ${url}`);
    }
  }
  return errors;
}

async function verify(engine, url) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: HEIGHT });
      const errors = await page.evaluate(checkLinks, width);
      const label = `${engine.name()} ${width}px`;
      if (errors.length) {
        console.error(`${label} FAIL  ${errors.join(', ')}`);
        process.exitCode = 1;
      } else {
        console.log(`${label} PASS`);
      }
    }
  } finally {
    await browser.close();
  }
}

const server = process.env.SITE_URL ? null : await preview({
  logLevel: 'silent',
  server: { host: HOST, port: 0 },
});
try {
  const url = process.env.SITE_URL || `http://${HOST}:${server.port}/`;
  for (const engine of [chromium, webkit]) await verify(engine, url);
} finally {
  await server?.stop();
}

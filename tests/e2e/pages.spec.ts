import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { demo, open, PAGES, watchErrors } from './helpers';
const sizes: [number, number][] = [[320, 568], [375, 667], [390, 844], [393, 852], [430, 932], [844, 390], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]];
test('every page fits every screen size without errors', async ({ page, isMobile }) => {
  test.skip(isMobile); test.setTimeout(240_000); const errors = watchErrors(page); await page.emulateMedia({ reducedMotion: 'reduce' }); await demo(page); const bad: string[] = [];
  for (const [width, height] of sizes) { await page.setViewportSize({ width, height }); for (const p of PAGES) { await open(page, p); const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); if (o > 0) bad.push(`${p} at ${width}: ${o}px`); } }
  expect(bad).toEqual([]); expect(errors).toEqual([]);
});
for (const scheme of ['light', 'dark'] as const) test(`no accessibility violations, ${scheme}`, async ({ page }) => {
  test.setTimeout(240_000); await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' }); await demo(page); const bad: string[] = [];
  for (const p of PAGES) { await open(page, p); await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; })); await page.waitForTimeout(80); const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze(); for (const v of r.violations) bad.push(`${p}: ${v.id} (${v.nodes.length}) ${v.nodes[0].target.join(' ')} ${v.nodes[0].any[0]?.message ?? ''}`); }
  expect(bad).toEqual([]);
});
test('Russian pages render without English headings or overflow', async ({ page }) => { test.setTimeout(120_000); await page.goto('/'); await page.getByRole('button', { name: 'Русский' }).click(); await page.getByRole('button', { name: /примере/ }).click(); await expect(page.getByText('Всё, что вы видите, вымышлено')).toBeVisible(); const bad: string[] = []; for (const p of PAGES) { await open(page, p); const h = await page.locator('main h1').first().innerText(); if (!/[А-Яа-я]/.test(h)) bad.push(`${p}: ${h}`); const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth); if (o > 0) bad.push(`${p}: overflow ${o}`); } expect(bad).toEqual([]); });
test('every internal link leads to a real page', async ({ page }) => { test.setTimeout(120_000); await demo(page); const seen = new Set<string>(); for (const p of PAGES) { await open(page, p); for (const h of await page.locator('a[href^="#/"]').evaluateAll((a) => a.map((x) => x.getAttribute('href')!))) seen.add(h.slice(2)); } const bad: string[] = []; for (const l of [...seen]) { await open(page, l); if (await page.getByText(/does not lead anywhere|not found/i).count()) bad.push(l); } expect(seen.size).toBeGreaterThan(80); expect(bad).toEqual([]); });

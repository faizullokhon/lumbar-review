import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { demo, open, setup, watchErrors } from './helpers';
const tour = (page: Page) => page.locator('dialog.tour');
const box = async (page: Page, css: string) => (await page.locator(css).boundingBox())!;
test('the first visit walks through six parts, once', async ({ page }) => {
  const errors = watchErrors(page); await setup(page, false); const view = page.viewportSize()!; const titles = ['Your shift starts here', 'Four small things a day', 'Your back in plain words', 'For the office', 'When not to wait', 'Keep a copy'];
  for (const [i, title] of titles.entries()) {
    const d = page.getByRole('dialog', { name: title }); await expect(d).toBeVisible(); await expect(d.getByText(`Quick tour, ${i + 1} of 6`)).toBeVisible(); await page.waitForTimeout(350);
    const c = await box(page, '.tour-card'), f = await box(page, '.tour-frame');
    expect(c.x).toBeGreaterThanOrEqual(0); expect(c.y).toBeGreaterThanOrEqual(0); expect(c.x + c.width).toBeLessThanOrEqual(view.width); expect(c.y + c.height).toBeLessThanOrEqual(view.height + 1);
    expect(f.width, `${title} points at something`).toBeGreaterThan(30); expect(f.height).toBeGreaterThan(30); expect(c.x < f.x + f.width && f.x < c.x + c.width && c.y < f.y + f.height && f.y < c.y + c.height, `${title}: the card covers what it explains`).toBe(false);
    await expect(d.getByRole('button', { name: i < 5 ? 'Next' : 'Got it' })).toBeFocused(); await d.getByRole('button', { name: i < 5 ? 'Next' : 'Got it' }).click();
  }
  await expect(tour(page)).toHaveCount(0); await page.reload(); await expect(page.getByRole('button', { name: /Start shift|Start an extra shift/ })).toBeVisible(); await page.waitForTimeout(300); await expect(tour(page)).toHaveCount(0);
  await open(page, 'settings'); await open(page, 'today'); await expect(tour(page)).toHaveCount(0); expect(errors).toEqual([]);
});
test('a reload in the middle does not bring the tour back, and settings can replay it', async ({ page }) => {
  await setup(page, false); await page.getByRole('button', { name: 'Next' }).click(); await page.reload(); await expect(page.locator('main h1')).toBeVisible(); await page.waitForTimeout(300); await expect(tour(page)).toHaveCount(0);
  await open(page, 'settings'); await page.getByRole('button', { name: 'Show the quick tour again' }).click(); await expect(page.getByRole('dialog', { name: 'Your shift starts here' })).toBeVisible();
  await page.keyboard.press('ArrowRight'); await expect(page.getByRole('dialog', { name: 'Four small things a day' })).toBeVisible(); await page.keyboard.press('ArrowLeft'); await expect(page.getByRole('dialog', { name: 'Your shift starts here' })).toBeVisible(); await page.keyboard.press('Escape'); await expect(tour(page)).toHaveCount(0);
});
test('trying the samples first does not show it twice', async ({ page }) => {
  await demo(page); await open(page, 'settings/data'); await page.getByRole('button', { name: 'Clear samples and set up' }).click(); await page.getByRole('button', { name: 'Set it up' }).click(); for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Continue' }).click(); await page.getByRole('button', { name: 'Open Today' }).click(); await expect(page.getByRole('button', { name: /Start shift|Start an extra shift/ })).toBeVisible(); await page.waitForTimeout(300); await expect(tour(page)).toHaveCount(0);
});
test('the tour is not offered while a warning sign is reported', async ({ page }) => {
  await setup(page); await open(page, 'check'); await page.getByText('Is anything new or unusual?').click(); await page.getByRole('button', { name: 'Numbness between the legs' }).click(); await page.keyboard.press('Escape'); await open(page, 'settings'); await expect(page.getByRole('button', { name: 'Show the quick tour again' })).toHaveCount(0);
});
for (const scheme of ['light', 'dark'] as const) test(`the tour is accessible, ${scheme}`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' }); await setup(page, false);
  for (let i = 0; i < 6; i++) { await page.waitForTimeout(80); const r = await new AxeBuilder({ page }).include('dialog.tour').analyze(); expect(r.violations.map((v) => `${i + 1}: ${v.id}`)).toEqual([]); if (i < 5) await page.getByRole('button', { name: 'Next' }).click(); }
});
test('the tour speaks Russian', async ({ page }) => {
  await page.goto('/'); await page.getByRole('button', { name: 'Русский' }).click(); await page.getByRole('button', { name: 'Настроить' }).click(); for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Дальше' }).click(); await page.getByRole('button', { name: 'Открыть «Сегодня»' }).click();
  await expect(page.getByRole('dialog', { name: 'Смена начинается здесь' })).toBeVisible(); await expect(page.getByText('Короткий обзор, 1 из 6')).toBeVisible();
});
test('in the morning the shift card names tonight\'s shift, and its hour labels never touch', async ({ page, isMobile }) => {
  test.skip(isMobile, 'sets its own widths'); await page.clock.install({ time: new Date('2027-01-01T06:28:00-06:00') }); await page.setViewportSize({ width: 600, height: 900 }); await demo(page);
  await expect(page.getByRole('heading', { name: 'Day off' })).toHaveCount(0); await expect(page.getByRole('heading', { name: /^Shift starts in/ })).toBeVisible();
  for (const width of [360, 520, 600, 760, 1100, 1440]) { await page.setViewportSize({ width, height: 900 }); await page.waitForTimeout(150); const gaps = await page.locator('main svg.spine-row').first().evaluate((svg) => { const b = [...svg.querySelectorAll('text')].map((t) => t.getBoundingClientRect()), o = svg.getBoundingClientRect(); return { gap: Math.min(...b.slice(1).map((r, i) => r.left - b[i].right)), left: b[0].left - o.left }; }); expect(gaps.gap, `${width} px`).toBeGreaterThan(4); expect(gaps.left, `${width} px`).toBeGreaterThanOrEqual(0); }
});

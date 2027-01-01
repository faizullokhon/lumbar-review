import { expect, type Page } from '@playwright/test';
export const NIGHT = new Date('2026-01-05T12:00:00Z'); // Monday 17:00 in Dushanbe
export const PAGES = ['today', 'shift', 'shift/schedule', 'shift/guide', 'shift/history', 'check', 'check/history', 'check/function', 'check/medicines', 'exercises', 'exercises/mine', 'exercises/bird-dog', 'exercises/press-up', 'session', 'progress', 'back', 'back?level=L5-S1', 'back/reports', 'back/history', 'doctor', 'doctor/care', 'doctor/tried', 'doctor/files', 'report', 'journal', 'sleep', 'desk', 'activities', 'activities/prayer', 'videos', 'treatments', 'evidence', 'evidence/sources', 'evidence/method', 'glossary', 'warning', 'settings', 'settings/data', 'settings/about'];
export function watchErrors(page: Page) { const e: string[] = []; page.on('pageerror', (x) => e.push(x.message)); page.on('console', (m) => { if (m.type() === 'error') e.push(m.text()); }); return e; }
/** The first-run tour must appear exactly here, once. Every test then works on a page where it must not come back. */
export async function skipTour(page: Page) { const d = page.getByRole('dialog', { name: 'Your shift starts here' }); await expect(d).toBeVisible(); await d.getByRole('button', { name: 'Skip' }).click(); await expect(page.locator('dialog.tour')).toHaveCount(0); }
export async function demo(page: Page, tour = true) { await page.goto('/'); await page.getByRole('button', { name: /sample data/ }).click(); await expect(page.getByText('Everything you see is invented')).toBeVisible(); if (tour) await skipTour(page); }
/** Set up as the target user: 17:00 to 03:00, Monday to Saturday, clock of Dushanbe on a computer set to Chicago. */
export async function setup(page: Page, tour = true) {
  await page.goto('/'); await page.getByRole('button', { name: 'Set it up' }).click(); await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Which city’s clock does your shift follow?').selectOption('Asia/Dushanbe'); await page.getByRole('button', { name: 'Continue' }).click(); await page.getByRole('button', { name: 'Open Today' }).click(); await expect(page.locator('main h1')).toBeVisible(); if (tour) await skipTour(page);
}
export async function open(page: Page, to: string) { await page.evaluate((x) => { location.hash = `#/${x}`; }, to); await expect(page.locator('main h1, .player h1').first()).toBeVisible(); await page.waitForTimeout(60); }

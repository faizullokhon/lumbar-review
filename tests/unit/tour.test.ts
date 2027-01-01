import { describe, expect, it } from 'vitest';
import { cleanSettings } from '../../src/lib/shape';
import { placeCard, tourSteps, type Box } from '../../src/lib/tour';
const overlap = (a: Box, b: Box) => a.left < b.left + b.width && b.left < a.left + a.width && a.top < b.top + b.height && b.top < a.top + a.height;
describe('first-run tour', () => {
  const phone = { width: 390, height: 844 }, desk = { width: 1440, height: 900 }, card = { width: 366, height: 200 };
  it('puts the card inside the screen and off the highlighted part', () => {
    const cases: [Box, typeof phone, boolean][] = [[{ left: 10, top: 78, width: 370, height: 420 }, phone, false], [{ left: 300, top: 780, width: 80, height: 60 }, phone, false], [{ left: 250, top: 8, width: 90, height: 48 }, phone, false], [{ left: 12, top: 790, width: 210, height: 48 }, desk, true], [{ left: 12, top: 280, width: 210, height: 150 }, desk, true], [{ left: 1180, top: 20, width: 100, height: 50 }, desk, false]];
    for (const [box, view, beside] of cases) { const p = placeCard(box, card, view, beside), c = { ...p, ...card }; expect(overlap(box, c)).toBe(false); expect(p.left).toBeGreaterThanOrEqual(12); expect(p.top).toBeGreaterThanOrEqual(12); expect(p.left + card.width).toBeLessThanOrEqual(view.width - 12); expect(p.top + card.height).toBeLessThanOrEqual(view.height - 12); }
  });
  it('stays on screen when nothing fits', () => { const p = placeCard({ left: 0, top: 0, width: 390, height: 844 }, card, phone); expect(p.top + card.height).toBeLessThanOrEqual(844 - 12); expect(p.top).toBeGreaterThanOrEqual(12); });
  it('is short, and written in both languages', () => { expect(tourSteps.length).toBeLessThanOrEqual(6); for (const s of tourSteps) for (const x of [s.title, s.text, ...(s.viaMenu ? [s.viaMenu] : [])]) { expect(x.en.length).toBeGreaterThan(5); expect(x.ru).toMatch(/[а-яё]/i); expect(x.en.length).toBeLessThan(170); } });
  it('has not been shown on a new device, and the mark survives a backup', () => { expect(cleanSettings({}).toured).toBe(false); expect(cleanSettings({ toured: true }).toured).toBe(true); expect(cleanSettings({ toured: 'yes' }).toured).toBe(false); });
});

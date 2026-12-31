import { useEffect, useState } from 'react';
import { pick, trNow } from './i18n';
import { kindHint, kindName } from './labels';
import type { Shift } from './model';
import { dueItem, openShift, type PlanItem } from './shift';
import { getState, put, useStore } from './store';
import { MIN } from './time';

/** One shared clock. Browsers slow timers in hidden tabs to about once a minute, which is enough here. */
export function useNow(every = 15_000) {
  const [now, set] = useState(() => Date.now());
  useEffect(() => {
    const tick = () => set(Date.now()); const id = setInterval(tick, every);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick); };
  }, [every]);
  return now;
}
export const canNotify = () => typeof Notification !== 'undefined';
let audio: AudioContext | null = null;
export function chime(high = 660) {
  try {
    audio ??= new AudioContext(); void audio.resume(); const t = audio.currentTime;
    [high, high * 1.25].forEach((f, i) => { const o = audio!.createOscillator(), g = audio!.createGain(); o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t + i * 0.16); g.gain.linearRampToValueAtTime(0.12, t + i * 0.16 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.16 + 0.5); o.connect(g).connect(audio!.destination); o.start(t + i * 0.16); o.stop(t + i * 0.16 + 0.55); });
  } catch { /* sound is optional */ }
}
async function notify(item: PlanItem) {
  const s = getState().settings;
  if (s.sound) chime();
  if (!s.notifications || !canNotify() || Notification.permission !== 'granted') return;
  const title = s.privacy ? trNow('Reminder', 'Напоминание') : item.title || pick(kindName[item.kind], s.lang);
  const o: NotificationOptions = { body: s.privacy ? '' : pick(kindHint[item.kind], s.lang), tag: 'lumbar-break', icon: './icon-192.png', silent: !s.sound };
  const reg = await navigator.serviceWorker?.getRegistration().catch(() => undefined);
  if (reg) void reg.showNotification(title, o); else new Notification(title, o);
}
/** Runs once at the top of the app. Fires at most once for each due item, across tabs. */
export function useReminders() {
  const now = useNow(10_000); const shifts = useStore((s) => s.shifts); const settings = useStore((s) => s.settings);
  const open = openShift(shifts); const due = open ? dueItem(settings, open, now) : null;
  const key = due && open ? `${open.id}:${due.item.id}:${Math.max(due.since, open.snoozeUntil ?? 0)}` : '';
  useEffect(() => {
    if (!key || !due) return;
    try { if (localStorage.getItem('lumbar-fired') === key) return; localStorage.setItem('lumbar-fired', key); } catch { /* private mode */ }
    void notify(due.item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

export const shiftActions = {
  done(x: Shift, i: PlanItem) { return put('shifts', { ...x, snoozeUntil: null, breaks: [...x.breaks, { at: Date.now(), kind: i.kind, status: 'done', minutes: i.minutes, itemId: i.generated ? undefined : i.id }] }); },
  skip(x: Shift, i: PlanItem) { return put('shifts', { ...x, snoozeUntil: null, breaks: [...x.breaks, { at: Date.now(), kind: i.kind, status: 'skipped', minutes: 0, itemId: i.generated ? undefined : i.id }] }); },
  snooze(x: Shift, min: number) { return put('shifts', { ...x, snoozeUntil: Date.now() + min * MIN }); },
  pause(x: Shift) { return put('shifts', { ...x, pauses: [...x.pauses, { from: Date.now(), to: null }] }); },
  resume(x: Shift) { return put('shifts', { ...x, pauses: x.pauses.map((p) => (p.to === null ? { ...p, to: Date.now() } : p)) }); },
  position(x: Shift, pos: 'sit' | 'stand') { return put('shifts', { ...x, positions: [...x.positions, { at: Date.now(), pos }] }); },
  quiet(x: Shift, min: number | null) { return put('shifts', { ...x, quietUntil: min === null ? null : Date.now() + min * MIN }); },
  end(x: Shift, at = Date.now()) { return put('shifts', { ...x, endedAt: at, pauses: x.pauses.map((p) => (p.to === null ? { ...p, to: at } : p)) }); },
};

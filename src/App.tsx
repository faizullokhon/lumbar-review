import { Activity, BookOpen, CalendarClock, ChartLine, ClipboardList, Dumbbell, Eye, EyeOff, HeartPulse, House, LampDesk, Library, Menu, MoonStar, NotebookPen, OctagonAlert, PersonStanding, Pill, Play, ScanLine, Search, Settings as Cog, SquareLibrary, Stethoscope, MonitorOff, type LucideIcon } from 'lucide-react';
import { Component, lazy, Suspense, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import type { T } from './content/types';
import { Failed } from './components/Crash';
import { Logo } from './components/Logo';
import { Tour } from './components/Tour';
import { Btn, Dialog, IconBtn, LinkBtn, Notice } from './components/ui';
import { useI18n } from './lib/i18n';
import { useNow, useReminders } from './lib/reminders';
import { href, useRoute } from './lib/router';
import { activeWarning } from './lib/safety';
import { clearError, dismissToast, load, saveSettings, useStore } from './lib/store';
import { clock } from './lib/time';
import { Today } from './pages/Today';

const lazyPage = <K extends string>(f: () => Promise<Record<K, ComponentType<{ id: string }>>>, k: K) => lazy(async () => ({ default: (await f())[k] }));
interface Nav { path: string; name: T; icon: LucideIcon; page: ComponentType<{ id: string }>; keep?: boolean }
const n = (path: string, en: string, ru: string, icon: LucideIcon, page: ComponentType<{ id: string }>): Nav => ({ path, name: { en, ru }, icon, page });
const daily: Nav[] = [
  n('today', 'Today', 'Сегодня', House, Today),
  n('shift', 'Shift and routine', 'Смена и режим', CalendarClock, lazyPage(() => import('./pages/ShiftPage'), 'ShiftPage')),
  n('check', 'Check in', 'Самочувствие', HeartPulse, lazyPage(() => import('./pages/Symptoms'), 'Symptoms')),
  n('exercises', 'Exercises', 'Упражнения', Dumbbell, lazyPage(() => import('./pages/Exercises'), 'Exercises')),
  n('progress', 'Progress', 'Динамика', ChartLine, lazyPage(() => import('./pages/Progress'), 'Progress')),
];
const mine: Nav[] = [
  n('back', 'My back and MRI', 'Моя спина и МРТ', ScanLine, lazyPage(() => import('./pages/Back'), 'Back')),
  n('doctor', 'Doctor visits', 'Визиты к врачу', Stethoscope, lazyPage(() => import('./pages/Doctor'), 'Doctor')),
  n('journal', 'Journal', 'Дневник', NotebookPen, lazyPage(() => import('./pages/Journal'), 'JournalPage')),
];
const learn: Nav[] = [
  n('sleep', 'Sleep after nights', 'Сон после смены', MoonStar, lazyPage(() => import('./pages/Sleep'), 'SleepPage')),
  n('desk', 'Workstation', 'Рабочее место', LampDesk, lazyPage(() => import('./pages/Desk'), 'Desk')),
  n('activities', 'Everyday activities', 'Повседневные дела', PersonStanding, lazyPage(() => import('./pages/Learn'), 'Activities')),
  n('videos', 'Videos', 'Видео', Play, lazyPage(() => import('./pages/Videos'), 'Videos')),
  n('treatments', 'Treatment options', 'Варианты лечения', Pill, lazyPage(() => import('./pages/Learn'), 'Treatments')),
  n('evidence', 'Evidence', 'Доказательства', Library, lazyPage(() => import('./pages/Learn'), 'Evidence')),
  n('glossary', 'Glossary', 'Словарь терминов', BookOpen, lazyPage(() => import('./pages/Learn'), 'Glossary')),
];
const always: Nav[] = [
  n('warning', 'Warning signs', 'Тревожные признаки', OctagonAlert, lazyPage(() => import('./pages/Warning'), 'Warning')),
  n('settings', 'Settings', 'Настройки', Cog, lazyPage(() => import('./pages/Settings'), 'SettingsPage')),
];
const hidden: Nav[] = [
  n('report', 'Medical summary', 'Сводка для врача', ClipboardList, lazyPage(() => import('./pages/Report'), 'Report')),
  n('session', 'Session', 'Тренировка', Activity, lazyPage(() => import('./pages/Player'), 'Player')),
  n('welcome', 'Set up', 'Настройка', SquareLibrary, lazyPage(() => import('./pages/Welcome'), 'Welcome')),
];
const all = [...daily, ...mine, ...learn, ...always, ...hidden];
const SearchDialog = lazy(async () => ({ default: (await import('./pages/Search')).SearchDialog }));

function NavList({ items, current, onGo }: { items: Nav[]; current: string; onGo?: () => void }) {
  const { t } = useI18n();
  return <>{items.map((i) => <a key={i.path} data-tour={`nav-${i.path}`} className={`nav-item ${i.path === 'warning' ? 'alert' : ''}`} href={href(i.path)} onClick={onGo} aria-current={current === i.path ? 'page' : undefined}><i.icon size={20} aria-hidden />{t(i.name)}</a>)}</>;
}
function Groups({ current, onGo }: { current: string; onGo?: () => void }) {
  const { tr } = useI18n();
  return <><div>
    <NavList items={daily} current={current} onGo={onGo} /></div>
    <div data-tour="mine"><h2>{tr('My record', 'Мои данные')}</h2><NavList items={mine} current={current} onGo={onGo} /></div>
    <div><h2>{tr('Learn', 'Справочник')}</h2><NavList items={learn} current={current} onGo={onGo} /></div>
    <div><NavList items={always} current={current} onGo={onGo} /></div></>;
}

class Boundary extends Component<{ children: ReactNode; label: string; retry: string }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <Notice kind="warn"><p>{this.props.label}</p><p style={{ marginTop: 12 }}><Btn onClick={() => location.reload()}>{this.props.retry}</Btn></p></Notice>;
  }
}
function useAppearance() {
  const { theme, motion, privacy, lang } = useStore((s) => s.settings); const ready = useStore((s) => s.ready);
  useEffect(() => {
    if (!ready) return;
    const q = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => { document.documentElement.dataset.theme = theme === 'system' ? (q.matches ? 'dark' : 'light') : theme; };
    apply(); q.addEventListener('change', apply);
    try { localStorage.setItem('lumbar-theme', theme); localStorage.setItem('lumbar-motion', motion); } catch { /* storage blocked */ }
    document.documentElement.dataset.motion = motion; document.documentElement.dataset.privacy = privacy ? 'on' : 'off'; document.documentElement.lang = lang;
    return () => q.removeEventListener('change', apply);
  }, [theme, motion, privacy, lang, ready]);
}
function HideScreen({ onBack }: { onBack: () => void }) {
  const now = useNow(1000); const { tr } = useI18n(); const tz = useStore((s) => s.settings.tz); const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);
  return <dialog ref={ref} className="hide-dialog" aria-label={tr('Clock', 'Часы')} onCancel={(e) => { e.preventDefault(); onBack(); }}><button type="button" autoFocus className="hide-screen" onClick={onBack} aria-label={tr('Clock. Press to return.', 'Часы. Нажмите, чтобы вернуться.')}><span className="clocky">{clock(now, tz)}</span></button></dialog>;
}

export function App() {
  const route = useRoute(); const { t, tr } = useI18n(); useAppearance(); useReminders();
  const { ready, error, settings, toast, broken, hidden: damaged } = useStore((s) => s);
  const [menu, setMenu] = useState(false); const [search, setSearch] = useState(false); const [hide, setHide] = useState(false); const [offline, setOffline] = useState(!navigator.onLine);
  const [tour, setTour] = useState(false); const main = useRef<HTMLElement>(null); const first = useRef(true);
  const page = all.find((x) => x.path === route.path);
  const needsSetup = ready && !settings.onboarded && !['welcome', 'warning'].includes(route.path);
  const current = needsSetup ? all.find((x) => x.path === 'welcome')! : page;
  const title = current ? t(current.name) : tr('Page not found', 'Страница не найдена');

  // Opens once, on the first visit to Today after the set-up. It is marked as shown at that moment, so a reload does not bring it back.
  // A reported warning sign always comes first.
  const tourDue = ready && !broken && settings.onboarded && !settings.toured && route.path === 'today' && !activeWarning(settings.flagged);
  useEffect(() => { if (tourDue) { setTour(true); void saveSettings({ toured: true }); } }, [tourDue]);
  useEffect(() => { if (route.path !== 'today') setTour(false); }, [route.path]);
  useEffect(() => { document.title = hide ? tr('Clock', 'Часы') : settings.privacy ? tr('Notes', 'Заметки') : `${title} · Lumbar`; }, [title, settings.privacy, tr, hide]);
  useEffect(() => { if (first.current) { first.current = false; return; } window.scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }, [route.path, route.id, needsSetup]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!document.querySelector('.hide-dialog')) setSearch(true); }
      if (e.altKey && e.code === 'KeyH') { e.preventDefault(); setHide((v) => !v); }
    };
    const on = () => setOffline(!navigator.onLine);
    addEventListener('keydown', k); addEventListener('online', on); addEventListener('offline', on);
    return () => { removeEventListener('keydown', k); removeEventListener('online', on); removeEventListener('offline', on); };
  }, []);

  if (broken) return <Failed />;
  if (!ready) return <div className="main" aria-busy="true"><p className="muted" role="status">{tr('Opening your records…', 'Открываем ваши записи…')}</p></div>;
  const tools = <>
    <IconBtn label={tr('Search', 'Поиск')} onClick={() => setSearch(true)}><Search size={21} /></IconBtn>
    <IconBtn data-tour="office" label={tr('Office privacy: blur my values', 'Приватный режим: размыть мои данные')} pressed={settings.privacy} onClick={() => saveSettings({ privacy: !settings.privacy })}>{settings.privacy ? <EyeOff size={21} /> : <Eye size={21} />}</IconBtn>
    <IconBtn data-tour="office" label={tr('Hide the screen now (Alt+H)', 'Скрыть экран (Alt+H)')} onClick={() => setHide(true)}><MonitorOff size={21} /></IconBtn>
  </>;
  const Page = current?.page;
  return <>
    <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{tr('Skip to content', 'К содержанию')}</a>
    <div className="app">
      <aside className="side"><a className="brand" href={href('today')}><Logo />Lumbar</a>{!needsSetup && <nav aria-label={tr('Main', 'Основное меню')}><Groups current={route.path} /></nav>}</aside>
      <div>
        <header className="top"><a className="brand grow" style={{ padding: 0 }} href={href('today')}><Logo size={26} />Lumbar</a>{tools}
          <a className="icon" data-tour="top-warning" style={{ color: 'var(--danger)' }} href={href('warning')} aria-label={tr('Warning signs', 'Тревожные признаки')}><OctagonAlert size={22} /></a></header>
        <main className="main" id="main" tabIndex={-1} ref={main}>
          <div className="desk-tools">{tools}</div>
          <div className="page">
            {settings.demo && !needsSetup && <div style={{ marginBottom: 20 }} className="no-print"><Notice kind="warn"><p><strong>{tr('Sample data.', 'Пример данных.')}</strong> {tr('Everything you see is invented. Nothing here belongs to a real person.', 'Всё, что вы видите, вымышлено и не относится к реальному человеку.')} <a href={href('settings/data')}>{tr('Clear it and start', 'Очистить и начать')}</a></p></Notice></div>}
            {offline && <p className="small muted no-print" role="status" style={{ marginBottom: 12 }}>{tr('You are offline. Everything except videos still works.', 'Нет сети. Работает всё, кроме видео.')}</p>}
            {error && <div style={{ marginBottom: 20 }}><Notice kind="danger"><p>{tr('Your last change could not be saved. If the device is full, free some storage, then try again.', 'Последнее изменение не сохранилось. Если на устройстве мало места, освободите его и попробуйте снова.')}</p><p className="small muted">{error}</p><Btn kind="quiet" onClick={() => { clearError(); void load(); }}>{tr('Reload my records', 'Перечитать записи')}</Btn></Notice></div>}
            {damaged > 0 && <div style={{ marginBottom: 20 }} className="no-print"><Notice kind="warn"><p>{tr(`Damaged entries that cannot be shown: ${damaged}. They stay in this browser but are not part of backups.`, `Повреждённых записей, которые нельзя показать: ${damaged}. Они остаются в этом браузере, но не попадают в резервные копии.`)}</p></Notice></div>}
            <Boundary key={route.path} label={tr('This page ran into a problem. Your records are safe on this device.', 'На странице произошла ошибка. Ваши записи на устройстве не пострадали.')} retry={tr('Reload', 'Перезагрузить')}>
              <Suspense fallback={<p className="muted" role="status">{tr('Loading…', 'Загрузка…')}</p>}>
                {Page ? <Page id={route.id} /> : <div className="stack"><h1>{title}</h1><p>{tr('This link does not lead anywhere in version 2.', 'В версии 2 такой страницы нет.')}</p><LinkBtn to="today" kind="primary">{tr('Go to Today', 'На главную')}</LinkBtn></div>}
              </Suspense>
            </Boundary>
          </div>
        </main>
      </div>
    </div>
    {!needsSetup && <nav className="tabbar" aria-label={tr('Quick menu', 'Быстрое меню')}>
      {([['today', tr('Today', 'Сегодня'), House], ['shift', tr('Shift', 'Смена'), CalendarClock], ['check', tr('Check in', 'Отметка'), HeartPulse], ['exercises', tr('Exercises', 'Упражн.'), Dumbbell]] as const).map(([p, l, I]) => <a key={p} href={href(p)} aria-current={route.path === p ? 'page' : undefined}><I size={22} aria-hidden /><span>{l}</span></a>)}
      <button type="button" data-tour="more" onClick={() => setMenu(true)} aria-haspopup="dialog"><Menu size={22} aria-hidden /><span>{tr('More', 'Ещё')}</span></button></nav>}
    {menu && <Dialog title={tr('All pages', 'Все разделы')} onClose={() => setMenu(false)}><nav className="stack" aria-label={tr('All pages', 'Все разделы')}><Groups current={route.path} onGo={() => setMenu(false)} /></nav></Dialog>}
    {search && <Suspense fallback={null}><SearchDialog onClose={() => setSearch(false)} /></Suspense>}
    {toast && <div className="toast" role="status"><span>{toast.text}</span>{toast.undo && <button type="button" onClick={() => { toast.undo?.(); dismissToast(); }}>{tr('Undo', 'Отменить')}</button>}</div>}
    {tour && !needsSetup && <Tour onDone={() => setTour(false)} />}
    {hide && <HideScreen onBack={() => setHide(false)} />}
  </>;
}

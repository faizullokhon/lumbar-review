import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { Crash } from './components/Crash';
import { load } from './lib/store';

void load();
createRoot(document.getElementById('root')!).render(<Crash><App /></Crash>);
if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }); });
}

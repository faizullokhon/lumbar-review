import '@fontsource-variable/golos-text/wght.css';
import '@fontsource-variable/literata/wght.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { load } from './lib/store';

void load();
createRoot(document.getElementById('root')!).render(<App />);
if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => { void navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }); });
}

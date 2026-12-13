import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const url = new URL(window.location.href);

if (url.pathname === '/' && url.searchParams.get('lang') === 'ar') {
  url.pathname = '/ar/';
  url.searchParams.delete('lang');
  window.location.replace(url);
} else {
  const rootEl = document.getElementById('root')!;
  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, <App lang={lang} />);
  } else {
    createRoot(rootEl).render(<App lang={lang} />);
  }
}

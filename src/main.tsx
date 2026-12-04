import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const url = new URL(window.location.href);

if (url.pathname === '/' && url.searchParams.get('lang') === 'ar') {
  url.pathname = '/ar/';
  url.searchParams.delete('lang');
  window.location.replace(url);
} else {
  createRoot(document.getElementById('root')!).render(<App lang={lang} />);
}

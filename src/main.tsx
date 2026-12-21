import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import {Stats} from './components/Stats';
import {Thanks} from './components/Thanks';
import './index.css';

// The pinned stages depend on scroll position; always start at the top.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const path = location.pathname;
const page = path.startsWith('/thanks') ? <Thanks /> : path.startsWith('/stats') ? <Stats /> : null;
if (page) {
  document.title = path.startsWith('/stats') ? 'Hood · Downloads' : 'Thanks for buying Hood';
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {page ?? <App />}
  </StrictMode>,
);

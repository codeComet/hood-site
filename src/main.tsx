import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App';
import {Stats} from './components/Stats';
import {Impressum, Privacy} from './components/Impressum';
import {Thanks} from './components/Thanks';
import './index.css';

// The pinned stages depend on scroll position; always start at the top.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const path = location.pathname;
const page = path.startsWith('/thanks') ? <Thanks /> : path.startsWith('/stats') ? <Stats /> : path.startsWith('/impressum') ? <Impressum /> : path.startsWith('/privacy') ? <Privacy /> : null;
if (page) {
  document.title = path.startsWith('/stats') ? 'Hood · Downloads' : path.startsWith('/impressum') ? 'Hood · Impressum' : path.startsWith('/privacy') ? 'Hood · Privacy' : 'Thanks for buying Hood';
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />');
}

const root = document.getElementById('root')!;
if (page) {
  // index.html carries the prerendered home page; these pages replace it.
  createRoot(root).render(<StrictMode>{page}</StrictMode>);
} else {
  hydrateRoot(
    root,
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

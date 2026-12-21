import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import {Thanks} from './components/Thanks';
import './index.css';

// The pinned stages depend on scroll position; always start at the top.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const isThanks = location.pathname.startsWith('/thanks');
if (isThanks) {
  document.title = 'Thanks for buying Hood';
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex" />');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isThanks ? <Thanks /> : <App />}
  </StrictMode>,
);

import {StrictMode} from 'react';
import {renderToString} from 'react-dom/server';
import App from './App';

/** Build-time render of the home page, so crawlers get the full text without running JS. */
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );

import {createElement, startTransition} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Chronos application root was not found.');
}

const root = rootElement;
const app = createElement(App);

function mount() {
  startTransition(() => {
    if (root.dataset.ssr === 'true') {
      hydrateRoot(root, app);
    } else {
      createRoot(root).render(app);
    }
  });
}

if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
  requestIdleCallback(() => mount(), { timeout: 1500 });
} else {
  setTimeout(mount, 0);
}

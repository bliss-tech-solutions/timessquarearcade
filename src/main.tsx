import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { initSmoothScroll } from './lib/motion';
import App from './App';

// Smooth scrolling must exist before components subscribe to it
initSmoothScroll();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

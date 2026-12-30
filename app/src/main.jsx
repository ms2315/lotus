import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { App } from './App.jsx';

if (location.hostname.endsWith('.netlify.app')) document.documentElement.dataset.host = 'netlify';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

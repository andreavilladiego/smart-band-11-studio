
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ToastProvider } from './state/ToastContext';
import { WorkshopProvider } from './state/WorkshopContext';
import { LanguageProvider } from './state/LanguageContext';
import './styles/tokens.css';
import './styles/app.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('No se encontró el elemento principal de la aplicación.');
}

createRoot(container).render(
  <StrictMode>
    <LanguageProvider>
      <ToastProvider>
        <WorkshopProvider>
          <App />
        </WorkshopProvider>
      </ToastProvider>
    </LanguageProvider>
  </StrictMode>,
);

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { App } from './app/App';
import { store } from './app/store';
import { NotificationDeliveryProvider } from './features/notifications/system/NotificationDeliveryProvider';
import { ThemeProvider } from './shared/theme/ThemeContext';
import { ToastProvider } from './shared/ui/Toast/ToastProvider';
import './i18n';
import './styles/global.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root was not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <NotificationDeliveryProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </NotificationDeliveryProvider>
      </ThemeProvider>
    </Provider>
  </StrictMode>,
);

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { TicketProvider } from './context/TicketContext';
import { EventsProvider } from './context/EventsContext';
import { NotificationsProvider } from './context/NotificationsContext';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <NotificationsProvider>
        <EventsProvider>
          <TicketProvider>
            <App />
          </TicketProvider>
        </EventsProvider>
      </NotificationsProvider>
    </AuthProvider>
  </React.StrictMode>
);

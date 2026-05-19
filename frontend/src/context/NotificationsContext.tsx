import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as signalR from '@microsoft/signalr';
import api from '../services/api';

export interface Notification {
  id: number;
  message: string;
  createdAt: string;
  isRead: boolean;
  eventTitle?: string;
}

interface NotificationsContextValue {
  notifications: Notification[];
  unreadCount: number;
  refreshNotifications: () => Promise<void>;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const refreshNotifications = async () => {
    try {
      const response = await api.get('/Notification');
      setNotifications(response.data);
    } catch (error) {
      console.error('Failed to load notifications', error);
    }
  };

  useEffect(() => {
    refreshNotifications();

    const connection = new signalR.HubConnectionBuilder()
      .withUrl('http://localhost:5126/hubs/notifications')
      .withAutomaticReconnect()
      .build();

    connection.on('ReceiveNotification', () => {
      refreshNotifications();
    });

    connection.on('TicketsUpdated', () => {
      window.dispatchEvent(new CustomEvent('tickets-updated'));
    });

    connection.start()
      .then(() => {
        const token = localStorage.getItem('token');
        if (token) {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const userId = payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
          if (userId) {
            connection.invoke('JoinUserGroup', userId).catch(console.error);
          }
        }
      })
      .catch(console.error);

    return () => {
      connection.stop();
    };
  }, []);

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount: notifications.filter(n => !n.isRead).length,
        refreshNotifications
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used inside NotificationsProvider');
  return ctx;
}


import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import * as signalR from '@microsoft/signalr';
import api from '../services/api';

export interface Event {
  id: string;
  title: string;
  description: string;
  venue: string;
  category: string;
  date: string;
  price: number;
  totalTickets: number;
  availableTickets: number;
  image: string;
  organizerName: string;
  attachments?: any[];
  time?: string;
  location?: string;
  organizerId?: string;
  status?: string;
}

interface EventsContextValue {
  events: Event[];
  approvedEventIds: Set<string>;
  rejectedEventIds: Set<string>;
  approveEvent: (id: string) => void;
  rejectEvent: (id: string) => void;
  deleteEvent: (id: string) => Promise<void>;
  updateEvent: (id: string, data: Partial<Event>) => Promise<void>;
  addEvent: (event: any) => Promise<void>;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  refreshEvents: () => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [approvedEventIds, setApprovedEventIds] = useState<Set<string>>(new Set());
  const [rejectedEventIds, setRejectedEventIds] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<string[]>([]);

  const refreshEvents = useCallback(async () => {
    const response = await api.get('/Event');
    const mapped = response.data.map((event: any) => ({
      id: String(event.id),
      title: event.title,
      description: event.description,
      venue: event.venue,
      category: event.category,
      date: event.eventDate,
      price: event.ticketPrice,
      totalTickets: event.totalTickets,
      availableTickets: event.availableTickets,
      image: event.imageUrl ? `http://localhost:5183/${event.imageUrl}` : 'https://placehold.co/600x400',
      organizerName: event.organizerName || event.organizer?.fullName || event.organizer?.fullname || 'Unknown Organizer',
      organizerId: String(event.organizerId || ''),
      status: 'Active',
      attachments: event.attachments || [],
    }));
    setEvents(mapped);
    setApprovedEventIds(new Set(mapped.map((e: Event) => e.id)));
  }, []);

  useEffect(() => {
    refreshEvents();

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(import.meta.env.VITE_SIGNALR_URL || `${(import.meta.env.VITE_API_URL || "http://localhost:5126/api").replace(/\/api$/, "")}/hubs/notifications`)
      .withAutomaticReconnect()
      .build();

    ["EventApproved", "EventUpdated", "EventDeleted", "EventCreated"].forEach(eventName => {
      connection.on(eventName, () => {
        refreshEvents();
      });
    });

    connection.start().catch(console.error);

    return () => {
      connection.stop();
    };
  }, [refreshEvents]);

  const approveEvent = useCallback((id: string) => {
    setApprovedEventIds(prev => new Set([...prev, id]));
  }, []);

  const rejectEvent = useCallback((id: string) => {
    setRejectedEventIds(prev => new Set([...prev, id]));
  }, []);

  const deleteEvent = useCallback(async (id: string) => {
    await api.delete(`/Event/${id}`);
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const updateEvent = useCallback(async (id: string, data: Partial<Event>) => {
    const formData = new FormData();

    formData.append('title', data.title || '');
    formData.append('description', data.description || '');
    formData.append('venue', data.venue || '');
    formData.append('category', data.category || '');
    formData.append('eventDate', data.date || '');
    formData.append('ticketPrice', String(data.price || 0));
    formData.append('totalTickets', String(data.totalTickets ?? (data as any).capacity ?? 0));

    if ((data as any).imageFile) {
      formData.append('image', (data as any).imageFile);
    }

    if ((data as any).attachment) {
      formData.append('attachment', (data as any).attachment);
    }

    await api.put(`/Event/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    await refreshEvents();
  }, [refreshEvents]);

  const addEvent = useCallback(async (event: any) => {
    const formData = new FormData();
    Object.keys(event).forEach(key => {
      if (event[key] !== undefined && event[key] !== null) {
        const mappedKey = key === 'price' ? 'ticketPrice' : key === 'capacity' ? 'totalTickets' : key === 'date' ? 'eventDate' : key === 'imageFile' ? 'image' : key;
        formData.append(mappedKey, event[key]);
      }
    });

    await api.post('/Event', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    await refreshEvents();
  }, [refreshEvents]);

  const toggleFavorite = useCallback(async (id: string) => {
    await api.post(`/Favorite/${id}`);
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  }, []);

  return (
    <EventsContext.Provider value={{
      events,
      approvedEventIds,
      rejectedEventIds,
      approveEvent,
      rejectEvent,
      deleteEvent,
      updateEvent,
      addEvent,
      favorites,
      toggleFavorite,
      refreshEvents,
    }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) throw new Error('useEvents must be used within EventsProvider');
  return context;
}

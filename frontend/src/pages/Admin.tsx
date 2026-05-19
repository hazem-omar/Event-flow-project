import React, { useEffect, useState } from 'react';
import * as signalR from '@microsoft/signalr';
import api from '../services/api';
import Sidebar from '../components/Sidebar';

type Organizer = {
  id: number;
  fullName?: string;
  name?: string;
  email: string;
  status: string;
};

type EventItem = {
  id: number;
  title: string;
  venue?: string;
  organizerName?: string;
  status: string;
};

export default function Admin() {
  const [pendingOrganizers, setPendingOrganizers] = useState<Organizer[]>([]);
  const [pendingEvents, setPendingEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);

      const [orgRes, eventRes] = await Promise.all([
        api.get('/Admin/organizers/pending'),
        api.get('/Admin/events/pending')
      ]);

      setPendingOrganizers(orgRes.data || []);
      setPendingEvents(eventRes.data || []);
      setError('');
    } catch (err: any) {
      console.error(err);
      setError('Failed to load admin data. Make sure you are logged in as admin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(import.meta.env.VITE_SIGNALR_URL || `${(import.meta.env.VITE_API_URL || "http://localhost:5126/api").replace(/\/api$/, "")}/hubs/notifications`)
      .withAutomaticReconnect()
      .build();

    ["EventCreated", "EventApproved", "EventRejected", "OrganizerUpdated", "PendingOrganizerCreated"].forEach(eventName => {
      connection.on(eventName, () => {
        loadData();
      });
    });

    connection.start().catch(console.error);

    return () => {
      connection.stop();
    };
  }, []);

  const approveOrganizer = async (id: number) => {
    await api.post(`/Admin/organizers/approve/${id}`);
    setPendingOrganizers(prev => prev.filter(org => org.id !== id));
  };

  const rejectOrganizer = async (id: number) => {
    await api.post(`/Admin/organizers/reject/${id}`);
    setPendingOrganizers(prev => prev.filter(org => org.id !== id));
  };

  const approveEvent = async (id: number) => {
    await api.post(`/Admin/events/approve/${id}`);
    setPendingEvents(prev => prev.filter(event => event.id !== id));
  };

  const rejectEvent = async (id: number) => {
    await api.post(`/Admin/events/reject/${id}`);
    setPendingEvents(prev => prev.filter(event => event.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar type="admin" />

      <div className="ml-64 flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-lg font-semibold">Loading...</div>
        ) : (
          <>
            <div className="bg-white rounded-xl shadow p-6 mb-10">
              <h2 className="text-2xl font-bold mb-6">
                Pending Organizers ({pendingOrganizers.length})
              </h2>

              {pendingOrganizers.length === 0 ? (
                <p>No pending organizers.</p>
              ) : (
                <div className="space-y-4">
                  {pendingOrganizers.map((org) => (
                    <div
                      key={org.id}
                      className="flex justify-between items-center border p-4 rounded-lg"
                    >
                      <div>
                        <h3 className="font-bold text-lg">
                          {org.fullName || org.name}
                        </h3>
                        <p>{org.email}</p>
                        <p>Status: {org.status}</p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => approveOrganizer(org.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => rejectOrganizer(org.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-2xl font-bold mb-6">
                Pending Events ({pendingEvents.length})
              </h2>

              {pendingEvents.length === 0 ? (
                <p>No pending events.</p>
              ) : (
                <div className="space-y-4">
                  {pendingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex justify-between items-center border p-4 rounded-lg"
                    >
                      <div>
                        <h3 className="font-bold text-lg">{event.title}</h3>
                        <p>{event.venue}</p>
                        <p>Organizer: {event.organizerName}</p>
                        <p>Status: {event.status}</p>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => approveEvent(event.id)}
                          className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                          Approve
                        </button>

                        <button
                          onClick={() => rejectEvent(event.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Plus, Search, Filter, Edit3, Trash2, Eye, MoreVertical, Calendar, Ticket, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import CreateEventForm from '../components/CreateEventForm';
import Sidebar from '../components/Sidebar';
import { useEvents } from '../context/EventsContext';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function MyEvents() {
  const { deleteEvent, updateEvent, addEvent } = useEvents();
  const [events, setEvents] = useState<any[]>([]);
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      deleteEvent(id);
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleEdit = (event: any) => { setEditingEvent(event); setShowForm(true); };
  const handleCloseForm = () => { setShowForm(false); setEditingEvent(null); loadEvents(); };

  const categories = ['All', 'Music', 'Tech', 'Workshop', 'Social'];

  const loadEvents = async () => {
    const response = await api.get('/Event/organizer/my-events');
    const mapped = response.data.map((event: any) => ({
      id: String(event.id),
      title: event.title,
      description: event.description,
      venue: event.venue,
      category: event.category,
      date: event.eventDate,
      image: event.imageUrl ? `http://localhost:5183/${event.imageUrl}` : 'https://placehold.co/600x400',
      organizerId: String(event.organizerId || ''),
      status: event.status,
      sold: (event.totalTickets || 0) - (event.availableTickets || 0),
      capacity: event.totalTickets || 0,
      revenue: ((event.totalTickets || 0) - (event.availableTickets || 0)) * (event.ticketPrice || 0),
      ticketPrice: event.ticketPrice || 0,
    }));

    setEvents(mapped);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Events are already filtered from backend by logged-in organizer id
  const organizerEvents = events;

  const filtered = organizerEvents.filter(e => {
    const qMatch = !searchText || e.title.toLowerCase().includes(searchText.toLowerCase()) || e.venue.toLowerCase().includes(searchText.toLowerCase());
    const cMatch = categoryFilter === 'All' || e.category === categoryFilter || e.category.toLowerCase().includes(categoryFilter.toLowerCase());
    return qMatch && cMatch;
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar type="organizer" onCreateEvent={() => { setEditingEvent(null); setShowForm(true); }} />
      <div className="ml-64 flex-1 p-8 animate-fade-in max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">My Events</h1>
            <p className="text-slate-500 font-bold text-sm">Manage, update, and track your pulse experiences.</p>
          </div>
          <button onClick={() => { setEditingEvent(null); setShowForm(true); }}
            className="px-6 py-3 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl transition-all active:scale-95 flex items-center gap-2 group text-sm">
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />Create Event
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white border border-slate-200 rounded-[32px] p-4 mb-8 flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-2 w-full lg:w-96 bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search your events..." value={searchText} onChange={e => setSearchText(e.target.value)}
              className="bg-transparent border-none p-0 text-sm font-bold w-full focus:ring-0 placeholder:text-slate-300" />
          </div>
          <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
            <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100">
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategoryFilter(cat)}
                  className={cn("px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all",
                    categoryFilter === cat ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600")}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">📭</p>
            <h3 className="text-xl font-black text-slate-700 mb-2">No events found</h3>
            <p className="text-slate-500 font-medium">Try adjusting your search or create a new event.</p>
            <button onClick={() => { setSearchText(''); setCategoryFilter('All'); }} className="mt-6 px-8 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all">Clear filters</button>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-[40px] overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Event Details</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Status</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Sales</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(event => (
                    <tr key={event.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-5">
                          <div className="w-20 h-14 rounded-2xl overflow-hidden shadow-sm shrink-0 border border-slate-100">
                            <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div>
                            <h3 className="font-black text-slate-900 mb-1">{event.title}</h3>
                            <p className="text-xs text-slate-400 font-bold flex items-center gap-1.5 uppercase tracking-wide">
                              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>{event.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm font-bold text-slate-700"><Calendar className="w-3.5 h-3.5 text-slate-400" />{event.date}</div>
                          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase tracking-widest rounded-md border border-emerald-200">{event.status}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm font-black text-slate-900"><Ticket className="w-3.5 h-3.5 text-primary" />{event.sold} / {event.capacity}</div>
                          <div className="text-xs font-bold text-emerald-600">Revenue: ${event.revenue}</div>
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min((event.sold / event.capacity) * 100, 100)}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/event/${event.id}`} className="p-2.5 bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all" title="View Event">
                            <Eye className="w-5 h-5" />
                          </Link>
                          <button onClick={() => handleEdit(event)} className="p-2.5 bg-slate-50 text-slate-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all" title="Edit Event">
                            <Edit3 className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleDelete(event.id)} className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Delete Event">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Showing {filtered.length} of {events.length} events</p>
              <div className="flex gap-2">
                <button className="p-2 rounded-xl bg-white border border-slate-200 text-slate-300 cursor-not-allowed"><ChevronLeft className="w-5 h-5" /></button>
                <button className="p-2 rounded-xl bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 transition-all"><ChevronRight className="w-5 h-5" /></button>
              </div>
            </div>
          </div>
        )}

        <AnimatePresence>
          {showForm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleCloseForm} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
              <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[48px] shadow-2xl p-8 md:p-12">
                <CreateEventForm onClose={handleCloseForm} initialData={editingEvent} isUpdate={!!editingEvent}
                  onSave={(newEvent) => { if (!editingEvent) addEvent(newEvent); else updateEvent(editingEvent.id, newEvent); }} />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

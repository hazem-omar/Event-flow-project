import React, { useEffect, useState } from 'react';
import { Ticket, Heart, Star, MapPin, ExternalLink, ChevronRight, QrCode, Download, Edit3, X, Check, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import EventCard from '../components/EventCard';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import { useEvents } from '../context/EventsContext';
import { Link } from 'react-router-dom';
import api from '../services/api';

function CalIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Edit Profile Modal
// ---------------------------------------------------------------------------
function EditProfileModal({ user, onClose, onSave }: { user: any; onClose: () => void; onSave: (data: any) => void }) {
  const [name, setName] = useState(user?.name || '');
  const [location, setLocation] = useState('San Francisco, CA');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, location });
    setSaved(true);
    setTimeout(onClose, 1200);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={e => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl">
        {saved ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4"><Check className="w-8 h-8 text-emerald-600" /></div>
            <h3 className="text-xl font-black text-slate-900">Profile Updated!</h3>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-900">Edit Profile</h3>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 font-bold transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location</label>
                <input value={location} onChange={e => setLocation(e.target.value)} className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 font-bold transition-all" />
              </div>
              <button type="submit" className="w-full py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary/90 transition-all active:scale-95">Save Changes</button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'tickets' | 'favorites' | 'reviews'>('tickets');
  const [selectedTicket, setSelectedTicket] = useState<any>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [profileData, setProfileData] = useState({ name: '', location: 'San Francisco, CA' });
  const [downloadedTicketId, setDownloadedTicketId] = useState<string | null>(null);
  const [reviews, setReviews] = useState<any[]>([]);

  const { tickets: contextTickets } = useTickets();
  const { user } = useAuth();
  const { favorites, events } = useEvents();

  const displayName = profileData.name || user?.name || 'User';
  const allTickets = [...contextTickets];
  const combinedTickets = [...allTickets];

  const favEvents = events.filter(e => favorites.includes(e.id));

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const response = await api.get('/Review/my-reviews');
      setReviews(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };


  const handleDownloadPDF = (ticket: any) => {
    setDownloadedTicketId(ticket.id);
    setTimeout(() => setDownloadedTicketId(null), 2000);
    // In production: generate real PDF. Here we trigger a print-friendly view.
    const content = `EVENTPULSE TICKET\n\nEvent: ${ticket.eventTitle || ticket.event?.title}\nDate: ${ticket.eventDate || ticket.event?.date}\nVenue: ${ticket.venue || ticket.event?.venue}\nTicket ID: ${ticket.id}\nType: $Ticket\n\nPresent this ticket at the entrance.`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `ticket-${ticket.id}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-fade-in bg-surface-bright min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:items-end gap-10 mb-16 pb-12 border-b border-slate-200/60">
          <div className="relative group">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative z-10">
              <img src={user?.avatar} alt="User" className="w-full h-full object-cover" />
            </div>
            <button onClick={() => setShowEditModal(true)}
              className="absolute -bottom-2 -right-2 bg-primary text-white p-3 rounded-2xl shadow-lg z-20 hover:scale-110 transition-transform" title="Edit profile">
              <Edit3 className="w-5 h-5" />
            </button>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-60"></div>
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4">
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">{displayName}</h1>
              <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-lg w-fit mx-auto md:mx-0">Premium Explorer</span>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-slate-500 font-bold text-sm">
              <div className="flex items-center gap-2"><Ticket className="w-4 h-4" />{combinedTickets.length} Tickets</div>
              <div className="flex items-center gap-2"><Heart className="w-4 h-4" />{favEvents.length} Favorites</div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4" />{profileData.location}</div>
            </div>
          </div>
          <button onClick={() => setShowEditModal(true)}
            className="px-8 py-3 bg-white border-2 border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-2 text-sm shadow-sm">
            <Edit3 className="w-4 h-4" />Edit Profile
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-12 border-b border-slate-200 pb-px">
          {['tickets', 'favorites', 'reviews'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab as any)}
              className={cn("pb-6 px-1 text-sm font-black uppercase tracking-widest transition-all relative", activeTab === tab ? "text-primary" : "text-slate-400 hover:text-slate-600")}>
              {tab}
              {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />}
            </button>
          ))}
        </div>

        <div className="min-h-[400px]">
          {/* TICKETS */}
          {activeTab === 'tickets' && (
            combinedTickets.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-4xl mb-4">🎫</p>
                <h3 className="text-xl font-black text-slate-700 mb-2">No tickets yet</h3>
                <p className="text-slate-500 font-medium mb-6">Discover events and book your first experience.</p>
                <Link to="/" className="px-8 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all">Browse Events</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {combinedTickets.map((ticket: any) => {
                  const event = events.find(e => String(e.id) === String(ticket.eventId || ticket.event?.id));
                  if (!event) return null;
                  return (
                    <motion.div layoutId={`ticket-${ticket.id}`} key={ticket.id} onClick={() => setSelectedTicket({ ...ticket, event })}
                      className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer border border-slate-100 group">
                      <div className="p-2">
                        <div className="aspect-[16/9] rounded-[24px] overflow-hidden relative">
                          <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                          <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                            <span className="text-white font-black text-xs uppercase tracking-widest">Ticket</span>
                            {ticket.qrCodeUrl ? <img src={ticket.qrCodeUrl} alt="QR" className="w-12 h-12 bg-white p-1 rounded-lg" /> : <QrCode className="text-white w-8 h-8 opacity-80" />}
                          </div>
                        </div>
                      </div>
                      <div className="p-6 pt-4">
                        <h3 className="text-lg font-black text-slate-900 mb-2 line-clamp-1 group-hover:text-primary transition-colors">{event.title}</h3>
                        <div className="flex items-center gap-2 text-slate-500 font-bold text-xs mb-4">
                          <CalIcon className="w-3.5 h-3.5" />{event.date} • {event.time}
                        </div>
                        <div className="flex justify-between items-center py-3 border-t border-dashed border-slate-200">
                          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ticket ID</div>
                          <div className="text-xs font-black text-slate-900">#{ticket.id}</div>
                        </div>
                        <button className="w-full py-3 bg-slate-900 text-white font-black rounded-2xl hover:bg-black transition-all mt-3 text-sm flex items-center justify-center gap-2">
                          <Ticket className="w-4 h-4" />View Digital Pass
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )
          )}

          {/* FAVORITES */}
          {activeTab === 'favorites' && (
            favEvents.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-4xl mb-4">❤️</p>
                <h3 className="text-xl font-black text-slate-700 mb-2">No favorites yet</h3>
                <p className="text-slate-500 font-medium mb-6">Heart events you love to save them here.</p>
                <Link to="/" className="px-8 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all">Browse Events</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {favEvents.map(event => <EventCard key={event.id} event={event} />)}
              </div>
            )
          )}

          {/* REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="max-w-3xl space-y-8">
              {reviews.map((review, i) => (
                <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 flex gap-8">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-black text-slate-900 text-lg mb-1">{review.eventTitle}</h4>
                        <div className="flex items-center gap-1">{[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'fill-primary text-primary' : 'text-slate-300'}`} />)}</div>
                      </div>
                      <span className="text-xs font-bold text-slate-400">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Ticket Modal */}
      <AnimatePresence>
        {selectedTicket && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedTicket(null)} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />
            <motion.div layoutId={`ticket-${selectedTicket.id}`} className="relative bg-white w-full max-w-lg rounded-[48px] overflow-hidden shadow-2xl flex flex-col">
              <div className="h-44 bg-slate-900 relative">
                <img src={selectedTicket.event.image} className="w-full h-full object-cover opacity-60" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
                  <h2 className="text-2xl font-black text-white leading-tight max-w-[70%]">{selectedTicket.event.title}</h2>
                  <span className="bg-primary text-white text-[10px] font-black italic px-3 py-1 rounded-md uppercase tracking-wider">Confirmed</span>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="absolute top-4 right-4 w-8 h-8 bg-black/40 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-all">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-10 flex-1 space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  {[
                                        ['Ticket Code', selectedTicket.ticketCode || 'N/A'],
                    ['Date', selectedTicket.event.date],
                    ['Venue', selectedTicket.event.venue],
                  ].map(([label, val]) => (
                    <div key={label} className={label === 'Section / Seat' || label === 'Venue' ? 'text-right' : ''}>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                      <p className="text-sm font-bold text-slate-900">{val}</p>
                    </div>
                  ))}
                </div>

                <div className="py-10 border-y-2 border-dashed border-slate-100 flex flex-col items-center">
                  <div className="w-40 h-40 bg-white p-2 rounded-2xl shadow-inner border border-slate-100 mb-4">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=EVENTPULSE-${selectedTicket.id}-${selectedTicket.eventId}`} alt="QR Code" className="w-full h-full rounded-xl" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Scannable Entry Code</p>
                  <p className="text-xs font-bold text-slate-500 mt-1">#{selectedTicket.id}</p>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => handleDownloadPDF(selectedTicket)}
                    className="flex-1 py-4 bg-slate-900 text-white font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-black transition-all text-sm active:scale-95">
                    {downloadedTicketId === selectedTicket.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
                    {downloadedTicketId === selectedTicket.id ? 'Downloaded!' : 'Download Ticket'}
                  </button>
                  <button onClick={() => { if (navigator.share) { navigator.share({ title: selectedTicket.event.title, url: window.location.href }); } }}
                    className="flex-1 py-4 bg-slate-100 text-slate-900 font-black rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-all text-sm active:scale-95">
                    <ExternalLink className="w-4 h-4" />Share Ticket
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <EditProfileModal user={user} onClose={() => setShowEditModal(false)} onSave={(data) => setProfileData(d => ({ ...d, ...data }))} />
        )}
      </AnimatePresence>
    </div>
  );
}

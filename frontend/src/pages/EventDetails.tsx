import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar, MapPin, Clock, Share2, Heart, ChevronLeft,
  ShieldCheck, Users, Info, ChevronRight, Star, Send,
  Minus, Plus, X, CheckCircle, Ticket, Mail, Copy, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import EventCard from '../components/EventCard';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { useEvents } from '../context/EventsContext';
import { useNotifications } from '../context/NotificationsContext';
import api from '../services/api';

// ---------------------------------------------------------------------------
// ReviewSection
// ---------------------------------------------------------------------------
function ReviewSection({ eventId, attachmentUrl }: { eventId: string; attachmentUrl?: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const { isAuthenticated, user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    loadReviews();
  }, [eventId]);

  const loadReviews = async () => {
    try {
      const response = await api.get(`/Review/${eventId}`);
      setReviews(response.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !comment.trim()) return;

    try {
      await api.post('/Review', {
        eventId: Number(eventId),
        rating,
        comment
      });

      setRating(0);
      setComment('');
      loadReviews();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-10 py-12 border-t border-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Attendee Pulse</h3>
          <p className="text-slate-500 font-bold text-sm">Real feedback from the heartbeat of the event.</p>
        </div>
        <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
          <div className="flex text-yellow-400">{[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-current" />)}</div>
          <span className="text-xl font-black text-slate-900">4.8</span>
          <span className="text-slate-400 font-bold text-sm">({reviews.length} Reviews)</span>
        </div>
      </div>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="bg-white border-2 border-slate-100 rounded-[32px] p-8 shadow-sm">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
              <label className="text-sm font-black uppercase tracking-widest text-slate-400">Rate your experience</label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(star => (
                  <button key={star} type="button" onClick={() => setRating(star)} onMouseEnter={() => setHover(star)} onMouseLeave={() => setHover(0)} className="transition-transform active:scale-90">
                    <Star className={cn("w-8 h-8 transition-colors", (hover || rating) >= star ? "fill-yellow-400 text-yellow-400" : "text-slate-200")} />
                  </button>
                ))}
              </div>
              {rating > 0 && <span className="text-sm font-black text-slate-900 uppercase tracking-widest">{rating} Stars</span>}
            </div>
            <div className="relative">
              <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Tell us what you felt..." rows={3}
                className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-bold placeholder:text-slate-300 resize-none" />
              <button type="submit" disabled={rating === 0 || !comment.trim()}
                className="absolute bottom-4 right-4 bg-slate-900 text-white p-3 rounded-xl disabled:bg-slate-200 disabled:cursor-not-allowed hover:bg-primary transition-all shadow-lg active:scale-95">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] p-8 text-center">
          <p className="text-slate-500 font-bold mb-3">Sign in to leave a review</p>
          <Link to="/auth" className="px-6 py-2 bg-primary text-white font-bold rounded-xl text-sm hover:bg-primary/90 transition-all">Sign In</Link>
        </div>
      )}



      {attachmentUrl && (
        <div className="flex justify-center">
          <a
            href={`http://localhost:5183/${attachmentUrl}`}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all"
          >
            Download Attachment
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {reviews.map(review => (
            <motion.div key={review.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center font-black text-primary border border-slate-100">{(review.participantName || review.user || 'U')[0]}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{review.participantName || review.user}</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(review.createdAt || Date.now()).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={cn("w-3 h-3 fill-current", i + 1 > review.rating && "text-slate-200 fill-transparent")} />
                  ))}
                </div>
              </div>
              <p className="text-slate-600 font-medium text-sm leading-relaxed italic">"{review.comment}"</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Share Modal
// ---------------------------------------------------------------------------
function ShareModal({ event, onClose }: { event: any; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = window.location.href;

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    { name: 'Copy Link', icon: copied ? Check : Copy, action: copyLink, color: 'bg-slate-900 text-white' },
    { name: 'Email', icon: Mail, action: () => window.open(`mailto:?subject=${encodeURIComponent(event.title)}&body=${encodeURIComponent(url)}`), color: 'bg-blue-600 text-white' },
    { name: 'WhatsApp', icon: Share2, action: () => window.open(`https://wa.me/?text=${encodeURIComponent(event.title + ' ' + url)}`), color: 'bg-green-500 text-white' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} onClick={e => e.stopPropagation()}
        className="bg-white w-full max-w-sm rounded-[32px] p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black text-slate-900">Share Event</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        <div className="space-y-3">
          {shareOptions.map(opt => (
            <button key={opt.name} onClick={opt.action}
              className={cn("w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold text-sm transition-all active:scale-95", opt.color)}>
              <opt.icon className="w-5 h-5" />{opt.name}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Contact Organizer Modal
// ---------------------------------------------------------------------------
function ContactModal({ event, onClose }: { event: any; onClose: () => void }) {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setTimeout(onClose, 1800);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={e => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl">
        {sent ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-emerald-600" /></div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Message Sent!</h3>
            <p className="text-slate-500 font-medium">The organizer will get back to you soon.</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-black text-slate-900">Contact Organizer</h3>
                <p className="text-sm text-slate-500 font-medium">{event.organizer || event.organizerName || 'Unknown Organizer'}</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSend} className="space-y-4">
              <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Ask about the event, accessibility, or anything else..." rows={5}
                className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:ring-0 focus:border-primary transition-all font-medium placeholder:text-slate-300 resize-none" />
              <button type="submit" disabled={!message.trim()}
                className="w-full py-4 bg-primary text-white font-black rounded-2xl disabled:opacity-50 hover:bg-primary/90 transition-all active:scale-95 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />Send Message
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Booking Modal
// ---------------------------------------------------------------------------
interface BookingModalProps { event: any; onClose: () => void; onConfirm: (qty: number) => void; }

function BookingModal({ event, onClose, onConfirm }: BookingModalProps) {
  const [qty, setQty] = useState(1);
  const [step, setStep] = useState<'select' | 'confirm'>('select');
  const unitPrice = Number(event.price || 0);
  const total = unitPrice * qty;
  const formattedDate = event.date ? new Date(event.date).toLocaleString() : 'No Date';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={e => e.stopPropagation()} className="w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-8 pt-8 pb-4">
          <div>
            <h3 className="text-xl font-black text-slate-900">{step === 'select' ? 'Choose Your Pass' : 'Confirm Booking'}</h3>
            <p className="text-sm text-slate-500 font-medium mt-0.5 truncate max-w-[280px]">{event.title}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-all"><X className="w-5 h-5 text-slate-500" /></button>
        </div>

        <div className="px-8 pb-8">
          {step === 'select' ? (
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-slate-700">Ticket Price</span>
                  <span className="text-2xl font-black text-slate-900">${unitPrice}</span>
                </div>
                <div className="text-sm text-slate-500">Available Tickets: {event.availableTickets}</div>
              </div>
              <div className="flex items-center justify-between bg-slate-50 rounded-2xl p-4 border border-slate-100">
                <span className="font-bold text-slate-700 text-sm">Quantity</span>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center"><Minus className="w-4 h-4" /></button>
                  <span className="text-2xl font-black w-8 text-center">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(event.availableTickets, q + 1))} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center"><Plus className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="flex justify-between items-center py-3 border-t border-slate-100">
                <span className="font-bold text-slate-500 text-sm">Total</span>
                <span className="text-3xl font-black text-slate-900">${total}</span>
              </div>
              <button onClick={() => setStep('confirm')} className="w-full py-4 bg-primary text-white font-black rounded-2xl">Continue to Confirm</button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
                {[['Quantity', `${qty} ticket${qty > 1 ? 's' : ''}`], ['Date', formattedDate], ['Venue', event.venue]].map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm"><span className="text-slate-500 font-medium">{label}</span><span className="font-bold text-slate-900 text-right max-w-[180px]">{val}</span></div>
                ))}
                <div className="border-t border-slate-200 pt-3 flex justify-between">
                  <span className="font-black text-slate-900">Total</span>
                  <span className="font-black text-slate-900 text-lg">${total}</span>
                </div>
              </div>
              <button onClick={() => onConfirm(qty)}
                className="w-full py-4 bg-primary text-white font-black rounded-2xl hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2">
                <Ticket className="w-5 h-5" />Confirm & Get Tickets
              </button>
              <button onClick={() => setStep('select')} className="w-full py-3 text-slate-500 font-bold text-sm hover:text-slate-900 transition-colors">← Back</button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Success Toast
// ---------------------------------------------------------------------------
function SuccessToast({ onClose }: { onClose: () => void }) {
  React.useEffect(() => { const t = setTimeout(onClose, 4000); return () => clearTimeout(t); }, [onClose]);
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl">
      <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
      <div>
        <p className="font-black text-sm">Booking confirmed!</p>
        <p className="text-slate-400 text-xs font-medium">Your ticket is waiting in My Tickets.</p>
      </div>
      <button onClick={onClose} className="ml-2 text-slate-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// EventDetails page
// ---------------------------------------------------------------------------
export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { refreshTickets } = useTickets();
  const { events, favorites, toggleFavorite, refreshEvents } = useEvents();
  const { addNotification } = useNotifications();

  const [showBooking, setShowBooking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const event = events.find(e => e.id === id) || events[0];
  const isFavorited = favorites.includes(event?.id || '');

  const handleFavorite = () => {
    if (!isAuthenticated) { navigate('/auth'); return; }
    toggleFavorite(event.id);
  };

  const handleBookNow = () => {
    if (!isAuthenticated) { navigate('/auth'); return; }
    setShowBooking(true);
  };

  const handleConfirm = async (qty: number) => {
    try {
      await api.post('/Ticket/purchase', {
        eventId: Number(event.id),
        quantity: qty
      });

      await refreshTickets();
      await refreshEvents();

      addNotification({
        title: 'Tickets Booked Successfully',
        message: 'Check your Tickets page to view your QR tickets.',
        type: 'ticket'
      });

      setShowBooking(false);
      setShowSuccess(true);
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  const relatedEvents = events.filter(e => e.id !== event?.id).slice(0, 3);

  return (
    <div className="animate-fade-in bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center gap-2 text-slate-500 text-sm font-bold mb-8">
          <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Discover</Link>
          <ChevronRight className="w-4 h-4 text-slate-300" />
          <span className="text-slate-900 truncate max-w-xs">{event.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="relative rounded-3xl overflow-hidden aspect-[16/9] shadow-2xl">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              <div className="absolute top-6 right-6 flex gap-3">
                <button onClick={() => setShowShare(true)}
                  className="h-12 w-12 backdrop-blur-md bg-white/20 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all" title="Share Event">
                  <Share2 className="w-5 h-5" />
                </button>
                <button onClick={handleFavorite}
                  className={cn("h-12 w-12 backdrop-blur-md rounded-full flex items-center justify-center border transition-all",
                    isFavorited ? "bg-red-500 border-red-400 text-white" : "bg-white/20 border-white/20 text-white hover:bg-white hover:text-red-500")} title="Save to favorites">
                  <Heart className={cn("w-6 h-6", isFavorited && "fill-current")} />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-3 flex-wrap">
                <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full font-bold text-xs uppercase tracking-widest">{event.category}</span>
                <span className="px-4 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full font-bold text-xs uppercase tracking-widest">Selling Fast</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">{event.title}</h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-slate-100">
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900 shrink-0 shadow-inner"><Calendar className="w-7 h-7" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Date & Time</h4>
                    <p className="text-slate-500 font-medium text-sm">{event.date}</p>
                    <p className="text-slate-500 font-medium text-sm">{event.time}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-900 shrink-0 shadow-inner"><MapPin className="w-7 h-7" /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Location</h4>
                    <p className="text-slate-500 font-medium text-sm">{event.venue}</p>
                    <a href={`https://maps.google.com?q=${encodeURIComponent(event.venue + ' ' + event.location)}`} target="_blank" rel="noopener noreferrer"
                      className="text-primary font-medium text-sm underline hover:no-underline">{event.location}</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="prose prose-slate max-w-none">
              <h3 className="text-2xl font-black text-slate-900 mb-6">About the event</h3>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">{event.description}</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[['Total Tickets', event.totalTickets], ['Tickets Left', event.availableTickets], ['Organizer', event.organizer || event.organizerName || 'Unknown Organizer']].map(([label, val]) => (
                  <div key={label} className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
                    <p className="font-black text-slate-900 text-sm">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-slate-900 border-b border-slate-100 pb-6">Organizer</h3>
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-200 rounded-2xl overflow-hidden ring-4 ring-white shadow-sm">
                      <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" alt="Organizer" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{event.organizer || event.organizerName || 'Unknown Organizer'}</h4>
                      <p className="text-sm font-medium text-slate-500 flex items-center gap-2">Verified Professional <ShieldCheck className="w-4 h-4 text-emerald-500" /></p>
                    </div>
                  </div>
                  <button onClick={() => { if (!isAuthenticated) { navigate('/auth'); return; } setShowContact(true); }}
                    className="px-6 py-3 border-2 border-slate-200 text-slate-900 font-bold rounded-2xl hover:bg-white hover:shadow-md transition-all text-sm">
                    Contact Organizer
                  </button>
                </div>
              </div>
              <ReviewSection eventId={event.id} />
            </div>
          </div>

          {/* Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-[40px] shadow-2xl shadow-primary/10 border border-slate-100 p-8 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-primary"></div>
                <div className="flex justify-between items-center mb-8">
                  <div className="space-y-1">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-widest leading-none">Starting from</p>
                    <p className="text-4xl font-black text-slate-900">${Number(event.price || 0)}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-xs font-black uppercase tracking-widest", (event.availableTickets ?? 0) < 30 ? "text-red-500" : "text-emerald-600")}>{event.availableTickets} Passes left</p>
                    <div className="mt-1 w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min(((event.sold || 0) / event.totalTickets) * 100, 100)}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 mb-8"><div className="flex items-center justify-between"><div><h4 className="font-bold text-slate-900 text-lg">Ticket Price</h4><p className="text-sm text-slate-500">Price per ticket</p></div><span className="text-3xl font-black text-slate-900">${event.price}</span></div></div>

                <button onClick={handleBookNow} disabled={(event.availableTickets ?? 0) <= 0}
                  className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:shadow-2xl hover:shadow-primary/40 transition-all active:scale-95 text-lg shadow-xl shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
                  {!isAuthenticated ? 'Sign In to Book' : (event.availableTickets ?? 0) <= 0 ? 'Sold Out' : 'Book Now'}
                </button>
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-6 flex items-center justify-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5" />100% Refundable up to 24h before
                </p>
              </div>

              <div className="bg-slate-900 rounded-[32px] p-8 text-white">
                <h4 className="font-black text-lg mb-4 flex items-center gap-2"><Info className="w-5 h-5 text-accent" />Quick Insights</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-slate-300 font-semibold"><Users className="w-4 h-4 text-slate-500" />{event.totalTickets}+ capacity</div>
                  <div className="flex items-center gap-3 text-sm text-slate-300 font-semibold"><Clock className="w-4 h-4 text-slate-500" />{event.time}</div>
                  <button onClick={() => setShowShare(true)}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all font-bold text-sm">
                    <Share2 className="w-4 h-4" />Share Event
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Events */}
        <div className="mt-32">
          <h2 className="text-3xl font-black text-slate-900 mb-12">More Events Pulse</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedEvents.map(ev => <EventCard key={ev.id} event={ev} />)}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showBooking && <BookingModal event={event} onClose={() => setShowBooking(false)} onConfirm={handleConfirm} />}
        {showSuccess && <SuccessToast onClose={() => setShowSuccess(false)} />}
        {showShare && <ShareModal event={event} onClose={() => setShowShare(false)} />}
        {showContact && <ContactModal event={event} onClose={() => setShowContact(false)} />}
      </AnimatePresence>
    </div>
  );
}

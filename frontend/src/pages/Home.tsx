import React, { useState, useMemo } from 'react';
import { Search, MapPin, Calendar as CalendarIcon, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import EventCard from '../components/EventCard';
import { useEvents } from '../context/EventsContext';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  const { events } = useEvents();
  const categories = ['All', 'Music', 'Tech', 'Workshop', 'Social'];

  const filteredEvents = useMemo(() => {
    let evs = events;
    if (activeCategory !== 'All') evs = evs.filter(e => e.category === activeCategory || e.category.toLowerCase().includes(activeCategory.toLowerCase()));
    const q = searchText.trim().toLowerCase();
    if (q) evs = evs.filter(e => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.venue.toLowerCase().includes(q));
    if (locationFilter) evs = evs.filter(e => e.venue.toLowerCase().includes(locationFilter.toLowerCase()) || e.location.toLowerCase().includes(locationFilter.toLowerCase()));
    if (dateFilter) evs = evs.filter(e => e.date.includes(dateFilter) || e.date >= dateFilter);
    return evs;
  }, [activeCategory, searchText, locationFilter, dateFilter, events]);

  const hasFilters = searchText || locationFilter || dateFilter || activeCategory !== 'All';
  const clearFilters = () => { setSearchText(''); setLocationFilter(''); setDateFilter(''); setActiveCategory('All'); };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden py-24">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmx3mbC3AZ43aaz2MkcSAhK0TVtQrmxSRAhyeZ2nhMAs7IGl56OLaU3IjOPqQ10zMvehiDwzHQOWriIDXIPyEF4NJ6vMRYj9Uyih3rmcsoQJ8WgHWkMQOHrw3xsJUctw5adngHdSnji8he0WImtfA4uptnG4B5ivYqYZB98d6FMVJnlwJjL7R9YB6t1Z8w4mn4K9KJOli1si5AVPl5p2w87wKgMpR-cQA2VJpcnuysclB3sACQrEYKDCxnsvBjhNuXnUCQy-HIq6wZ"
            alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-slate-900/60 to-surface-bright"></div>
        </div>

        <div className="relative z-10 w-full max-w-5xl px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-8 drop-shadow-lg leading-tight">
            Find Your Next <span className="text-accent">Unforgettable</span> Moment
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-medium">
            Access the world's most exclusive concerts, tech summits, and creative workshops all in one pulse.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full flex items-center gap-3 bg-white px-5 py-4 rounded-2xl border border-slate-200 focus-within:border-primary transition-all">
              <Search className="text-slate-400 w-5 h-5 flex-shrink-0" />
              <input type="text" placeholder="Search events, artists, venues..." value={searchText} onChange={e => setSearchText(e.target.value)}
                className="w-full border-none focus:ring-0 text-sm font-medium p-0 bg-transparent placeholder:text-slate-400" />
            </div>
            <div className="w-full md:w-52 flex items-center gap-3 bg-white px-5 py-4 rounded-2xl border border-slate-200 focus-within:border-primary transition-all">
              <MapPin className="text-slate-400 w-5 h-5 flex-shrink-0" />
              <select value={locationFilter} onChange={e => setLocationFilter(e.target.value)} className="w-full border-none focus:ring-0 text-sm font-medium p-0 bg-transparent">
                <option value="">All Locations</option>
                <option value="New York">New York, NY</option>
                <option value="San Francisco">San Francisco, CA</option>
                <option value="London">London, UK</option>
                <option value="Brooklyn">Brooklyn, NY</option>
              </select>
            </div>
            <div className="w-full md:w-48 flex items-center gap-3 bg-white px-5 py-4 rounded-2xl border border-slate-200 focus-within:border-primary transition-all">
              <CalendarIcon className="text-slate-400 w-5 h-5 flex-shrink-0" />
              <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)}
                className="w-full border-none focus:ring-0 text-sm font-medium p-0 bg-transparent text-slate-700" />
            </div>
            <button onClick={clearFilters}
              className="w-full md:w-auto px-10 py-4 bg-primary text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-primary/30 active:scale-95 transition-all text-sm">
              {hasFilters ? 'Clear' : 'Discover'}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-3 block">Curated for you</span>
            <h2 className="text-4xl font-black text-slate-900">Discover Events</h2>
            {hasFilters && (
              <p className="text-sm text-slate-500 font-medium mt-2">
                {filteredEvents.length} result{filteredEvents.length !== 1 ? 's' : ''} found
                <button onClick={clearFilters} className="ml-3 text-primary font-bold hover:underline">Clear filters</button>
              </p>
            )}
          </div>
          <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl flex-wrap">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={cn("px-6 py-2 rounded-xl text-sm font-bold transition-all", activeCategory === cat ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-900")}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.slice(0, visibleCount).map((event, index) => <EventCard key={event.id} event={event} featured={index === 0} />)}
            </div>
            {visibleCount < filteredEvents.length && (
              <div className="mt-20 text-center">
                <button onClick={() => setVisibleCount(c => c + 6)}
                  className="px-16 py-5 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold rounded-2xl transition-all active:scale-95 text-sm flex items-center gap-2 mx-auto">
                  Explore More Events <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="text-xl font-black text-slate-700 mb-2">No events found</h3>
            <p className="text-slate-500 font-medium">Try adjusting your search or filters.</p>
            <button onClick={clearFilters} className="mt-6 px-8 py-3 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all active:scale-95">Reset all filters</button>
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-6 py-24 mb-24">
        <div className="bg-primary rounded-[40px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="relative z-10 max-w-xl text-white">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Never miss a pulse again.</h2>
            <p className="text-lg text-white/80 font-medium leading-relaxed">Get personalized event recommendations and early bird access sent straight to your inbox.</p>
          </div>
          <div className="relative z-10 w-full max-w-md">
            {subscribed ? (
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-6 text-center">
                <p className="text-white font-black text-xl mb-1">🎉 You're in!</p>
                <p className="text-white/80 font-medium">Check your inbox for a welcome email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="flex-1 px-8 py-5 rounded-2xl border-none text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-accent/30 transition-all font-medium" />
                <button type="submit"
                  className="px-10 py-5 bg-accent text-slate-900 font-black rounded-2xl hover:shadow-2xl hover:shadow-accent/40 transition-all active:scale-95 text-sm uppercase">
                  Subscribe
                </button>
              </form>
            )}
          </div>
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <span className="text-2xl font-black text-primary tracking-tighter">EventPulse</span>
            <p className="text-sm text-slate-500 mt-3 font-medium">Connecting people through extraordinary experiences.</p>
          </div>
          <div className="flex gap-10 text-sm font-bold text-slate-600">
            <a href="mailto:privacy@eventpulse.com" className="hover:text-primary transition-colors">Privacy</a>
            <a href="mailto:legal@eventpulse.com" className="hover:text-primary transition-colors">Terms</a>
            <a href="mailto:support@eventpulse.com" className="hover:text-primary transition-colors">Help</a>
            <a href="mailto:hello@eventpulse.com" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">© 2024 EventPulse. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

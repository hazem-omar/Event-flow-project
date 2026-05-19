import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Event } from '../data/mockData';

interface EventCardProps {
  event: Event;
  featured?: boolean;
  key?: React.Key;
}

export default function EventCard({ event, featured }: EventCardProps) {
  if (featured) {
    return (
      <Link to={`/event/${event.id}`} className="md:col-span-2 group relative bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 block h-[450px]">
        <img 
          src={event.image} 
          alt={event.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
        <div className="relative h-full p-12 flex flex-col justify-center max-w-xl">
          <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold uppercase tracking-widest rounded-full w-fit mb-6">
            Featured Event
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">{event.title}</h3>
          <p className="text-slate-300 font-medium mb-8 line-clamp-2">{event.description}</p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 transition-colors active:scale-95">Book Passes</button>
            <button className="px-8 py-3 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold rounded-xl hover:bg-white/20 transition-colors active:scale-95">Learn More</button>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full"
    >
      <Link to={`/event/${event.id}`} className="relative aspect-video overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <button className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-all active:scale-90">
          <Heart className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-4">
          <span className={cn(
            "px-3 py-1 font-bold text-[10px] rounded-full uppercase tracking-wider",
            event.category === 'Tech' ? "bg-accent text-on-secondary-container" :
            event.category === 'Music' ? "bg-primary text-white" : "bg-slate-200 text-slate-700"
          )}>
            {event.category}
          </span>
        </div>
      </Link>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="font-bold text-slate-900 line-clamp-1 group-hover:text-primary transition-colors">{event.title}</h3>
          <span className="font-bold text-primary shrink-0">
            {typeof event.price === 'number' ? `$${event.price}` : event.price}
          </span>
        </div>
        <div className="space-y-2 mb-6">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
            <Calendar className="w-3.5 h-3.5" />
            {event.date}
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
            <MapPin className="w-3.5 h-3.5" />
            {event.venue}, {event.location}
          </div>
        </div>
        <Link to={`/event/${event.id}`} className="mt-auto w-full py-3 border border-primary/20 text-primary font-bold text-sm rounded-xl hover:bg-primary hover:text-white transition-all active:scale-95 text-center">
          Get Tickets
        </Link>
      </div>
    </motion.div>
  );
}

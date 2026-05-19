import React, { useState } from 'react';
import { Plus, TrendingUp, Users, DollarSign, Ticket, Eye, MoreHorizontal, ArrowUpRight, ChevronRight, X, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import CreateEventForm from '../components/CreateEventForm';
import Sidebar from '../components/Sidebar';
import { useEvents } from '../context/EventsContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const weekData = [
  { name: 'Mon', revenue: 4000, bookings: 24 },
  { name: 'Tue', revenue: 3000, bookings: 13 },
  { name: 'Wed', revenue: 2000, bookings: 98 },
  { name: 'Thu', revenue: 2780, bookings: 39 },
  { name: 'Fri', revenue: 1890, bookings: 48 },
  { name: 'Sat', revenue: 2390, bookings: 38 },
  { name: 'Sun', revenue: 3490, bookings: 43 },
];
const monthData = [
  { name: 'Wk1', revenue: 14000, bookings: 120 },
  { name: 'Wk2', revenue: 18000, bookings: 180 },
  { name: 'Wk3', revenue: 12000, bookings: 90 },
  { name: 'Wk4', revenue: 22000, bookings: 210 },
];

export default function Organizer() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [range, setRange] = useState<'week' | 'month'>('week');
  const { events, addEvent } = useEvents();
  const { user } = useAuth();
  const organizerEvents = events.filter(e => String(e.organizerId) === String(user?.id));

  const totalRevenue = organizerEvents.reduce((s, e) => s + ((e.revenue || 0) as number), 0);
  const totalSold = organizerEvents.reduce((s, e) => s + ((e.sold || 0) as number), 0);
  const activeEvents = organizerEvents.filter(e => e.status === 'Active').length;
  const totalVisitors = totalSold * 3;

  const stats = [
    { name: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: DollarSign, change: '+12.5%', trend: 'up' },
    { name: 'Total Tickets Sold', value: totalSold.toLocaleString(), icon: Ticket, change: '+18.2%', trend: 'up' },
    { name: 'Active Events', value: activeEvents.toString(), icon: TrendingUp, change: '0%', trend: 'neutral' },
    { name: 'Unique Visitors', value: totalVisitors.toLocaleString(), icon: Users, change: '+4.3%', trend: 'up' },
  ];

  const chartData = range === 'week' ? weekData : monthData;

  const handleExport = () => {
    const csv = ['Event,Tickets Sold,Capacity,Revenue', ...organizerEvents.map(e => `"${e.title}",${e.sold},${e.capacity},${e.revenue || 0}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'analytics-report.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar type="organizer" onCreateEvent={() => setShowCreateForm(true)} />
      <div className="ml-64 flex-1 p-8 animate-fade-in max-w-6xl relative">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Organizer Dashboard</h1>
            <p className="text-slate-500 font-bold text-sm">Your events are pulsing today.</p>
          </div>
          <button onClick={() => setShowCreateForm(true)}
            className="px-6 py-3 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl transition-all active:scale-95 flex items-center gap-2 group">
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />Create New Event
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map(stat => (
            <div key={stat.name} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-primary/10 group-hover:text-primary transition-colors text-slate-400"><stat.icon className="w-6 h-6" /></div>
                <span className={cn("text-xs font-black px-2 py-1 rounded-lg", stat.trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-500")}>{stat.change}</span>
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{stat.name}</p>
              <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
            </div>
          ))}
        </div>

        {/* Analytics */}
        <div id="analytics" data-section="analytics" className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-xl font-black text-slate-900">Revenue Stream</h3>
                <p className="text-sm font-bold text-slate-400">Daily performance metrics</p>
              </div>
              <select value={range} onChange={e => setRange(e.target.value as 'week' | 'month')}
                className="bg-slate-50 border-none text-xs font-black uppercase tracking-widest rounded-xl px-4 py-2 focus:ring-0">
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
              </select>
            </div>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4648d4" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#4648d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#4648d4" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div id="revenue" data-section="revenue" className="bg-slate-900 p-8 rounded-[40px] shadow-sm flex flex-col">
            <h3 className="text-xl font-black text-white mb-8">Sales by Type</h3>
            <div className="flex-1 flex flex-col justify-center space-y-8">
              {[['VIP Passes', '65%', 'accent'], ['General Adm.', '25%', 'primary'], ['Early Bird', '10%', 'slate-500']].map(([label, pct, color]) => (
                <div key={label} className="space-y-3">
                  <div className="flex justify-between text-sm font-black uppercase tracking-widest text-slate-400"><span>{label}</span><span>{pct}</span></div>
                  <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full bg-${color} rounded-full`} style={{ width: pct }}></div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={handleExport}
              className="mt-8 w-full py-4 bg-white/10 text-white font-black rounded-2xl hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest">
              <Download className="w-4 h-4" />Export CSV Report
            </button>
          </div>
        </div>

        {/* Attendees section */}
        <div id="attendees" data-section="attendees" className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden mb-10">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-xl font-black text-slate-900">Manage Events</h3>
            <Link to="/organizer/events" className="text-primary font-bold text-sm hover:underline flex items-center gap-1">List Events<ChevronRight className="w-4 h-4" /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100 font-black text-[10px] uppercase tracking-widest text-slate-400">
                <tr>
                  <th className="px-8 py-5">Event</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Sold</th>
                  <th className="px-8 py-5">Revenue</th>
                  <th className="px-8 py-5">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {organizerEvents.slice(0, 4).map(event => (
                  <tr key={event.id} className="group hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-10 rounded-lg overflow-hidden shrink-0"><img src={event.image} className="w-full h-full object-cover" /></div>
                        <div>
                          <p className="font-bold text-slate-900 leading-tight">{event.title}</p>
                          <p className="text-[10px] font-bold text-slate-400">{event.date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider", event.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>{event.status}</span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-bold text-slate-900">{event.sold} / {event.capacity}</p>
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${Math.min((event.sold / event.capacity) * 100, 100)}%` }}></div>
                      </div>
                    </td>
                    <td className="px-8 py-6"><p className="text-sm font-black text-slate-900">${(event.revenue || 0).toLocaleString()}</p></td>
                    <td className="px-8 py-6">
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/event/${event.id}`} className="p-2 bg-slate-100 hover:bg-primary hover:text-white rounded-lg transition-all"><Eye className="w-4 h-4" /></Link>
                        <Link to="/organizer/events" className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all"><MoreHorizontal className="w-4 h-4" /></Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Modal */}
        <AnimatePresence>
          {showCreateForm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCreateForm(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
              <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }}
                className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[48px] shadow-2xl p-8 md:p-12">
                <CreateEventForm onClose={() => setShowCreateForm(false)} onSave={addEvent} />
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

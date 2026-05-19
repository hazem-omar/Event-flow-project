import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Calendar, BarChart3, CreditCard, Users, PlusCircle, HelpCircle, LogOut, ShieldCheck, FileText } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  type?: 'organizer' | 'admin';
  onCreateEvent?: () => void;
}

export default function Sidebar({ type = 'organizer', onCreateEvent }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const organizerLinks = [
    { name: 'Overview',  path: '/organizer',        icon: LayoutDashboard },
    { name: 'My Events', path: '/organizer/events',  icon: Calendar },
    { name: 'Analytics', path: '/organizer',         icon: BarChart3,  hash: '#analytics' },
    { name: 'Revenue',   path: '/organizer',         icon: CreditCard, hash: '#revenue' },
    { name: 'Attendees', path: '/organizer',         icon: Users,      hash: '#attendees' },
  ];

  const adminLinks = [
    { name: 'Event Submissions', path: '/admin',          icon: ShieldCheck },
    { name: 'User Management',   path: '/admin?tab=users', icon: Users },
    { name: 'Reports',           path: '/admin?tab=reports', icon: FileText },
  ];

  const links = type === 'admin' ? adminLinks : organizerLinks;

  const handleLogout = () => { logout(); navigate('/auth'); };

  const handleSidebarNav = (link: any) => {
    if (link.hash) {
      navigate(link.path);
      setTimeout(() => {
        const el = document.querySelector(link.hash.replace('#', '[data-section="') + '"]') || document.getElementById(link.hash.replace('#', ''));
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(link.path);
    }
  };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 border-r border-slate-200 bg-slate-50 flex flex-col gap-2 p-4 z-40 pt-20">
      <div className="flex items-center gap-3 px-3 py-4 mb-4 bg-white rounded-xl shadow-sm border border-slate-100">
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm", type === 'admin' ? "bg-slate-900" : "bg-primary")}>
          {type === 'admin' ? <ShieldCheck className="w-6 h-6" /> : <LayoutDashboard className="w-6 h-6" />}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900 leading-tight">{type === 'admin' ? 'Admin Control' : 'Event Dashboard'}</p>
          <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">{user?.name || (type === 'admin' ? 'Super Admin' : 'Organizer')}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map(link => (
          <button key={link.name} onClick={() => handleSidebarNav(link)}
            className={cn("w-full flex items-center gap-3 py-2 px-3 rounded-lg transition-all active:scale-98 group font-medium text-sm text-left",
              location.pathname === link.path && !link.hash ? "bg-primary/10 text-primary shadow-sm" : "text-slate-500 hover:bg-slate-100 hover:translate-x-1")}>
            <link.icon className={cn("w-5 h-5", location.pathname === link.path && !link.hash ? "text-primary" : "text-slate-400 group-hover:text-primary transition-colors")} />
            <span>{link.name}</span>
          </button>
        ))}
      </nav>

      {type === 'organizer' && (
        <button onClick={onCreateEvent}
          className="mt-4 w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm">
          <PlusCircle className="w-5 h-5" />Create Event
        </button>
      )}

      <div className="mt-auto pt-4 border-t border-slate-200 space-y-1">
        <a href="mailto:support@eventpulse.com"
          className="flex items-center gap-3 text-slate-500 py-2 px-3 hover:bg-slate-100 hover:translate-x-1 rounded-lg transition-all text-sm font-medium">
          <HelpCircle className="w-5 h-5" /><span>Help Center</span>
        </a>
        <button onClick={handleLogout}
          className="w-full flex items-center gap-3 text-red-500 py-2 px-3 hover:bg-red-50 hover:translate-x-1 rounded-lg transition-all text-sm font-medium">
          <LogOut className="w-5 h-5" /><span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

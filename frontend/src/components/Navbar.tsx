import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Settings, Menu, X, LogOut, LogIn, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationsContext';

export default function Navbar() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { notifications, markAllRead, markRead } = useNotifications();

  const handleLogout = () => { logout(); navigate('/auth'); };

  const allLinks = [
    { name: 'Discover',   path: '/',          roles: ['guest', 'Participant', 'Organizer', 'Admin'] },
    { name: 'My Tickets', path: '/profile',   roles: ['Participant'] },
    { name: 'Organize',   path: '/organizer', roles: ['Organizer'] },
    { name: 'Moderation', path: '/admin',     roles: ['Admin'] },
  ];

  const currentRole = isAuthenticated && user ? user.role : 'guest';
  const navLinks = allLinks.filter(link => link.roles.includes(currentRole));
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-slate-200/50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-black text-primary tracking-tight">EventPulse</Link>
          <div className="hidden md:flex gap-6 items-center">
            {navLinks.map(link => (
              <Link key={link.name} to={link.path}
                className={cn("text-sm font-medium transition-colors pb-1",
                  location.pathname === link.path ? "text-primary border-b-2 border-primary" : "text-slate-600 hover:text-primary")}>
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated && (
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 text-slate-600 hover:bg-slate-100 transition-all rounded-full relative">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-white text-[9px] font-black flex items-center justify-center">{unreadCount}</span>
                )}
              </button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-[60]">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                      <span className="text-sm font-bold">Notifications {unreadCount > 0 && <span className="ml-1 text-primary">({unreadCount} new)</span>}</span>
                      <button onClick={markAllRead} className="text-primary text-xs font-bold hover:underline flex items-center gap-1"><Check className="w-3 h-3" />Mark all read</button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto divide-y divide-slate-50">
                      {notifications.length === 0 ? (
                        <p className="text-center text-slate-400 text-sm font-medium py-8">No notifications yet</p>
                      ) : notifications.map(notif => (
                        <div key={notif.id} onClick={() => markRead(notif.id)}
                          className={cn("p-4 flex gap-3 hover:bg-slate-50 transition-colors cursor-pointer", !notif.read && "bg-primary/5")}>
                          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-black",
                            notif.type === 'ticket' ? "bg-emerald-100 text-emerald-600" : notif.type === 'warning' ? "bg-amber-100 text-amber-600" : "bg-primary/10 text-primary")}>
                            {notif.type === 'ticket' ? '🎫' : notif.type === 'success' ? '✓' : '🔔'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold flex items-center gap-1">{notif.title}{!notif.read && <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></span>}</p>
                            <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{notif.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link to="/profile" className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 shadow-sm transition-transform active:scale-95">
                <img src={user?.avatar || mockUser.avatar} alt={user?.name || 'Profile'} className="w-full h-full object-cover" />
              </Link>
              <button onClick={handleLogout} title="Sign out"
                className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-all hidden md:flex items-center gap-1">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-black rounded-xl hover:bg-primary/90 transition-all active:scale-95">
              <LogIn className="w-4 h-4" />Sign In
            </Link>
          )}

          <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-full md:hidden">
            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showMobileMenu && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden">
            <div className="p-4 space-y-4">
              {navLinks.map(link => (
                <Link key={link.name} to={link.path} onClick={() => setShowMobileMenu(false)}
                  className="block text-slate-600 font-medium px-2 py-1">{link.name}</Link>
              ))}
              {isAuthenticated
                ? <button onClick={handleLogout} className="block w-full text-left text-red-500 font-medium px-2 py-1">Sign Out</button>
                : <Link to="/auth" onClick={() => setShowMobileMenu(false)} className="block text-primary font-bold px-2 py-1">Sign In</Link>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

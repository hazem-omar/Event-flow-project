import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const path = location.pathname;

  const isDashboard = path.startsWith('/organizer') || path.startsWith('/admin');
  const isAuth = path === '/auth';

  if (isAuth) return <>{children}</>;

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        {isDashboard && (
          <Sidebar type={path.startsWith('/admin') ? 'admin' : 'organizer'} />
        )}
        <main className={isDashboard ? "flex-1 ml-64 pt-16 min-h-screen bg-slate-50" : "w-full pt-16"}>
          {children}
        </main>
      </div>
    </div>
  );
}

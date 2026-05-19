import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Organizer from './pages/Organizer';
import Admin from './pages/Admin';
import MyEvents from './pages/MyEvents';
import { useAuth } from './context/AuthContext';

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles: string[] }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/auth" replace />;
  if (roles.length && user && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Router>
      <Suspense fallback={
        <div className="h-screen w-full flex items-center justify-center bg-surface-bright">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      }>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile" element={<ProtectedRoute roles={['Participant', 'Organizer', 'Admin']}><Profile /></ProtectedRoute>} />
            <Route path="/organizer" element={<ProtectedRoute roles={['Organizer', 'Admin']}><Organizer /></ProtectedRoute>} />
            <Route path="/organizer/events" element={<ProtectedRoute roles={['Organizer', 'Admin']}><MyEvents /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['Admin']}><Admin /></ProtectedRoute>} />
          </Routes>
        </Layout>
      </Suspense>
    </Router>
  );
}

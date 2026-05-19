
import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import api from '../services/api';

export type UserRole = 'Participant' | 'Organizer' | 'Admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await api.post('/Auth/login', { email, password });
      const data = response.data;

      const tokenPayload = JSON.parse(atob(data.token.split('.')[1]));

      const authUser: AuthUser = {
        id: String(tokenPayload.nameid || tokenPayload.sub || data.id || ''),
        name: data.fullName,
        email,
        role: data.role,
        avatar: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(data.fullName),
      };

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(authUser));
      setUser(authUser);
    } catch (err: any) {
      setError(err?.response?.data || 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string, role: UserRole) => {
    try {
      setIsLoading(true);
      setError(null);

      await api.post('/Auth/register', {
        fullName: name,
        email,
        password,
        role,
      });

      if (role === 'Organizer') {
        setError('Registration successful. Wait for admin approval.');
        return;
      }

      await login(email, password);
    } catch (err: any) {
      setError(err?.response?.data || 'Registration failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [login]);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        error,
        login,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, UserRole } from '../context/AuthContext';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('Participant');

  const { login, register, isLoading, error, clearError, user } = useAuth();
  const navigate = useNavigate();

  // Redirect after successful login based on role
  useEffect(() => {
    if (user) {
      if (user.role === 'Admin') navigate('/admin', { replace: true });
      else if (user.role === 'Organizer') navigate('/organizer', { replace: true });
      else navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password, role);
      }
    } catch {
      // error displayed via context
    }
  };

  const fillDemo = (demoRole: 'Participant' | 'Organizer' | 'Admin') => {
    const map = { Participant: 'participant@test.com', Organizer: 'organizer@test.com', Admin: 'admin@test.com' };
    setEmail(map[demoRole]);
    setPassword('password');
    setIsLogin(true);
    clearError();
  };

  const switchMode = () => { clearError(); setIsLogin(!isLogin); };

  return (
    <div className="min-h-screen flex bg-white overflow-hidden">
      {/* Left decoration */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-24 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-40">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAceCoYqLupp35JMGs0__BkKIvNC2aj3-pJT-aCOxsJBfTN43Q1LoZlRl6xaryww1Jo-6rJzCKiepZjVWkeFbffnN7aC8YdNZaQBj80TokZbMwWj4NQitSi6z7BtmlBqGle8lC8RZxXfv7Bp0DoqIdos1ryupDf9IKs2DgQbgrOTNxyfW-mYNGGnh43CsPgM0fdDsesXQSxRDa0CmilLNB0w8bMtIpjwpXoonP4YeauW1LqqB9BfoO-4Yzvzu42_O1Oz6HZbvfAfc_P"
            alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-lg">
          <div className="w-16 h-16 bg-white rounded-2xl mb-16 flex items-center justify-center shadow-2xl scale-125">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-6xl font-black text-white mb-8 leading-tight tracking-tight">
            The heart of world-class <span className="text-accent underline decoration-primary">experiences</span>.
          </h1>
          <p className="text-xl text-slate-300 font-medium leading-relaxed">Join 10,000+ people discovering events that redefine what's possible.</p>

          <div className="mt-12 p-5 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <p className="text-white/60 text-xs font-black uppercase tracking-widest mb-3">Demo accounts — click to fill</p>
            <div className="space-y-2">
              {(['Participant', 'Organizer', 'Admin'] as const).map(r => (
                <button key={r} onClick={() => fillDemo(r)}
                  className="w-full text-left px-4 py-2 rounded-xl bg-white/5 hover:bg-white/20 transition-all text-sm text-white/80 font-medium flex justify-between items-center group">
                  <span><span className="text-white font-bold">{r}:</span> {r.toLowerCase()}@test.com</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
              <p className="text-white/40 text-xs mt-2 px-1">Password for all: <span className="font-bold text-white/60">password</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-24 bg-surface-bright">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden text-2xl font-black text-primary mb-12 block">EventPulse</Link>
          <div className="mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="text-slate-500 font-bold">{isLogin ? 'Continue your journey into the pulse.' : 'Join the most exclusive event community.'}</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 px-5 py-4 bg-red-50 border-2 border-red-100 rounded-2xl">
              <p className="text-sm font-bold text-red-600">{error}</p>
            </motion.div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                    <input type="text" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} required
                      className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 transition-all font-bold placeholder:text-slate-300" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">I am registering as</label>
                  <div className="relative">
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    <select value={role} onChange={e => setRole(e.target.value as UserRole)}
                      className="w-full px-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 transition-all font-bold appearance-none pr-12">
                      <option value="Participant">Participant — I want to attend events</option>
                      <option value="Organizer">Organizer — I want to host events</option>
                    </select>
                  </div>
                  {role === 'Organizer' && (
                    <p className="text-xs text-amber-600 font-bold ml-1">Organizer accounts require Admin approval before you can publish events.</p>
                  )}
                </div>
              </>
            )}

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input type="email" placeholder="name@company.com" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 transition-all font-bold placeholder:text-slate-300" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Password</label>
                {isLogin && <button type="button" className="text-xs font-black text-primary hover:underline">Forgot?</button>}
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                  className="w-full pl-12 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-primary focus:ring-0 transition-all font-bold placeholder:text-slate-300" />
              </div>
            </div>

            <button type="submit" disabled={isLoading}
              className="w-full py-5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl transition-all active:scale-95 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed">
              {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>{isLogin ? 'Sign In' : 'Create Account'}<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>}
            </button>
          </form>

          <p className="mt-12 text-center text-slate-500 font-bold">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button onClick={switchMode} className="ml-2 text-primary hover:underline font-black">{isLogin ? 'Register Now' : 'Sign In'}</button>
          </p>
        </div>
      </div>
    </div>
  );
}

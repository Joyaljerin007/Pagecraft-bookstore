import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Shield, Sparkles, CheckCircle } from 'lucide-react';
import { User, UserRole } from '../types';
import { loginUser, registerUser } from '../services/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: User) => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthSuccess,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('CUSTOMER');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleQuickDemoFill = (type: 'admin' | 'customer') => {
    if (type === 'admin') {
      setEmail('admin@pagecraft.com');
      setPassword('admin123');
      setFullName('Alexander Thorne');
      setRole('ADMIN');
      setMode('login');
    } else {
      setEmail('sophia.reader@pagecraft.com');
      setPassword('password123');
      setFullName('Sophia Bennett');
      setRole('CUSTOMER');
      setMode('login');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await loginUser({ email, password });
        if (res.user) {
          onAuthSuccess(res.user);
          onClose();
        }
      } else {
        const res = await registerUser({ email, password, fullName, role });
        if (res.user) {
          onAuthSuccess(res.user);
          onClose();
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication error. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-800">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-stone-900">
                Spring Security Authentication
              </h3>
              <p className="text-[11px] text-stone-500">
                Secured session management and role-based access control.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-stone-200 text-stone-500 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demo Fast-Login Presets */}
        <div className="px-6 pt-4 pb-2 bg-amber-50/70 border-b border-amber-200/60">
          <span className="text-[10px] font-bold text-amber-900 uppercase block mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-700" /> 1-Click Demo Profiles
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoFill('customer')}
              className="p-2 bg-white hover:bg-amber-100/50 border border-stone-200 rounded-xl text-left transition cursor-pointer"
            >
              <span className="block text-[11px] font-bold text-stone-900">Reader Profile</span>
              <span className="block text-[9px] text-stone-500 truncate">sophia.reader@...</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoFill('admin')}
              className="p-2 bg-white hover:bg-amber-100/50 border border-stone-200 rounded-xl text-left transition cursor-pointer"
            >
              <span className="block text-[11px] font-bold text-amber-900">Administrator</span>
              <span className="block text-[9px] text-stone-500 truncate">admin@pagecraft...</span>
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex border-b border-stone-200 text-xs font-bold bg-stone-100/50">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-3 text-center transition cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-amber-900 border-b-2 border-amber-800'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-3 text-center transition cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-amber-900 border-b-2 border-amber-800'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Register Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs">
              {error}
            </div>
          )}

          {mode === 'register' && (
            <div>
              <label className="block text-stone-700 font-semibold mb-1">Full Legal Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="e.g. Eleanor Vance"
                  className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:bg-white focus:border-amber-800"
                />
                <UserIcon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div>
            <label className="block text-stone-700 font-semibold mb-1">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@example.com"
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:bg-white focus:border-amber-800"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-stone-700 font-semibold mb-1">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:bg-white focus:border-amber-800"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-stone-700 font-semibold mb-1">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('CUSTOMER')}
                  className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                    role === 'CUSTOMER'
                      ? 'border-amber-800 bg-amber-50 text-amber-900 font-bold'
                      : 'border-stone-200 bg-stone-50 text-stone-600'
                  }`}
                >
                  Customer / Reader
                </button>
                <button
                  type="button"
                  onClick={() => setRole('ADMIN')}
                  className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                    role === 'ADMIN'
                      ? 'border-amber-800 bg-amber-50 text-amber-900 font-bold'
                      : 'border-stone-200 bg-stone-50 text-stone-600'
                  }`}
                >
                  Administrator
                </button>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-800 hover:bg-amber-900 active:scale-98 text-white font-bold py-3 rounded-xl shadow-md transition cursor-pointer text-xs"
          >
            {loading
              ? 'Authenticating...'
              : mode === 'login'
              ? 'Sign In with Spring Security'
              : 'Create Verified Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

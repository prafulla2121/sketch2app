```tsx{path=src/types/auth.ts}
export type ViewState = 'login' | 'forgot' | 'signup' | 'dashboard';

export interface User {
  email: string;
  name?: string;
}
```

```tsx{path=src/components/LoginCard.tsx}
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Mail, User as UserIcon, ArrowRight, ShieldCheck } from 'lucide-react';
import { ViewState, User } from '@/types/auth';

interface LoginCardProps {
  onLoginSuccess: (user: User) => void;
  onNavigate: (view: ViewState) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onLoginSuccess, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({ email, name: email.split('@')[0] });
    }, 800);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden transition-all duration-300">
      {/* Top accent bar */}
      <div className="h-2 w-full bg-blue-600" />

      <div className="p-8 sm:p-10">
        {/* Header Image/Logo Placeholder */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-50 border-4 border-white shadow-md flex items-center justify-center text-blue-600 transition-transform hover:scale-105 duration-200">
            <ShieldCheck className="w-10 h-10" />
          </div>
        </div>

        {/* Welcome Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-serif">
            Welcome back
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Please enter your details to sign in
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm text-center animate-shake">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input Group */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              email
            </Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Password Input Group */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              password
            </Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Action Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#0D6EFD] hover:bg-blue-700 text-white font-medium rounded-xl shadow-md shadow-blue-500/20 transition-all duration-200 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>LOG IN</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={() => onNavigate('forgot')}
            className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
          >
            forgot password?
          </button>
          <button
            type="button"
            onClick={() => onNavigate('signup')}
            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
          >
            sign up
          </button>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/ForgotPasswordCard.tsx}
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';
import { ViewState } from '@/types/auth';

interface ForgotPasswordCardProps {
  onNavigate: (view: ViewState) => void;
}

export const ForgotPasswordCard: React.FC<ForgotPasswordCardProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden transition-all duration-300">
      <div className="h-2 w-full bg-blue-600" />
      <div className="p-8 sm:p-10">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-50 border-4 border-white shadow-md flex items-center justify-center text-blue-600">
            <KeyRound className="w-10 h-10" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-serif">
            Reset Password
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {submitted ? 'Check your email for reset instructions' : 'Enter your email to receive recovery link'}
          </p>
        </div>

        {submitted ? (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm text-center">
              We have sent a password reset link to <strong>{email}</strong>.
            </div>
            <Button
              onClick={() => onNavigate('login')}
              className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-all"
            >
              Back to log in
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="recovery-email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                email address
              </Label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <Input
                  id="recovery-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-[#0D6EFD] hover:bg-blue-700 text-white font-medium rounded-xl shadow-md shadow-blue-500/20 transition-all duration-200"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'SEND RESET LINK'
              )}
            </Button>

            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 font-medium transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to log in
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
```

```tsx{path=src/components/SignupCard.tsx}
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, UserPlus, ArrowLeft } from 'lucide-react';
import { ViewState, User } from '@/types/auth';

interface SignupCardProps {
  onSignupSuccess: (user: User) => void;
  onNavigate: (view: ViewState) => void;
}

export const SignupCard: React.FC<SignupCardProps> = ({ onSignupSuccess, onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignupSuccess({ email, name });
    }, 800);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden transition-all duration-300">
      <div className="h-2 w-full bg-blue-600" />
      <div className="p-8 sm:p-10">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-50 border-4 border-white shadow-md flex items-center justify-center text-blue-600">
            <UserPlus className="w-10 h-10" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-serif">
            Create an account
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Sign up to get started with our platform
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              full name
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="signup-email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              email
            </Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <Input
                id="signup-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="signup-password" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              password
            </Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <Input
                id="signup-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-12 bg-slate-50/50 border-slate-300 focus-visible:ring-blue-600 rounded-xl text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-[#0D6EFD] hover:bg-blue-700 text-white font-medium rounded-xl shadow-md shadow-blue-500/20 transition-all duration-200 mt-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              'CREATE ACCOUNT'
            )}
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-sm">
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Already have an account?
          </button>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/components/Dashboard.tsx}
import React from 'react';
import { Button } from '@/components/ui/button';
import { User } from '@/types/auth';
import { LogOut, CheckCircle2, Shield, UserCircle, Activity } from 'lucide-react';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="h-2 w-full bg-blue-600" />
      <div className="p-8 sm:p-10">
        <div className="flex items-center justify-between pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-lg">
              {user.name ? user.name[0].toUpperCase() : 'U'}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 font-serif">
                Welcome, {user.name || 'User'}!
              </h2>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onLogout}
            className="flex items-center gap-2 border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl h-10 px-4"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </Button>
        </div>

        <div className="py-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-blue-600 mb-2">
              <Shield className="w-5 h-5" />
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100/80 text-blue-700">Active</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Security Status</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">2FA Protected</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-emerald-600 mb-2">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100/80 text-emerald-700">Verified</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Account Type</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">Standard Member</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-indigo-600 mb-2">
              <Activity className="w-5 h-5" />
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100/80 text-indigo-700">Online</span>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Session</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">Active Now</p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl bg-blue-50/50 border border-blue-100 text-center space-y-3">
          <h3 className="font-semibold text-slate-800 text-base">Authentication Successful</h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            You have successfully signed into your account. All authentication states, error handlers, and transitions are working smoothly.
          </p>
          <div className="pt-2">
            <Button
              onClick={onLogout}
              className="bg-[#0D6EFD] hover:bg-blue-700 text-white font-medium rounded-xl h-10 px-6 shadow-sm"
            >
              Return to Login Screen
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
```

```tsx{path=src/App.tsx}
import React, { useState } from 'react';
import { ViewState, User } from '@/types/auth';
import { LoginCard } from '@/components/LoginCard';
import { ForgotPasswordCard } from '@/components/ForgotPasswordCard';
import { SignupCard } from '@/components/SignupCard';
import { Dashboard } from '@/components/Dashboard';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewState>('login');
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setView('dashboard');
    toast.success(`Welcome back, ${loggedInUser.name || 'User'}!`);
  };

  const handleSignupSuccess = (newUser: User) => {
    setUser(newUser);
    setView('dashboard');
    toast.success('Account created successfully!');
  };

  const handleLogout = () => {
    setUser(null);
    setView('login');
    toast.info('Signed out successfully');
  };

  const handleNavigate = (newView: ViewState) => {
    setView(newView);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#212529] flex flex-col justify-between antialiased selection:bg-blue-100 selection:text-blue-900">
      {/* Subtle top branding header */}
      <header className="w-full py-6 px-8 flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('login')}>
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg font-serif text-slate-900 tracking-tight">SecureAuth</span>
        </div>
        <div className="text-xs font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
          {view === 'dashboard' ? 'Authenticated Session' : 'Authentication Portal'}
        </div>
      </header>

      {/* Main Centered Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full flex justify-center animate-fade-in">
          {view === 'login' && (
            <LoginCard onLoginSuccess={handleLoginSuccess} onNavigate={handleNavigate} />
          )}
          {view === 'forgot' && (
            <ForgotPasswordCard onNavigate={handleNavigate} />
          )}
          {view === 'signup' && (
            <SignupCard onSignupSuccess={handleSignupSuccess} onNavigate={handleNavigate} />
          )}
          {view === 'dashboard' && user && (
            <Dashboard user={user} onLogout={handleLogout} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 px-8 text-center text-xs text-slate-400 max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} SecureAuth Inc. All rights reserved.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-600 cursor-pointer">Privacy Policy</span>
          <span>•</span>
          <span className="hover:text-slate-600 cursor-pointer">Terms of Service</span>
          <span>•</span>
          <span className="hover:text-slate-600 cursor-pointer">Support</span>
        </div>
      </footer>

      <Toaster position="top-right" richColors />
    </div>
  );
}
```
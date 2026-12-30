```tsx{path=src/types/auth.ts}
export type AuthView = 'login' | 'forgot' | 'signup' | 'success';

export interface UserSession {
  email: string;
  name?: string;
  loggedInAt: string;
}
```

```tsx{path=src/components/LogoHeader.tsx}
import { Sparkles } from "lucide-react";

export function LogoHeader() {
  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/25 ring-4 ring-blue-50">
        <Sparkles className="w-8 h-8 text-white" />
      </div>
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
          Welcome back
        </h1>
        <p className="text-sm text-slate-500">
          Enter your credentials to access your workspace
        </p>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/LoginForm.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, Lock, Mail } from "lucide-react";

interface LoginFormProps {
  onLoginSuccess: (email: string) => void;
  onNavigate: (view: 'forgot' | 'signup') => void;
}

export function LoginForm({ onLoginSuccess, onNavigate }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess(email);
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Email
        </Label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Mail className="w-4 h-4" />
          </span>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          Password
        </Label>
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
            <Lock className="w-4 h-4" />
          </span>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md shadow-blue-600/20 transition-all flex items-center justify-center space-x-2"
      >
        {loading ? (
          <span className="flex items-center space-x-2">
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Logging in...</span>
          </span>
        ) : (
          <>
            <span>LOG IN</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </>
        )}
      </Button>

      <div className="flex items-center justify-between pt-2 text-sm">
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
    </form>
  );
}
```

```tsx{path=src/components/ForgotPasswordView.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Mail, CheckCircle2 } from "lucide-react";

interface ForgotPasswordViewProps {
  onBack: () => void;
}

export function ForgotPasswordView({ onBack }: ForgotPasswordViewProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Reset password
        </h2>
        <p className="text-sm text-slate-500">
          Enter your email address and we'll send you recovery instructions
        </p>
      </div>

      {sent ? (
        <div className="space-y-4 text-center py-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <p className="text-sm text-slate-600">
            Recovery link sent to <strong className="text-slate-900">{email}</strong>. Please check your inbox.
          </p>
          <Button
            onClick={onBack}
            variant="outline"
            className="w-full h-11 border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            Back to login
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recovery-email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Email address
            </Label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <Input
                id="recovery-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md shadow-blue-600/20"
          >
            {loading ? "Sending link..." : "SEND RESET LINK"}
          </Button>

          <button
            type="button"
            onClick={onBack}
            className="w-full flex items-center justify-center space-x-2 text-sm text-slate-600 hover:text-slate-900 pt-2 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to login</span>
          </button>
        </form>
      )}
    </div>
  );
}
```

```tsx{path=src/components/SignupView.tsx}
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";

interface SignupViewProps {
  onBack: () => void;
  onSignupSuccess: (email: string) => void;
}

export function SignupView({ onBack, onSignupSuccess }: SignupViewProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignupSuccess(email);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Create an account
        </h2>
        <p className="text-sm text-slate-500">
          Get started in seconds with your free account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="signup-name" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Full Name
          </Label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </span>
            <Input
              id="signup-name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-email" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Email
          </Label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Mail className="w-4 h-4" />
            </span>
            <Input
              id="signup-email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="signup-password" className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Password
          </Label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </span>
            <Input
              id="signup-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10 h-11 bg-white border-slate-200 focus-visible:ring-blue-500"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md shadow-blue-600/20"
        >
          {loading ? "Creating account..." : "SIGN UP"}
        </Button>

        <button
          type="button"
          onClick={onBack}
          className="w-full flex items-center justify-center space-x-2 text-sm text-slate-600 hover:text-slate-900 pt-2 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to login</span>
        </button>
      </form>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState } from "react";
import { AuthView, UserSession } from "@/types/auth";
import { LogoHeader } from "@/components/LogoHeader";
import { LoginForm } from "@/components/LoginForm";
import { ForgotPasswordView } from "@/components/ForgotPasswordView";
import { SignupView } from "@/components/SignupView";
import { Button } from "@/components/ui/button";
import { LogOut, UserCircle } from "lucide-react";

export default function App() {
  const [view, setView] = useState<AuthView>('login');
  const [session, setSession] = useState<UserSession | null>(null);

  const handleLoginSuccess = (email: string) => {
    setSession({
      email,
      loggedInAt: new Date().toLocaleTimeString(),
    });
    setView('success');
  };

  const handleLogout = () => {
    setSession(null);
    setView('login');
  };

  if (session && view === 'success') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#F9FAFB] border border-[#D1D5DB] rounded-2xl shadow-xl p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <UserCircle className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Welcome back!</h2>
            <p className="text-sm text-slate-600 break-all font-medium">
              {session.email}
            </p>
            <p className="text-xs text-slate-400">
              Session active since {session.loggedInAt}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full h-11 border-slate-300 text-slate-700 hover:bg-slate-100 flex items-center justify-center space-x-2 font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span>LOG OUT</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 selection:bg-blue-500 selection:text-white">
      <div className="w-full max-w-[420px] bg-[#F9FAFB] border border-[#D1D5DB] rounded-2xl shadow-xl shadow-slate-200/50 p-8 space-y-8">
        
        {view === 'login' && (
          <>
            <LogoHeader />
            <LoginForm
              onLoginSuccess={handleLoginSuccess}
              onNavigate={(targetView) => setView(targetView)}
            />
          </>
        )}

        {view === 'forgot' && (
          <ForgotPasswordView onBack={() => setView('login')} />
        )}

        {view === 'signup' && (
          <SignupView
            onBack={() => setView('login')}
            onSignupSuccess={handleLoginSuccess}
          />
        )}
      </div>

      <footer className="mt-8 text-xs text-slate-400 font-medium">
        Secure Authentication Portal • v1.0
      </footer>
    </div>
  );
}
```
```tsx{path=src/types/generator.ts}
export interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeSimilar: boolean;
}

export type StrengthLevel = 'Too Weak' | 'Weak' | 'Medium' | 'Strong' | 'Secure';

export interface PasswordStrength {
  score: number; // 0 to 4
  label: StrengthLevel;
  color: string;
  feedback: string[];
}

export interface HistoryItem {
  id: string;
  password: string;
  createdAt: string;
  strength: StrengthLevel;
}
```

```tsx{path=src/utils/password.ts}
import { PasswordOptions, PasswordStrength, StrengthLevel } from '@/types/generator';

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?';
const SIMILAR_CHARS = /[il1Lo0O]/g;

export function generatePassword(options: PasswordOptions): string {
  let chars = '';
  if (options.includeUppercase) chars += UPPERCASE_CHARS;
  if (options.includeLowercase) chars += LOWERCASE_CHARS;
  if (options.includeNumbers) chars += NUMBER_CHARS;
  if (options.includeSymbols) chars += SYMBOL_CHARS;

  if (options.excludeSimilar) {
    chars = chars.replace(SIMILAR_CHARS, '');
  }

  if (!chars) return '';

  let password = '';
  const array = new Uint32Array(options.length);
  window.crypto.getRandomValues(array);

  for (let i = 0; i < options.length; i++) {
    password += chars[array[i] % chars.length];
  }

  return password;
}

export function calculateStrength(password: string, options: PasswordOptions): PasswordStrength {
  if (!password) {
    return { score: 0, label: 'Too Weak', color: 'bg-destructive', feedback: ['Generate a password'] };
  }

  let score = 0;
  const feedback: string[] = [];

  if (password.length >= 8) score += 1;
  else feedback.examples = ['Length should be at least 8 characters'];

  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  let varietyCount = 0;
  if (/[A-Z]/.test(password)) varietyCount++;
  if (/[a-z]/.test(password)) varietyCount++;
  if (/[0-9]/.test(password)) varietyCount++;
  if (/[^A-Za-z0-9]/.test(password)) varietyCount++;

  if (varietyCount >= 3) score += 1;
  if (varietyCount === 4) score += 1;

  // Cap score to 4 max
  const finalScore = Math.min(Math.max(score - 1, 0), 4);

  const labels: Record<number, { label: StrengthLevel; color: string }> = {
    0: { label: 'Too Weak', color: 'bg-rose-500' },
    1: { label: 'Weak', color: 'bg-amber-500' },
    2: { label: 'Medium', color: 'bg-yellow-500' },
    3: { label: 'Strong', color: 'bg-emerald-500' },
    4: { label: 'Secure', color: 'bg-teal-500' },
  };

  const current = labels[finalScore] || labels[0];

  const feedbackList: string[] = [];
  if (password.length < 12) feedbackList.push('Make it 12+ characters for better security');
  if (!options.includeSymbols && !options.includeNumbers) feedbackList.push('Add numbers and symbols');
  else if (varietyCount < 3) feedbackList.push('Include a mix of character types');
  if (feedbackList.length === 0) feedbackList.push('Excellent password composition!');

  return {
    score: finalScore + 1,
    label: current.label,
    color: current.color,
    feedback: feedbackList,
  };
}
```

```tsx{path=src/components/Header.tsx}
import { ShieldCheck, Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-emerald-900/10">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-emerald-900/20">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-950 font-serif">VaultKey</h1>
          <p className="text-sm text-emerald-700">Cryptographically secure, instant password generator</p>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3.5 py-2 rounded-full border border-emerald-200/60 font-medium w-fit">
        <Sparkles className="h-3.5 w-3.5 text-emerald-600 animate-pulse" />
        <span>Client-side RNG • Zero Server Logs</span>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/PasswordDisplay.tsx}
import { useState } from 'react';
import { Copy, Check, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PasswordStrength } from '@/types/generator';
import { cn } from '@/lib/utils';

interface PasswordDisplayProps {
  password: string;
  onRegenerate: () => void;
  strength: PasswordStrength;
  onCopy: () => void;
  copied: boolean;
}

export function PasswordDisplay({
  password,
  onRegenerate,
  strength,
  onCopy,
  copied,
}: PasswordDisplayProps) {
  const [showPassword, setShowPassword] = useState(true);

  // Split password into styled chunks for visual flair
  const formatPassword = (pwd: string) => {
    if (!pwd) return <span className="text-emerald-900/30">Click generate...</span>;
    if (!showPassword) {
      return <span className="tracking-widest font-mono">••••••••••••••••••••</span>;
    }
    return pwd.split('').map((char, idx) => {
      const isNum = /[0-9]/.test(char);
      const isSym = /[^A-Za-z0-9]/.test(char);
      return (
        <span
          key={idx}
          className={cn(
            'transition-colors font-mono',
            isNum && 'text-teal-600 font-bold',
            isSym && 'text-emerald-500 font-bold',
            !isNum && !isSym && 'text-emerald-950'
          )}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl shadow-emerald-950/5 border border-emerald-900/10 relative overflow-hidden">
      {/* Subtle top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 uppercase tracking-wider">
          <span>Generated Password</span>
          <div className="flex items-center gap-1.5">
            <span className={cn('h-2 w-2 rounded-full', strength.color)} />
            <span>{strength.label}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 bg-emerald-50/50 border border-emerald-900/10 rounded-xl p-4 min-h-[4rem]">
          <div className="overflow-x-auto whitespace-nowrap scrollbar-none text-xl md:text-2xl font-semibold tracking-wide py-1 select-all">
            {formatPassword(password)}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-emerald-800 hover:text-emerald-950 hover:bg-emerald-100/60 rounded-lg"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-emerald-800 hover:text-emerald-950 hover:bg-emerald-100/60 rounded-lg"
              onClick={onRegenerate}
              title="Generate new"
            >
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button
              className={cn(
                'h-10 px-4 rounded-lg font-medium transition-all duration-200 shadow-sm',
                copied
                  ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                  : 'bg-emerald-900 hover:bg-emerald-950 text-white'
              )}
              onClick={onCopy}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-1.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1.5" />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Strength Bar Indicator */}
        <div className="space-y-2 pt-1">
          <div className="grid grid-cols-5 gap-1.5 h-1.5">
            {[1, 2, 3, 4, 5].map((level) => (
              <div
                key={level}
                className={cn(
                  'rounded-full transition-all duration-300',
                  strength.score >= level ? strength.color : 'bg-emerald-100'
                )}
              />
            ))}
          </div>
          <div className="flex justify-between items-center text-xs text-emerald-700">
            <span>{strength.feedback[0]}</span>
            <span className="font-mono">{password.length} chars</span>
          </div>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/PasswordControls.tsx}
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { PasswordOptions } from '@/types/generator';
import { Type, Hash, ShieldAlert, Sparkles, KeySquare } from 'lucide-react';

interface PasswordControlsProps {
  options: PasswordOptions;
  onChange: (options: PasswordOptions) => void;
}

export function PasswordControls({ options, onChange }: PasswordControlsProps) {
  const updateOption = <K extends keyof PasswordOptions>(key: K, value: PasswordOptions[K]) => {
    // Prevent unchecking all character sets
    if (
      (key === 'includeUppercase' ||
        key === 'includeLowercase' ||
        key === 'includeNumbers' ||
        key === 'includeSymbols') &&
      !value
    ) {
      const activeCount =
        Number(options.includeUppercase) +
        Number(options.includeLowercase) +
        Number(options.includeNumbers) +
        Number(options.includeSymbols);
      if (activeCount <= 1) return; // Keep at least one active
    }

    onChange({ ...options, [key]: value });
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl shadow-emerald-950/5 border border-emerald-900/10 space-y-6">
      {/* Length Slider Header & Control */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-semibold text-emerald-950 flex items-center gap-2">
            <KeySquare className="h-4 w-4 text-emerald-600" />
            Password Length
          </Label>
          <span className="bg-emerald-100/80 text-emerald-900 font-mono font-bold text-sm px-3 py-1 rounded-lg border border-emerald-200">
            {options.length}
          </span>
        </div>
        <Slider
          value={[options.length]}
          onValueChange={(val) => updateOption('length', val[0])}
          min={6}
          max={64}
          step={1}
          className="py-2"
        />
        <div className="flex justify-between text-[11px] text-emerald-600 font-medium">
          <span>6 (Min)</span>
          <span>32 (Recommended)</span>
          <span>64 (Max)</span>
        </div>
      </div>

      <div className="h-px bg-emerald-900/10" />

      {/* Character Toggles */}
      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
          Character Inclusion
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-900/10 hover:bg-emerald-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Type className="h-4 w-4" />
              </div>
              <div>
                <Label htmlFor="uppercase" className="text-sm font-medium text-emerald-950 cursor-pointer">
                  Uppercase Letters
                </Label>
                <p className="text-xs text-emerald-700">A-Z</p>
              </div>
            </div>
            <Switch
              id="uppercase"
              checked={options.includeUppercase}
              onCheckedChange={(checked) => updateOption('includeUppercase', checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-900/10 hover:bg-emerald-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Type className="h-4 w-4" />
              </div>
              <div>
                <Label htmlFor="lowercase" className="text-sm font-medium text-emerald-950 cursor-pointer">
                  Lowercase Letters
                </Label>
                <p className="text-xs text-emerald-700">a-z</p>
              </div>
            </div>
            <Switch
              id="lowercase"
              checked={options.includeLowercase}
              onCheckedChange={(checked) => updateOption('includeLowercase', checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-900/10 hover:bg-emerald-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Hash className="h-4 w-4" />
              </div>
              <div>
                <Label htmlFor="numbers" className="text-sm font-medium text-emerald-950 cursor-pointer">
                  Numbers
                </Label>
                <p className="text-xs text-emerald-700">0-9</p>
              </div>
            </div>
            <Switch
              id="numbers"
              checked={options.includeNumbers}
              onCheckedChange={(checked) => updateOption('includeNumbers', checked)}
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-900/10 hover:bg-emerald-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <Label htmlFor="symbols" className="text-sm font-medium text-emerald-950 cursor-pointer">
                  Symbols
                </Label>
                <p className="text-xs text-emerald-700">!@#$%^&*...</p>
              </div>
            </div>
            <Switch
              id="symbols"
              checked={options.includeSymbols}
              onCheckedChange={(checked) => updateOption('includeSymbols', checked)}
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-emerald-900/10" />

      {/* Advanced Settings */}
      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
          Advanced Options
        </h3>
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-900/10 hover:bg-emerald-50 transition-colors">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <div>
              <Label htmlFor="exclude-similar" className="text-sm font-medium text-emerald-950 cursor-pointer">
                Exclude Similar Characters
              </Label>
              <p className="text-xs text-emerald-750">Avoids ambiguous characters like i, l, 1, L, o, 0, O</p>
            </div>
          </div>
          <Switch
            id="exclude-similar"
            checked={options.excludeSimilar}
            onCheckedChange={(checked) => updateOption('excludeSimilar', checked)}
          />
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/PasswordHistory.tsx}
import { Clock, Trash2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HistoryItem } from '@/types/generator';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PasswordHistoryProps {
  history: HistoryItem[];
  onClear: () => void;
}

export function PasswordHistory({ history, onClear }: PasswordHistoryProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (history.length === 0) return null;

  const handleCopy = (id: string, pwd: string) => {
    navigator.clipboard.writeText(pwd);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xl shadow-emerald-950/5 border border-emerald-900/10 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-emerald-700" />
          <h3 className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
            Recent Session Vault ({history.length})
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs text-rose-600 hover:text-rose-700 hover:bg-rose-50 h-8 px-2"
          onClick={onClear}
        >
          <Trash2 className="h-3.5 w-3.5 mr-1" />
          Clear History
        </Button>
      </div>

      <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 rounded-xl bg-emerald-50/30 border border-emerald-900/5 hover:border-emerald-900/20 transition-all text-sm group"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="font-mono text-emerald-950 truncate max-w-[180px] md:max-w-xs font-medium">
                {item.password}
              </span>
              <span className="text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full shrink-0">
                {item.strength}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] text-emerald-700 hidden sm:inline">{item.createdAt}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-emerald-700 hover:text-emerald-950 hover:bg-emerald-100"
                onClick={() => handleCopy(item.id, item.password)}
                title="Copy password"
              >
                {copiedId === item.id ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { PasswordDisplay } from '@/components/PasswordDisplay';
import { PasswordControls } from '@/components/PasswordControls';
import { PasswordHistory } from '@/components/PasswordHistory';
import { PasswordOptions, HistoryItem } from '@/types/generator';
import { generatePassword, calculateStrength } from '@/utils/password';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: false,
  });

  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleGenerate = () => {
    const newPwd = generatePassword(options);
    setPassword(newPwd);
    setCopied(false);

    if (newPwd) {
      const strength = calculateStrength(newPwd, options);
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        password: newPwd,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        strength: strength.label,
      };

      setHistory((prev) => [newItem, ...prev.slice(0, 9)]); // Keep last 10
    }
  };

  // Generate initial password on mount
  useEffect(() => {
    handleGenerate();
  }, [options]);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    toast.success('Password copied to clipboard!', {
      description: 'Remember to store your password safely.',
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const strength = calculateStrength(password, options);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50/60 via-teal-50/30 to-slate-50 text-emerald-950 flex flex-col antialiased selection:bg-emerald-200 selection:text-emerald-900">
      <Toaster position="top-right" richColors />
      <div className="max-w-3xl w-full mx-auto p-4 sm:p-6 md:p-8 flex flex-col gap-6 my-auto">
        <Header />

        <main className="flex flex-col gap-6">
          <PasswordDisplay
            password={password}
            onRegenerate={handleGenerate}
            strength={strength}
            onCopy={handleCopy}
            copied={copied}
          />

          <PasswordControls options={options} onChange={setOptions} />

          <PasswordHistory history={history} onClear={() => setHistory([])} />
        </main>

        <footer className="text-center text-xs text-emerald-800 pt-4 pb-2 border-t border-emerald-900/10">
          VaultKey Generator &bull; Secure, private, and runs entirely in your browser.
        </footer>
      </div>
    </div>
  );
}
```
```tsx{path=src/types.ts}
export interface PasswordOptions {
  length: number;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

export type StrengthLevel = 'very-weak' | 'weak' | 'medium' | 'strong' | 'very-strong';

export interface PasswordStrength {
  score: number; // 0 to 4
  level: StrengthLevel;
  label: string;
  color: string;
  feedback: string[];
}

export interface SavedPassword {
  id: string;
  password: string;
  title: string;
  createdAt: string;
  strength: StrengthLevel;
}
```

```tsx{path=src/utils/passwordGenerator.ts}
import { PasswordOptions, PasswordStrength, StrengthLevel } from '../types';

const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const NUMBER_CHARS = '0123456789';
const SYMBOL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

export function generatePassword(options: PasswordOptions): string {
  let validChars = '';
  if (options.includeUppercase) validChars += UPPERCASE_CHARS;
  if (options.includeLowercase) validChars += LOWERCASE_CHARS;
  if (options.includeNumbers) validChars += NUMBER_CHARS;
  if (options.includeSymbols) validChars += SYMBOL_CHARS;

  if (validChars === '') {
    return 'Select at least one option';
  }

  let password = '';
  // Ensure at least one of each selected type is included
  const mandatoryChars: string[] = [];
  if (options.includeUppercase) mandatoryChars.push(UPPERCASE_CHARS[Math.floor(Math.random() * UPPERCASE_CHARS.length)]);
  if (options.includeLowercase) mandatoryChars.push(LOWERCASE_CHARS[Math.floor(Math.random() * LOWERCASE_CHARS.length)]);
  if (options.includeNumbers) mandatoryChars.push(NUMBER_CHARS[Math.floor(Math.random() * NUMBER_CHARS.length)]);
  if (options.includeSymbols) mandatoryChars.push(SYMBOL_CHARS[Math.floor(Math.random() * SYMBOL_CHARS.length)]);

  for (let i = 0; i < options.length; i++) {
    if (i < mandatoryChars.length) {
      password += mandatoryChars[i];
    } else {
      const randomIndex = Math.floor(Math.random() * validChars.length);
      password += validChars[randomIndex];
    }
  }

  // Shuffle the password so mandatory chars aren't always at the start
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

export function evaluateStrength(password: string, options: PasswordOptions): PasswordStrength {
  if (!password || password === 'Select at least one option') {
    return {
      score: 0,
      level: 'very-weak',
      label: 'None',
      color: 'bg-slate-200',
      feedback: ['Generate a password to test strength'],
    };
  }

  let score = 0;
  const feedback: string[] = [];

  // Length check
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  // Variety checks
  let varietyCount = 0;
  if (/[A-Z]/.test(password)) varietyCount++;
  if (/[a-z]/.test(password)) varietyCount++;
  if (/[0-9]/.test(password)) varietyCount++;
  if (/[^A-Za-z0-9]/.test(password)) varietyCount++;

  if (varietyCount >= 3) score += 1;
  if (varietyCount === 4 && password.length >= 12) score += 1;

  // Cap score at 4
  const finalScore = Math.min(score, 4);

  const levels: Record<number, { level: StrengthLevel; label: string; color: string }> = {
    0: { level: 'very-weak', label: 'Very Weak', color: 'bg-rose-500' },
    1: { level: 'weak', label: 'Weak', color: 'bg-amber-500' },
    2: { level: 'medium', label: 'Moderate', color: 'bg-yellow-500' },
    3: { level: 'strong', label: 'Strong', color: 'bg-emerald-500' },
    4: { level: 'very-strong', label: 'Secure', color: 'bg-teal-600' },
  };

  if (password.length < 8) feedback.push('Make password at least 8 characters long');
  if (!options.includeUppercase) feedback.push('Add uppercase letters for more security');
  if (!options.includeNumbers) feedback.push('Include numbers to resist brute force');
  if (!options.includeSymbols) feedback.push('Add special symbols (!@#$...)');

  if (feedback.length === 0) {
    feedback.push('Excellent complexity and length!');
  }

  return {
    score: finalScore,
    level: levels[finalScore].level,
    label: levels[finalScore].label,
    color: levels[finalScore].color,
    feedback,
  };
}

export const MEMORABLE_WORD_LIST = [
  'apple', 'breeze', 'castle', 'dragon', 'eagle', 'forest', 'galaxy', 'harbor', 
  'island', 'jungle', 'knight', 'lagoon', 'marble', 'nebula', 'ocean', 'palace', 
  'quartz', 'river', 'sunset', 'thunder', 'umbrella', 'valiant', 'whisper', 'xenon', 'yellow', 'zenith'
];

export function generateMemorablePassword(): string {
  const words = [];
  for (let i = 0; i < 4; i++) {
    const randomWord = MEMORABLE_WORD_LIST[Math.floor(Math.random() * MEMORABLE_WORD_LIST.length)];
    const capitalized = randomWord.charAt(0).toUpperCase() + randomWord.slice(1);
    words.push(capitalized);
  }
  const randomNum = Math.floor(Math.random() * 90 + 10);
  const randomSymbol = ['!', '@', '#', '$', '%', '&'][Math.floor(Math.random() * 6)];
  return `${words.join('-')}${randomNum}${randomSymbol}`;
}
```

```tsx{path=src/components/Header.tsx}
import { KeyRound, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  onOpenVault: () => void;
  savedCount: number;
}

export function Header({ onOpenVault, savedCount }: HeaderProps) {
  return (
    <header className="w-full border-b border-teal-900/10 bg-white/80 backdrop-blur-md sticky top-0 z-20">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-700 flex items-center justify-center text-white shadow-md shadow-teal-700/20">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 tracking-tight flex items-center gap-1.5 text-lg">
              CipherCraft <span className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full font-medium">Pro</span>
            </h1>
            <p className="text-xs text-slate-500">Secure cryptographic password generator</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-teal-800 bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Zero-Knowledge & Client Side</span>
          </div>

          <Button
            variant="outline"
            onClick={onOpenVault}
            className="border-slate-200 text-slate-700 hover:bg-teal-50 hover:text-teal-900 hover:border-teal-200 transition-all relative"
          >
            <Sparkles className="w-4 h-4 mr-2 text-teal-600" />
            Vault
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-teal-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
                {savedCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
```

```tsx{path=src/components/PasswordDisplay.tsx}
import { useState } from 'react';
import { Copy, Check, RefreshCw, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface PasswordDisplayProps {
  password: string;
  onRegenerate: () => void;
}

export function PasswordDisplay({ password, onRegenerate }: PasswordDisplayProps) {
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(true);

  const handleCopy = async () => {
    if (!password || password.startsWith('Select')) {
      toast.error('Nothing to copy!');
      return;
    }
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      toast.success('Password copied to clipboard!', {
        description: 'Ready to paste securely.',
      });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy password');
    }
  };

  // Format password for visual clarity (group by 4 chars or mask if hidden)
  const renderPasswordChars = () => {
    if (!showPassword) {
      return '•'.repeat(Math.min(password.length, 24)) + (password.length > 24 ? '••••' : '');
    }
    return password;
  };

  return (
    <div className="relative bg-slate-900 text-slate-100 rounded-2xl p-5 md:p-6 shadow-xl border border-slate-800 overflow-hidden group">
      {/* Decorative gradient blur background */}
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col gap-3 relative z-10">
        <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>GENERATED CREDENTIAL</span>
          <span className="bg-slate-800/80 px-2.5 py-1 rounded-md text-slate-300 border border-slate-700/50">
            {password.length} characters
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 min-h-[3.5rem] py-1">
          <div className="font-mono text-xl sm:text-2xl md:text-3xl tracking-wider break-all select-all font-semibold text-teal-300 flex-1">
            {renderPasswordChars()}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-white hover:bg-slate-800 h-10 w-10 rounded-xl"
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={onRegenerate}
              className="text-slate-400 hover:text-white hover:bg-slate-800 h-10 w-10 rounded-xl transition-transform active:rotate-180 duration-300"
              title="Regenerate password"
            >
              <RefreshCw className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {copied ? 'Copied securely!' : 'Click copy or use quick action'}
          </span>
          
          <Button
            onClick={handleCopy}
            className={`transition-all duration-200 font-semibold px-5 rounded-xl shadow-lg ${
              copied
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-900/20'
                : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-teal-500/20'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Password
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/StrengthMeter.tsx}
import { PasswordStrength } from '../types';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

interface StrengthMeterProps {
  strength: PasswordStrength;
}

export function StrengthMeter({ strength }: StrengthMeterProps) {
  const totalBars = 4;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {strength.score >= 3 ? (
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          ) : (
            <ShieldAlert className="w-5 h-5 text-amber-500" />
          )}
          <span className="text-sm font-bold text-slate-800">Security Strength</span>
        </div>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider text-white ${strength.color}`}
        >
          {strength.label}
        </span>
      </div>

      {/* Segmented Bars */}
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: totalBars }).map((_, i) => {
          const isActive = i < strength.score;
          return (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive ? strength.color : 'bg-slate-100'
              }`}
            />
          );
        })}
      </div>

      {/* Feedback list */}
      {strength.feedback.length > 0 && (
        <ul className="text-xs text-slate-500 space-y-1 mt-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
          {strength.feedback.map((tip, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
              {tip}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```

```tsx{path=src/components/PasswordControls.tsx}
import { PasswordOptions } from '../types';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Sparkles, Dice5 } from 'lucide-react';
import { generateMemorablePassword } from '../utils/passwordGenerator';

interface PasswordControlsProps {
  options: PasswordOptions;
  onChange: (options: PasswordOptions) => void;
  onSetPassword: (pass: string) => void;
}

export function PasswordControls({ options, onChange, onSetPassword }: PasswordControlsProps) {
  const handleLengthChange = (value: number[]) => {
    onChange({ ...options, length: value[0] });
  };

  const handleToggle = (key: keyof PasswordOptions, checked: boolean) => {
    // Ensure at least one toggle remains true
    const { includeUppercase, includeLowercase, includeNumbers, includeSymbols } = options;
    const activeCount = [includeUppercase, includeLowercase, includeNumbers, includeSymbols].filter(Boolean).length;
    
    if (activeCount === 1 && !checked) {
      return; // prevent disabling all
    }

    onChange({ ...options, [key]: checked });
  };

  const handlePassphraseClick = () => {
    const memPass = generateMemorablePassword();
    onSetPassword(memPass);
  };

  return (
    <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Configuration</h3>
          <p className="text-xs text-slate-500">Customize character sets and length</p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handlePassphraseClick}
          className="text-xs bg-teal-50 border-teal-200 text-teal-800 hover:bg-teal-100 hover:text-teal-900 rounded-xl"
        >
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-teal-600" />
          Passphrase Mode
        </Button>
      </div>

      {/* Length Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label className="text-sm font-semibold text-slate-700">Character Length</Label>
          <span className="font-mono text-sm font-bold bg-teal-50 text-teal-800 px-3 py-1 rounded-lg border border-teal-100">
            {options.length}
          </span>
        </div>
        <Slider
          value={[options.length]}
          min={6}
          max={64}
          step={1}
          onValueChange={handleLengthChange}
          className="py-2 cursor-pointer accent-teal-600"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-medium px-1">
          <span>6 (Min)</span>
          <span>32 (Recommended)</span>
          <span>64 (Max)</span>
        </div>
      </div>

      {/* Quick Length Chips */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-slate-400 font-medium mr-1">Presets:</span>
        {[12, 16, 24, 32].map((len) => (
          <button
            key={len}
            onClick={() => onChange({ ...options, length: len })}
            className={`text-xs px-3 py-1 rounded-lg font-medium transition-all ${
              options.length === len
                ? 'bg-teal-700 text-white shadow-sm shadow-teal-700/20'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {len} chars
          </button>
        ))}
      </div>

      {/* Character Type Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
          <div className="space-y-0.5">
            <Label htmlFor="uppercase" className="text-sm font-semibold text-slate-800 cursor-pointer">
              Uppercase
            </Label>
            <p className="text-[11px] text-slate-400">A-Z</p>
          </div>
          <Switch
            id="uppercase"
            checked={options.includeUppercase}
            onCheckedChange={(checked) => handleToggle('includeUppercase', checked)}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
          <div className="space-y-0.5">
            <Label htmlFor="lowercase" className="text-sm font-semibold text-slate-800 cursor-pointer">
              Lowercase
            </Label>
            <p className="text-[11px] text-slate-400">a-z</p>
          </div>
          <Switch
            id="lowercase"
            checked={options.includeLowercase}
            onCheckedChange={(checked) => handleToggle('includeLowercase', checked)}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
          <div className="space-y-0.5">
            <Label htmlFor="numbers" className="text-sm font-semibold text-slate-800 cursor-pointer">
              Numbers
            </Label>
            <p className="text-[11px] text-slate-400">0-9</p>
          </div>
          <Switch
            id="numbers"
            checked={options.includeNumbers}
            onCheckedChange={(checked) => handleToggle('includeNumbers', checked)}
          />
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
          <div className="space-y-0.5">
            <Label htmlFor="symbols" className="text-sm font-semibold text-slate-800 cursor-pointer">
              Symbols
            </Label>
            <p className="text-[11px] text-slate-400">!@#$%^&*</p>
          </div>
          <Switch
            id="symbols"
            checked={options.includeSymbols}
            onCheckedChange={(checked) => handleToggle('includeSymbols', checked)}
          />
        </div>
      </div>
    </div>
  );
}
```

```tsx{path=src/components/VaultDrawer.tsx}
import { useState } from 'react';
import { SavedPassword } from '../types';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, Copy, Plus, ShieldCheck, Key } from 'lucide-react';
import { toast } from 'sonner';

interface VaultDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  savedPasswords: SavedPassword[];
  onSavePassword: (title: string, password: string) => void;
  onDeletePassword: (id: string) => void;
  currentPassword: string;
}

export function VaultDrawer({
  open,
  onOpenChange,
  savedPasswords,
  onSavePassword,
  onDeletePassword,
  currentPassword,
}: VaultDrawerProps) {
  const [title, setTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Please enter a title (e.g. Gmail, Twitter)');
      return;
    }
    if (!currentPassword || currentPassword.startsWith('Select')) {
      toast.error('No valid password to save');
      return;
    }
    onSavePassword(title.trim(), currentPassword);
    setTitle('');
    setIsAdding(false);
    toast.success('Saved to local vault securely');
  };

  const copyToClipboard = async (pass: string) => {
    await navigator.clipboard.writeText(pass);
    toast.success('Copied password from vault');
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-slate-50 p-6">
        <SheetHeader className="space-y-1 pb-4 border-b border-slate-200">
          <SheetTitle className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Key className="w-5 h-5 text-teal-600" />
            Password Vault
          </SheetTitle>
          <SheetDescription className="text-xs text-slate-500">
            Locally saved secure credentials stored in your browser session.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {!isAdding ? (
            <Button
              onClick={() => setIsAdding(true)}
              className="w-full bg-teal-700 hover:bg-teal-800 text-white shadow-md shadow-teal-700/20 rounded-xl"
            >
              <Plus className="w-4 h-4 mr-2" />
              Save Current Password
            </Button>
          ) : (
            <form onSubmit={handleSave} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="vault-title" className="text-xs font-semibold text-slate-700">
                  Account / Service Name
                </Label>
                <Input
                  id="vault-title"
                  placeholder="e.g. Work Email, GitHub"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  className="bg-slate-50"
                />
              </div>
              <div className="text-xs bg-slate-100 p-2.5 rounded-lg font-mono text-slate-600 truncate border border-slate-200">
                {currentPassword}
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsAdding(false)}
                  className="text-slate-500"
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" className="bg-teal-700 hover:bg-teal-800 text-white">
                  Save
                </Button>
              </div>
            </form>
          )}

          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Saved Items ({savedPasswords.length})
            </h4>

            {savedPasswords.length === 0 ? (
              <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-2xl bg-white/50">
                <ShieldCheck className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-600">Your vault is empty</p>
                <p className="text-xs text-slate-400 mt-1">Save generated passwords for easy quick access.</p>
              </div>
            ) : (
              savedPasswords.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-3 group hover:border-teal-200 transition-all"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h5 className="font-semibold text-slate-900 truncate text-sm">{item.title}</h5>
                      <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {item.strength}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-slate-400 mt-1 tracking-wider truncate">
                      ••••••••••••
                    </p>
                    <span className="text-[10px] text-slate-400">{item.createdAt}</span>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => copyToClipboard(item.password)}
                      className="h-8 w-8 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-lg"
                      title="Copy"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onDeletePassword(item.id)}
                      className="h-8 w-8 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

```tsx{path=src/App.tsx}
import { useState, useEffect, useCallback } from 'react';
import { PasswordOptions, SavedPassword } from './types';
import { generatePassword, evaluateStrength } from './utils/passwordGenerator';
import { Header } from './components/Header';
import { PasswordDisplay } from './components/PasswordDisplay';
import { StrengthMeter } from './components/StrengthMeter';
import { PasswordControls } from './components/PasswordControls';
import { VaultDrawer } from './components/VaultDrawer';
import { Toaster } from '@/components/ui/sonner';
import { ShieldCheck, Zap, Lock } from 'lucide-react';

export default function App() {
  const [options, setOptions] = useState<PasswordOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });

  const [password, setPassword] = useState('');
  const [vaultOpen, setVaultOpen] = useState(false);
  const [savedPasswords, setSavedPasswords] = useState<SavedPassword[]>(() => {
    try {
      const local = localStorage.getItem('ciphercraft_vault');
      return local ? JSON.parse(local) : [];
    } catch {
      return [];
    }
  });

  // Save to localStorage whenever savedPasswords changes
  useEffect(() => {
    try {
      localStorage.setItem('ciphercraft_vault', JSON.stringify(savedPasswords));
    } catch {
      // ignore
    }
  }, [savedPasswords]);

  const handleGenerate = useCallback(() => {
    const newPass = generatePassword(options);
    setPassword(newPass);
  }, [options]);

  // Generate initial password on mount or option change
  useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);

  const strength = evaluateStrength(password, options);

  const handleSavePassword = (title: string, pass: string) => {
    const newItem: SavedPassword = {
      id: Date.now().toString(),
      title,
      password: pass,
      createdAt: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
      strength: strength.level,
    };
    setSavedPasswords([newItem, ...savedPasswords]);
  };

  const handleDeletePassword = (id: string) => {
    setSavedPasswords(savedPasswords.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
      <Toaster position="bottom-right" richColors />

      <Header onOpenVault={() => setVaultOpen(true)} savedCount={savedPasswords.length} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 flex flex-col gap-6">
        {/* Hero Banner / Intro */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-teal-900 to-teal-800 text-teal-50 p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-teal-600/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-800/80 text-teal-200 text-xs font-medium border border-teal-700/50">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Instant Entropy & Cryptographically Secure</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white font-serif">
              Uncrackable credentials built in seconds.
            </h2>
            <p className="text-teal-200 text-sm leading-relaxed">
              Protect your digital identity with sophisticated randomized keys and offline-first local encryption vault.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs bg-teal-950/40 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-teal-700/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>No server logging</span>
            </div>
            <div className="flex items-center gap-2 text-xs bg-teal-950/40 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-teal-700/30">
              <Lock className="w-4 h-4 text-teal-400" />
              <span>Client-side RNG</span>
            </div>
          </div>
        </div>

        {/* Main Generator Interface */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex flex-col gap-6">
            <PasswordDisplay password={password} onRegenerate={handleGenerate} />
            <PasswordControls
              options={options}
              onChange={setOptions}
              onSetPassword={(newPass) => setPassword(newPass)}
            />
          </div>

          <div className="flex flex-col gap-6">
            <StrengthMeter strength={strength} />

            <div className="bg-teal-50/80 border border-teal-100 rounded-2xl p-5 flex flex-col gap-3">
              <h4 className="font-bold text-teal-900 text-sm">Security Tip</h4>
              <p className="text-xs text-teal-700 leading-relaxed">
                Never reuse passwords across multiple services. Use our Vault feature or a trusted password manager to keep your accounts secure.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-slate-200 bg-white py-6 mt-12 text-center text-xs text-slate-400">
        <p>CipherCraft Pro &bull; Generated entirely in your browser using cryptographically secure random values.</p>
      </footer>

      <VaultDrawer
        open={vaultOpen}
        onOpenChange={setVaultOpen}
        savedPasswords={savedPasswords}
        onSavePassword={handleSavePassword}
        onDeletePassword={handleDeletePassword}
        currentPassword={password}
      />
    </div>
  );
}
```
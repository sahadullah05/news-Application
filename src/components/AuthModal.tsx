import { FormEvent, useEffect, useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import { AVATAR_COLORS } from '../data/seedData';
import { UserAccount } from '../types/editorial';

interface AuthModalProps {
  existingAccounts: UserAccount[];
  onAuthSuccess: (user: UserAccount, isNewAccount: boolean) => void;
  onClose: () => void;
}

export function AuthModal({
  existingAccounts,
  onAuthSuccess,
  onClose
}: AuthModalProps) {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();

    if (!cleanedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setError('Enter a valid email address.');
      return;
    }

    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    if (mode === 'login') {
      const matched = existingAccounts.find(
        (acc) => acc.email.toLowerCase() === cleanedEmail && acc.password === password
      );
      if (!matched) {
        setError('No matching account found on this device. Switch to Sign Up to create one.');
        return;
      }
      setError('');
      onAuthSuccess(matched, false);
      return;
    }

    if (!name.trim()) {
      setError('Please enter your display name.');
      return;
    }

    const alreadyExists = existingAccounts.some(
      (acc) => acc.email.toLowerCase() === cleanedEmail
    );
    if (alreadyExists) {
      setError('An account with this email already exists. Switch to Log In.');
      return;
    }

    const baseHandle = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.+|\.+$/g, '') || 'user';
    const formattedHandle = `@${baseHandle}`;

    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      handle: formattedHandle,
      email: cleanedEmail,
      password,
      bio: bio.trim() || 'Reader, creator & debater on THE DAILY.',
      avatarColor: AVATAR_COLORS[0],
      followers: 1,
      following: 4,
      joinedAt: 'Dec 2026'
    };

    setError('');
    onAuthSuccess(newUser, true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[460px] max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
              Creator &amp; Reader Account
            </p>
            <h2
              id="auth-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]"
            >
              {mode === 'signup' ? 'Join THE DAILY' : 'Welcome back'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 mb-6 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31]">
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-[#111110] text-white border border-[#111110] dark:bg-white dark:text-[#0C0C0D] dark:border-white'
                : 'text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-[#111110] text-white border border-[#111110] dark:bg-white dark:text-[#0C0C0D] dark:border-white'
                : 'text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
            }`}
          >
            Log In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label htmlFor="auth-name" className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  Full name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sahad Ali"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
                />
              </div>

              <div>
                <label htmlFor="auth-bio" className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  Short bio (optional)
                </label>
                <input
                  id="auth-bio"
                  type="text"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Sharing quick news takes, culture & debates."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@gmail.com"
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 4 characters"
                className="w-full pl-3.5 pr-11 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-white cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-xs font-semibold text-[#B42318] dark:text-[#F28E86]" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#111110] cursor-pointer"
          >
            {mode === 'signup' ? 'Create Account' : 'Log In'}
          </button>

          <p className="text-[11px] text-center text-[#55544E] dark:text-[#9C9CA3]">
            Accounts and posts are stored locally in your browser.
          </p>
        </form>
      </div>
    </div>
  );
}

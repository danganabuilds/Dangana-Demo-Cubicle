import { FormEvent, useState } from 'react';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { DEMO_ADMIN_CREDENTIALS } from '../data/seedData';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

export function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (
      normalizedEmail === DEMO_ADMIN_CREDENTIALS.email.toLowerCase() &&
      password === DEMO_ADMIN_CREDENTIALS.password
    ) {
      setErrorMessage('');
      onLoginSuccess();
      return;
    }
    setErrorMessage('Invalid demo email or passcode. Use the test credentials shown below.');
  };

  const handleFillCredentials = () => {
    setEmail(DEMO_ADMIN_CREDENTIALS.email);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setErrorMessage('');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-2">
          <div className="w-11 h-11 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-[#1B365D]">
            <LockKeyhole className="w-5 h-5" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl font-semibold text-stone-900 tracking-tight">
            Boutique Admin Sign In
          </h1>
          <p className="text-sm text-stone-500">
            Sign in to manage catalogue inventory, Naira pricing, and customer orders.
          </p>
        </div>

        {/* Visible Demo Credentials Box for Testing */}
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-stone-700">Demo Login Credentials</span>
            <button
              type="button"
              onClick={handleFillCredentials}
              className="text-xs font-medium text-[#1B365D] hover:underline whitespace-nowrap"
            >
              Fill credentials
            </button>
          </div>
          <div className="space-y-1 text-xs text-stone-600">
            <div className="flex items-center justify-between gap-2">
              <span>Email</span>
              <code className="font-mono text-stone-900 bg-white px-2 py-0.5 rounded border border-stone-200">
                {DEMO_ADMIN_CREDENTIALS.email}
              </code>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Passcode</span>
              <code className="font-mono text-stone-900 bg-white px-2 py-0.5 rounded border border-stone-200">
                {DEMO_ADMIN_CREDENTIALS.password}
              </code>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-medium text-stone-700 mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@auroralagos.ng"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-stone-700 mb-1.5"
            >
              Passcode
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode"
                className="w-full min-h-[44px] pl-3.5 pr-12 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center absolute right-0 top-0 text-stone-400 hover:text-stone-700 rounded-r-xl"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
          >
            Sign In to Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}

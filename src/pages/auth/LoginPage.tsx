import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, UserCheck, X } from 'lucide-react';
import { useBankStore } from '../../services/bankStore';
import { AlertMessage } from '../../components/ui/FeedbackAndData';

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function LoginPage() {
  const { rememberedUsername, signInDemo } = useBankStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [username, setUsername] = useState(rememberedUsername || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});
  const [formError, setFormError] = useState('');
  const [passkeyNotice, setPasskeyNotice] = useState('');

  const returnTo = searchParams.get('returnTo');
  const canSubmit = Boolean(username.trim() && password);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasskeyNotice('');
    const nextErrors: { username?: string; password?: string } = {};
    if (!username.trim()) nextErrors.username = 'Username is required.';
    if (!password) nextErrors.password = 'Password is required.';
    setFieldErrors(nextErrors);
    setFormError('');

    if (Object.keys(nextErrors).length > 0) return;

    const result = signInDemo({
      username,
      password,
      rememberUsername: remember,
    });

    if (!result.ok || !result.user) {
      setFormError(result.error || 'Unable to sign on with those credentials.');
      return;
    }

    if (returnTo && returnTo.startsWith('/')) {
      navigate(returnTo, { replace: true });
      return;
    }

    navigate(result.user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  };

  const handlePasskeyClick = () => {
    setFormError('');
    setFieldErrors({});
    setPasskeyNotice(
      'No passkey is registered on this device yet. Sign on with your username and password, then manage sign-on preferences in Settings.'
    );
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Primary Sign-On Card */}
      <div className="w-full max-w-[720px] bg-white rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.3)] px-6 sm:px-14 py-9 sm:py-11">
        <h1 className="font-serif text-[30px] sm:text-[34px] font-normal text-[#252525] text-center tracking-tight mb-7">
          {getTimeGreeting()}
        </h1>

        <div className="max-w-[380px] mx-auto">
          {formError && (
            <div className="mb-4">
              <AlertMessage tone="error">{formError}</AlertMessage>
            </div>
          )}

          {passkeyNotice && (
            <div className="mb-4">
              <AlertMessage tone="info">{passkeyNotice}</AlertMessage>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Username Field */}
            <div>
              <div
                className={`relative flex items-center h-[54px] rounded-[12px] border bg-white transition-colors ${
                  fieldErrors.username
                    ? 'border-[#B3261E]'
                    : 'border-[#7A7A78] focus-within:border-[#252525]'
                }`}
              >
                <label htmlFor="login-username" className="sr-only">
                  Username
                </label>
                <input
                  id="login-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  aria-invalid={Boolean(fieldErrors.username)}
                  className="w-full h-full bg-transparent px-4 pr-11 text-[16px] text-[#252525] placeholder-[#5F6368] rounded-[12px] focus:outline-none"
                />
                {username ? (
                  <button
                    type="button"
                    onClick={() => setUsername('')}
                    aria-label="Clear username"
                    className="absolute right-3.5 w-5 h-5 rounded-full border border-[#5F6368] text-[#5F6368] hover:text-[#252525] hover:border-[#252525] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3 h-3" aria-hidden="true" />
                  </button>
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 w-5 h-5 rounded-full border border-[#7A7A78] text-[#7A7A78] inline-flex items-center justify-center pointer-events-none opacity-65"
                  >
                    <X className="w-3 h-3" />
                  </span>
                )}
              </div>
              {fieldErrors.username && (
                <p className="text-[12px] text-[#B3261E] mt-1.5" role="alert">
                  {fieldErrors.username}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="mt-4">
              <div
                className={`relative flex items-center h-[54px] rounded-[12px] border bg-white transition-colors ${
                  fieldErrors.password
                    ? 'border-[#B3261E]'
                    : 'border-[#7A7A78] focus-within:border-[#252525]'
                }`}
              >
                <label htmlFor="login-password" className="sr-only">
                  Password
                </label>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  aria-invalid={Boolean(fieldErrors.password)}
                  className="w-full h-full bg-transparent px-4 pr-16 text-[16px] text-[#252525] placeholder-[#5F6368] rounded-[12px] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 text-[13px] font-medium text-[#5C449B] underline hover:text-[#3D2B6E] cursor-pointer"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {fieldErrors.password && (
                <p className="text-[12px] text-[#B3261E] mt-1.5" role="alert">
                  {fieldErrors.password}
                </p>
              )}
            </div>

            {/* Save username checkbox */}
            <div className="mt-5">
              <label
                htmlFor="login-remember"
                className="inline-flex items-center gap-3 cursor-pointer select-none"
              >
                <input
                  id="login-remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-[20px] h-[20px] rounded-[3px] border border-[#7A7A78] accent-[#252525] cursor-pointer"
                />
                <span className="text-[15px] text-[#252525]">Save username</span>
              </label>
              <p className="text-[12px] text-[#5F6368] leading-[1.45] mt-3">
                To help keep your account secure, save your username only on devices
                that aren&apos;t used by other people.
              </p>
            </div>

            {/* Sign on & Passkey Buttons */}
            <div className="mt-7 flex flex-col items-center">
              <button
                type="submit"
                className={`w-[176px] h-[44px] rounded-full text-[15px] font-semibold transition-colors cursor-pointer ${
                  canSubmit
                    ? 'bg-[#D71E28] hover:bg-[#B21F2D] text-white'
                    : 'bg-[#E2E2E0] hover:bg-[#D7D7D4] text-[#9A9A97]'
                }`}
              >
                Sign on
              </button>

              <span className="my-2.5 text-[14px] text-[#252525]">or</span>

              <button
                type="button"
                onClick={handlePasskeyClick}
                className="w-[176px] h-[42px] rounded-full border border-[#252525] bg-white hover:bg-[#F5F5F3] text-[#252525] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Use a passkey</span>
              </button>

              <p className="text-[12px] text-[#5F6368] leading-[1.45] mt-3.5 max-w-[350px] text-left">
                Don&apos;t have one? Create a passkey after signing on and skip the
                password next time.
              </p>

              <div className="mt-7 flex items-center justify-center gap-1.5 text-[13px]">
                <ArrowRight className="w-3.5 h-3.5 text-[#252525]" aria-hidden="true" />
                <Link
                  to="/forgot-password"
                  className="text-[#5C449B] hover:underline font-medium"
                >
                  Forgot username or password?
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Secondary Disclosure Card */}
      <div className="w-full max-w-[720px] bg-white rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.3)] px-6 sm:px-8 py-6 sm:py-7 mt-7 mb-2">
        <div className="border border-[#B8B8B4] p-5">
          <h2 className="text-[15px] font-bold text-[#252525] mb-3">
            Investment and Account Information:
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-[14px] font-semibold text-[#252525]">
            <li>Online banking access is subject to Wells Fargo Bank account terms</li>
            <li>Investment and insurance products are subject to market risk</li>
            <li>Never share your username, password, or one-time passcodes</li>
          </ul>
        </div>
        <p className="mt-4 text-[13px] text-[#252525]">
          Online banking services provided by Wells Fargo Bank.
        </p>
      </div>
    </div>
  );
}

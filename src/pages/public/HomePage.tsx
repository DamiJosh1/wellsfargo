import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  HelpCircle,
  MapPin,
  ShieldCheck,
  ThumbsUp,
} from 'lucide-react';
import { useBankStore } from '../../services/bankStore';
import { AlertMessage } from '../../components/ui/FeedbackAndData';

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function HomePage() {
  const { sessionUser, rememberedUsername, signInDemo } = useBankStore();
  const navigate = useNavigate();

  const [username, setUsername] = useState(rememberedUsername || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});
  const [ratesOpen, setRatesOpen] = useState(false);
  const [passkeyHint, setPasskeyHint] = useState(false);

  const handleSignOn = (e: React.FormEvent) => {
    e.preventDefault();
    setPasskeyHint(false);
    const nextErrors: { username?: string; password?: string } = {};
    if (!username.trim()) nextErrors.username = 'Enter your username.';
    if (!password) nextErrors.password = 'Enter your password.';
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

    navigate(result.user.role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="bg-white text-[#252525]">
      {/* 1. Warm Stone Hero Section with Floating Sign-On Card */}
      <section className="bg-[#F4F3F1]">
        <div className="max-w-[1140px] mx-auto px-4 md:px-6 py-8 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Floating Sign-On Card */}
            <div className="lg:col-span-4 max-w-[340px] w-full mx-auto lg:mx-0 bg-white rounded-[10px] shadow-[0_6px_22px_rgba(0,0,0,0.12)] overflow-hidden border border-[#E5E4E0]">
              {sessionUser ? (
                <div className="p-6">
                  <h2 className="text-[22px] font-normal text-[#252525]">
                    {getTimeGreeting()}, {sessionUser.firstName}
                  </h2>
                  <p className="text-[13px] text-[#5F6368] mt-1.5">
                    You are currently signed in as{' '}
                    <span className="font-semibold text-[#252525]">{sessionUser.displayName}</span>.
                  </p>
                  <div className="mt-6">
                    <Link
                      to={sessionUser.role === 'admin' ? '/admin' : '/dashboard'}
                      className="inline-flex w-full items-center justify-center bg-[#D71E28] hover:bg-[#B21F2D] text-white font-semibold text-[14px] py-2.5 px-6 rounded-full transition-colors"
                    >
                      {sessionUser.role === 'admin'
                        ? 'Go to Admin Workspace'
                        : 'Go to Account Dashboard'}
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-5 pb-4">
                    <h2 className="text-[21px] font-normal text-[#252525] leading-snug">
                      {getTimeGreeting()}
                    </h2>
                    <p className="text-[12px] text-[#5F6368] mt-0.5 mb-3.5">
                      Sign on to manage your accounts.
                    </p>

                    {formError && (
                      <div className="mb-3">
                        <AlertMessage tone="error">{formError}</AlertMessage>
                      </div>
                    )}

                    {passkeyHint && (
                      <div className="mb-3">
                        <AlertMessage tone="info">
                          No passkey is saved on this browser. Sign on with your username and
                          password below.
                        </AlertMessage>
                      </div>
                    )}

                    <form onSubmit={handleSignOn} noValidate>
                      <div>
                        <label htmlFor="home-username" className="sr-only">
                          Username
                        </label>
                        <input
                          id="home-username"
                          name="username"
                          type="text"
                          autoComplete="username"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Username"
                          className={`w-full border-b py-2 text-[14px] text-[#252525] placeholder-[#5F6368] bg-transparent focus:outline-none ${
                            fieldErrors.username
                              ? 'border-[#B3261E]'
                              : 'border-[#8E8E8A] focus:border-[#252525]'
                          }`}
                        />
                        {fieldErrors.username && (
                          <p className="text-[11px] text-[#B3261E] mt-1" role="alert">
                            {fieldErrors.username}
                          </p>
                        )}
                      </div>

                      <div className="mt-3 relative">
                        <label htmlFor="home-password" className="sr-only">
                          Password
                        </label>
                        <input
                          id="home-password"
                          name="password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Password"
                          className={`w-full border-b py-2 pr-12 text-[14px] text-[#252525] placeholder-[#5F6368] bg-transparent focus:outline-none ${
                            fieldErrors.password
                              ? 'border-[#B3261E]'
                              : 'border-[#8E8E8A] focus:border-[#252525]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-0 bottom-2 text-[12px] font-medium text-[#5C449B] underline cursor-pointer"
                        >
                          {showPassword ? 'Hide' : 'Show'}
                        </button>
                        {fieldErrors.password && (
                          <p className="text-[11px] text-[#B3261E] mt-1" role="alert">
                            {fieldErrors.password}
                          </p>
                        )}
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="home-remember-username"
                          className="inline-flex items-center gap-2.5 cursor-pointer select-none"
                        >
                          <input
                            id="home-remember-username"
                            type="checkbox"
                            checked={remember}
                            onChange={(e) => setRemember(e.target.checked)}
                            className="w-[18px] h-[18px] rounded-[2px] border border-[#7A7A78] accent-[#252525] cursor-pointer"
                          />
                          <span className="text-[13px] text-[#252525]">Save username</span>
                        </label>
                      </div>

                      <div className="mt-4 flex items-center gap-5">
                        <button
                          type="submit"
                          className="bg-[#D71E28] hover:bg-[#B21F2D] text-white text-[14px] font-semibold px-7 py-2 rounded-full transition-colors cursor-pointer"
                        >
                          Sign On
                        </button>
                        <Link
                          to="/register"
                          className="text-[13px] font-medium text-[#252525] hover:underline"
                        >
                          Enroll
                        </Link>
                      </div>
                    </form>
                  </div>

                  <div className="bg-[#EFECE6] border-t border-[#E4E1DA] px-5 py-3.5 text-[12px] space-y-1.5 text-[#252525]">
                    <div>
                      <button
                        type="button"
                        onClick={() => setPasskeyHint((prev) => !prev)}
                        className="hover:underline text-left cursor-pointer"
                      >
                        Sign on with a passkey
                      </button>
                    </div>
                    <div>
                      <Link to="/forgot-password" className="hover:underline">
                        Forgot username or password?
                      </Link>
                    </div>
                    <div>
                      <Link to="/security" className="hover:underline">
                        Security Center
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Hero Offer Copy */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <h1 className="text-[34px] sm:text-[42px] font-normal text-[#252525] leading-[1.12] tracking-tight">
                $325 checking bonus on us
              </h1>
              <p className="text-[15px] text-[#252525] mt-3.5 max-w-[420px] mx-auto lg:mx-0">
                New customers open an eligible Everyday Checking account with qualifying direct
                deposits
              </p>
              <div className="mt-6">
                <Link
                  to="/checking"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] bg-transparent hover:bg-white text-[#252525] text-[14px] font-semibold px-7 py-2 transition-colors"
                >
                  Get started &gt;&gt;
                </Link>
              </div>
            </div>

            {/* Hero Right Accent Graphic */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="inline-flex flex-col items-start">
                <div className="w-full h-[5px] bg-[#9B1868] rounded-full mb-2" />
                <div className="text-[16px] font-medium text-[#9B1868] leading-none">
                  Enjoy
                </div>
                <div className="text-[52px] sm:text-[58px] font-normal text-[#9B1868] leading-none tracking-tight my-1">
                  $325
                </div>
                <div className="w-full h-[5px] bg-[#9B1868] rounded-full mt-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Feature Cards Row */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pt-10 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 */}
          <div className="bg-white rounded-[10px] border border-[#E6E5E2] shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-6 flex flex-col justify-between">
            <div>
              <ThumbsUp className="w-8 h-8 text-[#9B1868] stroke-[1.6] mb-4" aria-hidden="true" />
              <h2 className="text-[19px] font-normal text-[#252525] leading-snug">
                Get started with a $125 banking bonus
              </h2>
              <p className="text-[13px] text-[#3B3B3B] mt-2.5 leading-relaxed">
                Everyday Checking is great for students or anyone starting fresh. New customers
                only.
              </p>
            </div>
            <Link
              to="/checking"
              className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5C449B] hover:underline"
            >
              <span>Learn more</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[10px] border border-[#E6E5E2] shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-6 flex flex-col justify-between">
            <div>
              <CreditCard className="w-8 h-8 text-[#9B1868] stroke-[1.6] mb-4" aria-hidden="true" />
              <h2 className="text-[19px] font-normal text-[#252525] leading-snug">
                Enjoy 0% intro APR for 21 months
              </h2>
              <p className="text-[13px] text-[#3B3B3B] mt-2.5 leading-relaxed">
                from account opening on purchases and qualifying balance transfers. Terms apply.
              </p>
            </div>
            <Link
              to="/credit-cards"
              className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5C449B] hover:underline"
            >
              <span>Learn more</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[10px] border border-[#E6E5E2] shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-6 flex flex-col justify-between">
            <div>
              <CreditCard className="w-8 h-8 text-[#9B1868] stroke-[1.6] mb-4" aria-hidden="true" />
              <h2 className="text-[19px] font-normal text-[#252525] leading-snug">
                Find a credit card
              </h2>
              <p className="text-[13px] text-[#3B3B3B] mt-2.5 leading-relaxed">
                Low intro rate, cash back, rewards and straightforward card lock controls
              </p>
            </div>
            <Link
              to="/credit-cards"
              className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5C449B] hover:underline"
            >
              <span>Learn more</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 4 — Interest Rates Today */}
          <div className="bg-white rounded-[10px] border border-[#E6E5E2] shadow-[0_4px_16px_rgba(0,0,0,0.06)] p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-[19px] font-normal text-[#252525] leading-snug">
                Interest rates today
              </h2>

              <div className="my-5 flex items-center justify-center">
                <svg viewBox="0 0 140 84" className="w-[132px] h-[80px]" aria-hidden="true">
                  <rect x="64" y="20" width="60" height="10" rx="2" fill="#FFD24C" />
                  <rect x="64" y="37" width="48" height="10" rx="2" fill="#F2B830" />
                  <rect x="64" y="54" width="38" height="10" rx="2" fill="#FFE07D" />
                  <circle cx="48" cy="36" r="21" fill="#D95D24" />
                  <text
                    x="48"
                    y="44"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="24"
                    fontWeight="700"
                    fontFamily="Arial, sans-serif"
                  >
                    %
                  </text>
                  <path
                    d="M27 42 A26 26 0 0 0 58 64"
                    fill="none"
                    stroke="#F2B830"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                </svg>
              </div>

              {ratesOpen && (
                <div className="mb-3 rounded-[6px] bg-[#F6F5F3] border border-[#E5E4E0] p-3 text-[12px] space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#5F6368]">Reserve Savings</span>
                    <span className="font-semibold text-[#252525] tabular-nums">4.15% APY</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5F6368]">12-Mo Certificate</span>
                    <span className="font-semibold text-[#252525] tabular-nums">4.40% APY</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5F6368]">Everyday Checking</span>
                    <span className="font-semibold text-[#252525] tabular-nums">0.05% APY</span>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setRatesOpen((prev) => !prev)}
              aria-expanded={ratesOpen}
              className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5C449B] hover:underline cursor-pointer"
            >
              <span>Check rates</span>
              {ratesOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Travel Rewards Feature Banner */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pb-12">
        <div className="relative overflow-hidden rounded-[6px] min-h-[290px] bg-gradient-to-br from-[#89ADE7] via-[#9DC1F0] to-[#3B79B8] flex items-center">
          {/* Crisp Coastal Horizon SVG Illustration */}
          <svg
            viewBox="0 0 1200 340"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full pointer-events-none select-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="coastalSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8DB2E8" />
                <stop offset="68%" stopColor="#BFD8F6" />
                <stop offset="100%" stopColor="#DCEAF9" />
              </linearGradient>
              <linearGradient id="coastalSea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1B5DA8" />
                <stop offset="100%" stopColor="#1785B8" />
              </linearGradient>
            </defs>
            <rect width="1200" height="340" fill="url(#coastalSky)" />
            <path
              d="M0 245 Q180 185 360 220 Q560 175 790 215 Q990 190 1200 225 L1200 270 L0 270 Z"
              fill="#5D77A3"
              opacity="0.55"
            />
            <rect x="0" y="255" width="1200" height="85" fill="url(#coastalSea)" />
            <rect x="920" y="275" width="280" height="65" fill="#2CA1C7" opacity="0.55" />
          </svg>

          <div className="relative z-10 w-full px-6 sm:px-14 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6">
              <h2 className="text-[30px] sm:text-[36px] font-light text-[#1B2230] leading-[1.15]">
                Earn $250 in
                <br />
                Travel Rewards
              </h2>
              <p className="text-[15px] text-[#1B2230] mt-3 max-w-[360px]">
                Earn flexible travel points across flights, hotel stays, and everyday purchases.
                Terms apply.
              </p>
              <div className="mt-6">
                <Link
                  to="/credit-cards"
                  className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F4F3F1] text-[#252525] text-[14px] font-semibold px-7 py-2 shadow-sm transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col items-center md:items-end md:pr-8">
              <div className="text-[13px] font-semibold tracking-wide text-[#1B2230] mb-3">
                <span className="font-serif font-bold">WELLS FARGO BANK</span>{' '}
                <span className="text-[#4B5565] font-normal">|</span> Travel Key
              </div>
              <div className="w-[210px] h-[132px] rounded-[12px] bg-[#1B224B] text-white p-5 shadow-[0_14px_30px_rgba(0,0,0,0.28)] flex flex-col justify-between border border-white/15">
                <div className="flex justify-end">
                  <div className="w-8 h-6 rounded-[4px] bg-gradient-to-br from-[#E2E4E9] to-[#A6ACB8] border border-white/30" />
                </div>
                <div className="flex items-end justify-between">
                  <div className="text-[24px] font-semibold tracking-tight text-white/95">
                    Travel
                  </div>
                  <div className="flex -space-x-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#C8CED8]/80 inline-block" />
                    <span className="w-5 h-5 rounded-full bg-[#9AA4B2]/80 inline-block" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Financial Guidance & Support */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pb-14">
        <div className="w-10 h-[2px] bg-[#E5A823] mx-auto mb-4" />
        <h2 className="text-[28px] sm:text-[32px] font-light text-[#252525] text-center mb-9">
          Financial guidance and support
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-[8px] border border-[#E5E4E0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
            <div className="h-[176px] bg-gradient-to-br from-[#F2EDE4] to-[#E2DBD0] flex items-center justify-center p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#D71E28]/10 border border-[#D71E28]/25 flex items-center justify-center text-[#D71E28] font-serif font-bold text-[22px]">
                  $
                </div>
                <div className="space-y-2">
                  <div className="w-28 h-3 rounded-full bg-[#252525]/15" />
                  <div className="w-20 h-3 rounded-full bg-[#252525]/10" />
                  <div className="w-24 h-3 rounded-full bg-[#FFCD41]/80" />
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#252525]">
                  Borrowing built around you
                </h3>
                <p className="text-[13px] text-[#3B3B3B] mt-2 leading-relaxed">
                  Discover borrowing designed for every step of your journey
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/loans"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] px-5 py-1.5 text-[13px] font-semibold text-[#252525] hover:bg-[#F4F3F1] transition-colors"
                >
                  Explore borrowing
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 — Fraud & Scam Alert */}
          <div className="bg-white rounded-[8px] border border-[#E5E4E0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
            <div className="h-[176px] bg-[#F5F5F3] flex items-center justify-center px-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FFCD41] flex items-center justify-center shadow-sm">
                  <ShieldCheck className="w-9 h-9 text-[#252525]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[22px] font-bold text-[#252525] leading-tight">
                    Fraud &amp;
                    <br />
                    Scam Alert
                  </div>
                  <div className="text-[11px] font-medium text-[#5F6368] mt-1">
                    The latest news and what to watch for
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#252525]">
                  Think it&apos;s your bank? Look again.
                </h3>
                <p className="text-[13px] text-[#3B3B3B] mt-2 leading-relaxed">
                  Learn what to do if a scammer calls
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/security"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] px-5 py-1.5 text-[13px] font-semibold text-[#252525] hover:bg-[#F4F3F1] transition-colors"
                >
                  Get 5 tips
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-[8px] border border-[#E5E4E0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
            <div className="h-[176px] bg-gradient-to-b from-[#166EA8] to-[#5EA7D4] relative overflow-hidden flex items-end">
              <svg
                viewBox="0 0 400 180"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full"
                aria-hidden="true"
              >
                <path d="M0 130 L95 70 L185 115 L285 55 L400 120 L400 180 L0 180 Z" fill="#2A465E" />
                <path d="M0 155 L140 95 L250 140 L345 95 L400 135 L400 180 L0 180 Z" fill="#1C2E40" />
                <circle cx="315" cy="48" r="18" fill="#FFCD41" opacity="0.9" />
              </svg>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#252525]">
                  Your dreams, your plan
                </h3>
                <p className="text-[13px] text-[#3B3B3B] mt-2 leading-relaxed">
                  Start crafting the foundation for the future you see yourself in
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/savings"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] px-5 py-1.5 text-[13px] font-semibold text-[#252525] hover:bg-[#F4F3F1] transition-colors"
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dark Insights Showcase Banner */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pb-14">
        <div className="rounded-[4px] bg-gradient-to-r from-[#3A3532] via-[#514B47] to-[#6B6560] text-white px-6 sm:px-14 pt-10 pb-0 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Phone Spending Insights Mockup */}
            <div className="md:col-span-5 flex justify-center">
              <div className="w-[235px] bg-white text-[#252525] rounded-t-[24px] border-x-[6px] border-t-[6px] border-[#1F1D1C] p-5 pb-6 shadow-xl">
                <div className="text-center text-[12px] font-semibold text-[#5C449B] mb-2">
                  Wells Fargo Insights
                </div>
                <div className="text-[14px] font-medium text-[#252525] leading-snug mb-4">
                  Here are insights into your spending
                </div>
                <div className="flex items-center justify-center mb-4">
                  <svg viewBox="0 0 120 120" className="w-[110px] h-[110px]" aria-hidden="true">
                    <circle cx="60" cy="60" r="44" fill="none" stroke="#E5E4E0" strokeWidth="14" />
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="#5C449B"
                      strokeWidth="14"
                      strokeDasharray="130 276"
                      transform="rotate(-90 60 60)"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="#B81D7A"
                      strokeWidth="14"
                      strokeDasharray="75 276"
                      strokeDashoffset="-130"
                      transform="rotate(-90 60 60)"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="none"
                      stroke="#D71E28"
                      strokeWidth="14"
                      strokeDasharray="45 276"
                      strokeDashoffset="-205"
                      transform="rotate(-90 60 60)"
                    />
                    <text
                      x="60"
                      y="58"
                      textAnchor="middle"
                      fill="#252525"
                      fontSize="12"
                      fontWeight="700"
                    >
                      $1,725.34
                    </text>
                    <text x="60" y="72" textAnchor="middle" fill="#237A45" fontSize="8">
                      Monthly Spend
                    </text>
                  </svg>
                </div>
                <div className="border-t border-[#E5E4E0] pt-2.5 flex justify-between text-[11px] text-[#5F6368]">
                  <span>Shopping</span>
                  <span className="font-semibold text-[#252525] tabular-nums">$350.23</span>
                </div>
              </div>
            </div>

            {/* Banner Text & CTAs */}
            <div className="md:col-span-7 pb-10">
              <h2 className="text-[28px] sm:text-[34px] font-light leading-tight">
                Need help? Track spending clearly
              </h2>
              <p className="text-[15px] text-white/90 mt-3 max-w-[460px] leading-relaxed">
                Wells Fargo Insights gives you a clear summary of your spending by category,
                payee, and across accounts directly inside WELLS FARGO BANK Online Banking.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={sessionUser ? '/dashboard/transactions' : '/login'}
                  className="inline-flex items-center justify-center rounded-full bg-white hover:bg-[#F4F3F1] text-[#252525] text-[13px] font-semibold px-6 py-2.5 transition-colors"
                >
                  {sessionUser ? 'View Transaction Insights' : 'Sign On to View Insights'}
                </Link>
                <Link
                  to="/help"
                  className="inline-flex items-center justify-center rounded-full border border-white/75 hover:bg-white/10 text-white text-[13px] font-semibold px-6 py-2.5 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Serving Our Customers & Communities */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pb-14">
        <div className="w-10 h-[2px] bg-[#E5A823] mx-auto mb-4" />
        <h2 className="text-[28px] sm:text-[32px] font-light text-[#252525] text-center">
          Serving our customers and communities
        </h2>
        <p className="text-[14px] text-[#3B3B3B] text-center max-w-[600px] mx-auto mt-3 mb-9 leading-relaxed">
          It doesn&apos;t happen with one transaction, in one day on the job, or in one quarter.
          It&apos;s earned relationship by relationship.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-[8px] border border-[#E5E4E0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
            <div className="h-[220px] bg-gradient-to-br from-[#F4DFDC] via-[#F2EFEA] to-[#E9D7D4] relative flex items-center justify-center p-6">
              <div className="w-[240px] rounded-[8px] overflow-hidden shadow-md border border-white bg-white">
                <div className="bg-[#D71E28] text-white text-center py-2.5 font-serif font-bold tracking-wider text-[16px]">
                  WELLS FARGO BANK
                </div>
                <div className="p-4 text-center text-[13px] text-[#5F6368]">
                  Neighborhood Outreach &amp; Financial Education
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#252525]">Who we are</h3>
                <p className="text-[13px] text-[#3B3B3B] mt-2 leading-relaxed">
                  Wells Fargo Bank helps strengthen communities through inclusion, access, and
                  straightforward financial tools.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] px-5 py-1.5 text-[13px] font-semibold text-[#252525] hover:bg-[#F4F3F1] transition-colors"
                >
                  About Wells Fargo Bank
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-[8px] border border-[#E5E4E0] shadow-[0_4px_14px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col">
            <div className="h-[220px] bg-gradient-to-br from-[#E2EFE2] via-[#F0F5EA] to-[#D4E6CF] relative flex items-center justify-center p-6">
              <div className="w-[240px] rounded-[8px] overflow-hidden shadow-md border border-white bg-white">
                <div className="bg-[#237A45] text-white text-center py-2.5 font-semibold tracking-wide text-[14px]">
                  COMMUNITY PARTNERSHIPS
                </div>
                <div className="p-4 text-center text-[13px] text-[#5F6368]">
                  Supporting Small Businesses &amp; Local Growth
                </div>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-[17px] font-semibold text-[#252525]">
                  Why we&apos;re committed to communities
                </h3>
                <p className="text-[13px] text-[#3B3B3B] mt-2 leading-relaxed">
                  We don&apos;t just serve our communities—we are our communities. We&apos;re
                  committed to helping customers and neighborhoods thrive.
                </p>
              </div>
              <div className="mt-5">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-full border border-[#252525] px-5 py-1.5 text-[13px] font-semibold text-[#252525] hover:bg-[#F4F3F1] transition-colors"
                >
                  Wells Fargo Stories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. How can we help? Pre-Footer Strip */}
      <section className="bg-[#F4F3F1] border-t border-[#E5E4E0]">
        <div className="max-w-[1060px] mx-auto px-4 md:px-6 pt-8 pb-6">
          <h2 className="text-[20px] font-semibold text-[#252525] mb-6">
            How can we help?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3.5 text-[14px] text-[#252525] hover:text-[#5C449B] group"
            >
              <span className="w-10 h-10 rounded-full bg-[#73726E] text-white inline-flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="group-hover:underline">Find a location</span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3.5 text-[14px] text-[#5C449B] hover:underline group"
            >
              <span className="w-10 h-10 rounded-full bg-[#73726E] text-white inline-flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" aria-hidden="true" />
              </span>
              <span>Make an appointment</span>
            </Link>

            <Link
              to="/help"
              className="inline-flex items-center gap-3.5 text-[14px] text-[#252525] hover:text-[#5C449B] group"
            >
              <span className="w-10 h-10 rounded-full bg-[#73726E] text-white inline-flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="group-hover:underline">Quick help</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

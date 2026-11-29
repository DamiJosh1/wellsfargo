import React, { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { AdminNav, AppFooter, AppHeader, AuthFooter, BankingNav, PublicFooter, PublicNav } from './Chrome';
import { SecondaryButton } from '../ui/FormControls';
import { Link } from 'react-router-dom';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252525]">
      <AppHeader
        variant="public"
        mobileMenuOpen={mobileOpen}
        onToggleMobileMenu={() => setMobileOpen((o) => !o)}
      />
      <PublicNav
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <main
        className={
          isHome
            ? 'flex-1 w-full bg-white'
            : 'flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6'
        }
      >
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}

function TwilightLandscapeBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#121824]"
    >
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full object-cover"
      >
        <defs>
          <linearGradient id="twilightSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E1422" />
            <stop offset="45%" stopColor="#1B253A" />
            <stop offset="72%" stopColor="#3B2D38" />
            <stop offset="100%" stopColor="#1D2230" />
          </linearGradient>
          <linearGradient id="lakeReflection" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#182032" />
            <stop offset="55%" stopColor="#263148" />
            <stop offset="100%" stopColor="#141822" />
          </linearGradient>
          <radialGradient id="autumnGlowLeft" cx="15%" cy="38%" r="35%">
            <stop offset="0%" stopColor="#B84B1D" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1B1312" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="autumnGlowRight" cx="85%" cy="42%" r="32%">
            <stop offset="0%" stopColor="#A6441C" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#14161D" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#twilightSky)" />
        <rect width="1600" height="900" fill="url(#autumnGlowLeft)" />
        <rect width="1600" height="900" fill="url(#autumnGlowRight)" />

        {/* Subtle twilight stars */}
        <g fill="#E8EEF8" opacity="0.55">
          <circle cx="140" cy="70" r="1.1" />
          <circle cx="290" cy="48" r="1.4" />
          <circle cx="460" cy="95" r="0.9" />
          <circle cx="620" cy="40" r="1.2" />
          <circle cx="790" cy="68" r="1" />
          <circle cx="960" cy="36" r="1.5" />
          <circle cx="1120" cy="82" r="1" />
          <circle cx="1280" cy="54" r="1.3" />
          <circle cx="1450" cy="90" r="1.1" />
          <circle cx="1510" cy="42" r="0.9" />
          <circle cx="1220" cy="128" r="1" />
          <circle cx="1390" cy="145" r="1.2" />
          <circle cx="210" cy="125" r="0.9" />
          <circle cx="380" cy="140" r="1.1" />
        </g>

        {/* Distant mountain range */}
        <path
          d="M0 430 L180 320 L380 390 L610 285 L840 365 L1080 265 L1340 245 L1600 310 L1600 540 L0 540 Z"
          fill="#182133"
          opacity="0.92"
        />
        <path
          d="M0 470 L240 395 L510 430 L780 355 L1030 410 L1300 330 L1600 385 L1600 560 L0 560 Z"
          fill="#121826"
          opacity="0.96"
        />

        {/* Lake surface & mist */}
        <rect x="0" y="540" width="1600" height="360" fill="url(#lakeReflection)" />
        <ellipse cx="1290" cy="665" rx="340" ry="60" fill="#4C5F7D" opacity="0.22" />
        <ellipse cx="420" cy="705" rx="360" ry="50" fill="#34425B" opacity="0.18" />

        {/* Left autumn shoreline foliage */}
        <path
          d="M0 190 Q120 260 190 360 Q280 420 340 530 Q260 630 160 720 L0 780 Z"
          fill="#1C1414"
        />
        <circle cx="85" cy="315" r="95" fill="#7D2E14" opacity="0.62" />
        <circle cx="170" cy="395" r="85" fill="#9E4518" opacity="0.52" />
        <circle cx="255" cy="465" r="65" fill="#632612" opacity="0.68" />
        <circle cx="48" cy="470" r="105" fill="#3A1D13" opacity="0.82" />
        <path
          d="M0 570 Q170 590 330 680 Q430 740 560 900 L0 900 Z"
          fill="#120F10"
        />

        {/* Right autumn shoreline foliage */}
        <path
          d="M1600 220 Q1470 300 1390 390 Q1290 450 1230 560 L1600 620 Z"
          fill="#151316"
        />
        <circle cx="1495" cy="355" r="92" fill="#813215" opacity="0.58" />
        <circle cx="1395" cy="425" r="78" fill="#A04B1B" opacity="0.46" />
        <circle cx="1295" cy="485" r="68" fill="#462617" opacity="0.72" />
        <path
          d="M1600 600 Q1410 640 1270 760 Q1190 830 1120 900 L1600 900 Z"
          fill="#0F1116"
        />

        {/* Subtle dark vignette for foreground card readability */}
        <rect width="1600" height="900" fill="#0B0E16" opacity="0.22" />
      </svg>
    </div>
  );
}

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#121824] text-[#252525]">
      <AppHeader variant="auth" />
      <div className="relative flex-1 flex flex-col">
        <TwilightLandscapeBackdrop />
        <main className="relative z-10 flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-8 sm:py-11 flex flex-col items-center justify-start">
          <Outlet />
        </main>
      </div>
      <AuthFooter />
    </div>
  );
}

export function BankingLayout() {
  const { sessionUser } = useBankStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!sessionUser) {
    const returnTo = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?returnTo=${returnTo}`} replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
      <AppHeader
        variant="banking"
        mobileMenuOpen={mobileOpen}
        onToggleMobileMenu={() => setMobileOpen((o) => !o)}
      />
      <BankingNav
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6">
        <Outlet />
      </main>
      <AppFooter />
    </div>
  );
}

export function AdminLayout() {
  const { sessionUser } = useBankStore();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!sessionUser) {
    const returnTo = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?returnTo=${returnTo}`} replace />;
  }

  if (sessionUser.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
        <AppHeader variant="banking" />
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-10">
          <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 max-w-[560px]">
            <h1 className="text-[22px] font-semibold text-[#B3261E]">
              Unauthorized — Admin Access Required
            </h1>
            <p className="text-[14px] text-[#252525] mt-2">
              Your current session is signed in with a customer role, which cannot access the
              DAMIJOSH BANK Admin workspace.
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <Link to="/dashboard">
                <SecondaryButton>Return to Customer Dashboard</SecondaryButton>
              </Link>
              <Link to="/">
                <SecondaryButton>Return to Home</SecondaryButton>
              </Link>
            </div>
          </div>
        </main>
        <AppFooter compact />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
      <AppHeader
        variant="admin"
        mobileMenuOpen={mobileOpen}
        onToggleMobileMenu={() => setMobileOpen((o) => !o)}
      />
      <AdminNav
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <AdminNavDesktopSidebar />
          <div className="flex-1 min-w-0 w-full">
            <Outlet />
          </div>
        </div>
      </main>
      <AppFooter compact />
    </div>
  );
}

function AdminNavDesktopSidebar() {
  return (
    <AdminNav mobileOpen={false} onCloseMobile={() => {}} />
  );
}

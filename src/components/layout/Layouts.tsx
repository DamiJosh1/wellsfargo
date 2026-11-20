import React, { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { AdminNav, AppFooter, AppHeader, BankingNav, PublicNav } from './Chrome';
import { SecondaryButton } from '../ui/FormControls';
import { Link } from 'react-router-dom';

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
      <AppHeader
        variant="public"
        mobileMenuOpen={mobileOpen}
        onToggleMobileMenu={() => setMobileOpen((o) => !o)}
      />
      <PublicNav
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

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
      <AppHeader variant="auth" />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-8 flex flex-col items-center justify-start">
        <Outlet />
      </main>
      <AppFooter compact />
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

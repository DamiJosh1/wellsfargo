import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Lock, Menu, Search, X } from 'lucide-react';
import { useBankStore } from '../../services/bankStore';

export type HeaderVariant = 'public' | 'auth' | 'banking' | 'admin';

export function DamijoshWordmark({
  label = 'DAMIJOSH BANK',
  to = '/',
}: {
  label?: string;
  to?: string;
}) {
  return (
    <Link
      to={to}
      className="inline-flex items-center text-white font-serif font-bold tracking-[0.04em] text-[20px] sm:text-[22px] leading-none whitespace-nowrap shrink-0 hover:opacity-95"
    >
      {label}
    </Link>
  );
}

export function AppHeader({
  variant,
  mobileMenuOpen,
  onToggleMobileMenu,
}: {
  variant: HeaderVariant;
  mobileMenuOpen?: boolean;
  onToggleMobileMenu?: () => void;
}) {
  const { sessionUser, signOutDemo } = useBankStore();
  const navigate = useNavigate();
  const [headerSearch, setHeaderSearch] = useState('');

  const handleSignOut = () => {
    signOutDemo();
    navigate('/login');
  };

  const handleHeaderSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = headerSearch.trim();
    navigate(q ? `/help?q=${encodeURIComponent(q)}` : '/help');
  };

  const wordmarkTarget =
    variant === 'admin'
      ? '/admin'
      : variant === 'banking'
      ? '/dashboard'
      : '/';

  const wordmarkLabel =
    variant === 'admin' ? 'DAMIJOSH BANK — ADMIN' : 'DAMIJOSH BANK';

  return (
    <header className="bg-[#D71E28] text-white border-b-[4px] border-[#FFCD41] relative z-20">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[58px] md:h-[68px] flex items-center justify-between gap-4">
        <DamijoshWordmark label={wordmarkLabel} to={wordmarkTarget} />

        {/* Desktop utility links */}
        <div className="hidden md:flex items-center gap-6 text-[13px] whitespace-nowrap">
          {variant === 'public' && (
            <div className="flex items-center gap-5">
              <Link to="/contact" className="text-white hover:underline">
                ATMs/Locations
              </Link>
              <Link to="/help" className="text-white hover:underline">
                Help
              </Link>
              <Link
                to="/help"
                aria-label="Search help center"
                className="text-white hover:opacity-85 inline-flex items-center"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
              </Link>
              {sessionUser ? (
                <Link
                  to={sessionUser.role === 'admin' ? '/admin' : '/dashboard'}
                  className="bg-white text-[#252525] font-semibold px-5 py-1.5 rounded-full hover:bg-[#F4F3F1] transition-colors"
                >
                  {sessionUser.role === 'admin' ? 'Admin Workspace' : 'Go to Accounts'}
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="bg-white text-[#252525] font-semibold px-5 py-1.5 rounded-full hover:bg-[#F4F3F1] transition-colors"
                >
                  Sign On
                </Link>
              )}
            </div>
          )}

          {variant === 'auth' && (
            <div className="flex items-center gap-5">
              <Link to="/register" className="inline-flex items-center gap-1.5 text-white hover:underline">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Enroll</span>
              </Link>
              <Link to="/help" className="text-white hover:underline">
                Customer Service
              </Link>
              <Link to="/contact" className="text-white hover:underline">
                ATMs/Locations
              </Link>
              <Link to="/" className="text-white hover:underline">
                Home
              </Link>
              <form onSubmit={handleHeaderSearch} className="relative flex items-center">
                <input
                  type="search"
                  aria-label="Search help topics"
                  value={headerSearch}
                  onChange={(e) => setHeaderSearch(e.target.value)}
                  placeholder="Search"
                  className="w-[140px] h-[34px] rounded-[6px] bg-white text-[#252525] placeholder-[#5F6368] text-[13px] pl-3 pr-8 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-2 text-[#252525] hover:text-[#D71E28] cursor-pointer"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          )}

          {variant === 'banking' && (
            <>
              <Link to="/dashboard/help" className="text-white hover:underline">
                Help
              </Link>
              <span className="text-white/95">
                Welcome, {sessionUser?.firstName || 'Customer'}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-white font-semibold hover:underline cursor-pointer"
              >
                Sign out
              </button>
            </>
          )}

          {variant === 'admin' && (
            <>
              <span className="text-white/95">
                {sessionUser?.displayName || 'Account Admin'}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-white font-semibold hover:underline cursor-pointer"
              >
                Sign out
              </button>
            </>
          )}
        </div>

        {/* Mobile actions */}
        <div className="flex md:hidden items-center gap-3">
          {variant === 'public' && (
            <Link
              to={sessionUser ? (sessionUser.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
              className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap"
            >
              {sessionUser ? 'Account' : 'Sign on'}
            </Link>
          )}
          {variant === 'auth' && (
            <div className="flex items-center gap-3 text-[13px]">
              <Link to="/register" className="inline-flex items-center gap-1 text-white font-semibold hover:underline whitespace-nowrap">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Enroll</span>
              </Link>
              <Link to="/help" className="text-white hover:underline whitespace-nowrap">
                Help
              </Link>
            </div>
          )}
          {(variant === 'banking' || variant === 'admin') && (
            <button
              type="button"
              onClick={handleSignOut}
              className="text-[14px] font-semibold text-white hover:underline whitespace-nowrap cursor-pointer"
            >
              Sign out
            </button>
          )}
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center gap-1 px-2 py-1.5 rounded-[3px] border border-white/40 text-white text-[13px] font-semibold cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

const PUBLIC_SEGMENT_TABS = [
  { label: 'Personal', to: '/', matchPaths: ['/', '/personal', '/checking', '/savings', '/credit-cards', '/loans'] },
  { label: 'Checking & Savings', to: '/checking', matchPaths: [] },
  { label: 'Credit Cards', to: '/credit-cards', matchPaths: [] },
  { label: 'Loans & Lending', to: '/loans', matchPaths: [] },
  { label: 'Security', to: '/security', matchPaths: ['/security'] },
  { label: 'About DAMIJOSH BANK', to: '/about', matchPaths: ['/about', '/contact'] },
];

const PUBLIC_NAV_ITEMS = [
  { label: 'Checking', to: '/checking' },
  { label: 'Savings & CDs', to: '/savings' },
  { label: 'Credit Cards', to: '/credit-cards' },
  { label: 'Personal Loans', to: '/loans' },
  { label: 'Financial Guidance', to: '/help' },
  { label: 'Security Center', to: '/security' },
];

export function PublicNav({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const location = useLocation();

  useEffect(() => {
    onCloseMobile();
  }, [location.pathname]);

  return (
    <nav aria-label="Public primary navigation">
      {/* Desktop Tier 1 — Segment Bar */}
      <div className="hidden md:block bg-white border-b border-[#E5E4E0]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center gap-8 h-[46px]">
          {PUBLIC_SEGMENT_TABS.map((tab) => {
            const active =
              tab.matchPaths.includes(location.pathname) ||
              (tab.matchPaths.length === 0 && location.pathname === tab.to);
            return (
              <Link
                key={tab.label}
                to={tab.to}
                className={`inline-flex items-center h-full text-[14px] border-b-[3px] transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#D71E28] text-[#252525] font-bold'
                    : 'border-transparent text-[#3B3B3B] hover:text-[#D71E28]'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Desktop Tier 2 — Category Strip */}
      <div className="hidden md:block bg-[#F6F5F3] border-b border-[#E5E4E0]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex items-center gap-7 h-[40px]">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `inline-flex items-center h-full text-[13px] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#D71E28] font-semibold'
                    : 'text-[#3B3B3B] hover:text-[#D71E28]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#D9D9D6] px-4 py-3">
          <div className="flex flex-col divide-y divide-[#D9D9D6]">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `py-2.5 text-[15px] ${
                    isActive ? 'text-[#D71E28] font-semibold' : 'text-[#252525]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/about"
              onClick={onCloseMobile}
              className="py-2.5 text-[15px] text-[#252525]"
            >
              About DAMIJOSH BANK
            </Link>
            <Link
              to="/contact"
              onClick={onCloseMobile}
              className="py-2.5 text-[15px] text-[#252525]"
            >
              ATMs / Locations
            </Link>
            <Link
              to="/login"
              onClick={onCloseMobile}
              className="py-2.5 text-[15px] font-semibold text-[#D71E28]"
            >
              Sign On
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

const BANKING_NAV_ITEMS = [
  {
    label: 'Accounts',
    to: '/dashboard/accounts',
    matchPaths: ['/dashboard', '/dashboard/accounts', '/dashboard/transactions', '/dashboard/disputes'],
  },
  {
    label: 'Transfer & Pay',
    to: '/dashboard/transfers',
    matchPaths: ['/dashboard/transfers', '/dashboard/bill-pay'],
  },
  {
    label: 'Cards',
    to: '/dashboard/cards',
    matchPaths: ['/dashboard/cards'],
  },
  {
    label: 'Statements',
    to: '/dashboard/statements',
    matchPaths: ['/dashboard/statements', '/dashboard/documents'],
  },
  {
    label: 'Profile & Settings',
    to: '/dashboard/profile',
    matchPaths: ['/dashboard/profile', '/dashboard/settings', '/dashboard/messages'],
  },
];

export function BankingNav({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const location = useLocation();

  useEffect(() => {
    onCloseMobile();
  }, [location.pathname]);

  const isNavItemActive = (item: (typeof BANKING_NAV_ITEMS)[number]) => {
    if (item.to === '/dashboard/accounts' && location.pathname === '/dashboard') {
      return true;
    }
    return item.matchPaths.some(
      (p) =>
        p !== '/dashboard' &&
        (location.pathname === p || location.pathname.startsWith(`${p}/`))
    );
  };

  return (
    <nav aria-label="Online banking navigation" className="bg-white border-b border-[#D9D9D6]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="hidden md:flex items-center justify-between h-[44px]">
          <div className="flex items-center gap-6 h-full">
            {BANKING_NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex items-center h-full text-[14px] border-b-2 whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#B21F2D] text-[#B21F2D] font-semibold'
                      : 'border-transparent text-[#252525] hover:text-[#B21F2D]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-5 text-[13px]">
            <Link
              to="/dashboard"
              className="text-[#5F6368] hover:text-[#B21F2D] whitespace-nowrap"
            >
              Overview
            </Link>
            <Link
              to="/dashboard/messages"
              className="text-[#5F6368] hover:text-[#B21F2D] whitespace-nowrap"
            >
              Messages
            </Link>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-[#D9D9D6]">
            <div className="flex flex-col divide-y divide-[#D9D9D6]">
              <Link
                to="/dashboard"
                onClick={onCloseMobile}
                className="py-2.5 text-[15px] text-[#252525]"
              >
                Dashboard Overview
              </Link>
              {BANKING_NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onCloseMobile}
                  className={`py-2.5 text-[15px] ${
                    isNavItemActive(item)
                      ? 'text-[#B21F2D] font-semibold'
                      : 'text-[#252525]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/dashboard/messages"
                onClick={onCloseMobile}
                className="py-2.5 text-[15px] text-[#252525]"
              >
                Messages
              </Link>
              <Link
                to="/dashboard/help"
                onClick={onCloseMobile}
                className="py-2.5 text-[15px] text-[#252525]"
              >
                Help & Support
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

const ADMIN_NAV_ITEMS = [
  { label: 'Overview', to: '/admin', end: true },
  { label: 'Customers', to: '/admin/customers', end: false },
  { label: 'Accounts', to: '/admin/accounts', end: false },
  { label: 'Transactions', to: '/admin/transactions', end: false },
  { label: 'Transfers', to: '/admin/transfers', end: false },
  { label: 'Applications', to: '/admin/applications', end: false },
  { label: 'Disputes', to: '/admin/disputes', end: false },
  { label: 'Audit Log', to: '/admin/audit-logs', end: false },
  { label: 'Settings', to: '/admin/settings', end: false },
];

export function AdminNav({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const location = useLocation();

  useEffect(() => {
    onCloseMobile();
  }, [location.pathname]);

  return (
    <>
      {/* Desktop Left Navigation */}
      <aside
        aria-label="Admin navigation"
        className="hidden md:block w-[220px] shrink-0"
      >
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] py-2">
          <div className="px-4 py-2 text-[12px] font-semibold text-[#5F6368] border-b border-[#D9D9D6]">
            Admin Workspace
          </div>
          <nav className="flex flex-col py-1">
            {ADMIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-2 text-[14px] transition-colors ${
                    isActive
                      ? 'bg-[#F0F0ED] text-[#B21F2D] font-semibold'
                      : 'text-[#252525] hover:bg-[#F5F5F3] hover:text-[#B21F2D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile Admin Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Mobile admin navigation"
          className="md:hidden bg-white border-b border-[#D9D9D6] px-4 py-3"
        >
          <div className="flex flex-col divide-y divide-[#D9D9D6]">
            {ADMIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `py-2.5 text-[15px] ${
                    isActive ? 'text-[#B21F2D] font-semibold' : 'text-[#252525]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}

export function AppFooter({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="bg-white border-t border-[#D9D9D6] mt-10">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-6">
        {!compact && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 pb-5 mb-4 border-b border-[#D9D9D6] text-[13px]">
            <div>
              <div className="font-semibold text-[#252525] mb-1.5">About DAMIJOSH BANK</div>
              <Link to="/about" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                About Us
              </Link>
              <Link to="/personal" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Personal Banking
              </Link>
            </div>
            <div>
              <div className="font-semibold text-[#252525] mb-1.5">Security</div>
              <Link to="/security" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Security Practices
              </Link>
              <Link to="/verify-identity" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Identity Verification
              </Link>
            </div>
            <div>
              <div className="font-semibold text-[#252525] mb-1.5">Privacy</div>
              <Link to="/privacy" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Privacy Notice
              </Link>
            </div>
            <div>
              <div className="font-semibold text-[#252525] mb-1.5">Terms</div>
              <Link to="/terms" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Terms of Use
              </Link>
            </div>
            <div>
              <div className="font-semibold text-[#252525] mb-1.5">Help & Contact</div>
              <Link to="/help" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Help Center
              </Link>
              <Link to="/contact" className="text-[#5F6368] hover:text-[#B21F2D] hover:underline block py-0.5">
                Contact Us
              </Link>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12px] text-[#5F6368]">
          <div>© 2026 DAMIJOSH BANK. All rights reserved.</div>
          <div>DAMIJOSH BANK Online Banking</div>
        </div>
      </div>
    </footer>
  );
}

export function AuthFooter() {
  const row1 = [
    { label: 'About DAMIJOSH BANK', to: '/about' },
    { label: 'Online Access Agreement', to: '/terms' },
    { label: 'Privacy, Cookies, Security & Legal', to: '/privacy' },
    { label: 'Security Practices', to: '/security' },
    { label: 'Customer Service', to: '/help' },
  ];

  const row2 = [
    { label: 'Identity Verification', to: '/verify-identity' },
    { label: 'Security Center', to: '/security' },
    { label: 'Locations & Hours', to: '/contact' },
    { label: 'Contact Us', to: '/contact' },
  ];

  return (
    <footer className="bg-[#F4F3F1] border-t border-[#D9D9D6] text-[#3B3B3B] relative z-10">
      <div className="max-w-[980px] mx-auto px-4 md:px-6 py-7 text-[12px]">
        <div className="flex flex-wrap items-center gap-y-2">
          {row1.map((item, idx) => (
            <React.Fragment key={item.label}>
              <Link to={item.to} className="hover:underline text-[#3B3B3B]">
                {item.label}
              </Link>
              {idx < row1.length - 1 && (
                <span className="mx-3 text-[#B5B5B0]" aria-hidden="true">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-y-2 mt-3">
          {row2.map((item, idx) => (
            <React.Fragment key={item.label}>
              <Link to={item.to} className="hover:underline text-[#3B3B3B]">
                {item.label}
              </Link>
              {idx < row2.length - 1 && (
                <span className="mx-3 text-[#B5B5B0]" aria-hidden="true">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-4 text-[11px] text-[#5F6368]">
          © 2026 DAMIJOSH BANK. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function PublicFooter() {
  const row1 = [
    { label: 'Privacy, Cookies, Security & Legal', to: '/privacy' },
    { label: 'Security Practices', to: '/security' },
    { label: 'General Terms of Use', to: '/terms' },
    { label: 'Online Access Agreement', to: '/terms' },
    { label: 'Help Center', to: '/help' },
    { label: 'About DAMIJOSH BANK', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
  ];

  const row2 = [
    { label: 'Identity Verification', to: '/verify-identity' },
    { label: 'Personal Banking', to: '/personal' },
    { label: 'Checking & Savings', to: '/checking' },
  ];

  return (
    <footer className="bg-[#F4F3F1] border-t border-[#E0DFDB] text-[#3B3B3B]">
      <div className="max-w-[1060px] mx-auto px-4 md:px-6 py-8 text-[12px]">
        <div className="flex flex-wrap items-center gap-y-2">
          {row1.map((item, idx) => (
            <React.Fragment key={item.label}>
              <Link to={item.to} className="hover:underline text-[#3B3B3B]">
                {item.label}
              </Link>
              {idx < row1.length - 1 && (
                <span className="mx-3 text-[#C2C1BC]" aria-hidden="true">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-y-2 mt-3">
          {row2.map((item, idx) => (
            <React.Fragment key={item.label}>
              <Link to={item.to} className="hover:underline text-[#3B3B3B]">
                {item.label}
              </Link>
              {idx < row2.length - 1 && (
                <span className="mx-3 text-[#C2C1BC]" aria-hidden="true">|</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-6 border border-[#8E8E8A] bg-[#F4F3F1] p-5 max-w-[660px]">
          <div className="text-[14px] font-bold text-[#252525] mb-2.5">
            Important Account &amp; Product Information:
          </div>
          <ul className="list-disc pl-5 space-y-1.5 text-[13px] font-semibold text-[#252525]">
            <li>Online banking access is subject to DAMIJOSH BANK account agreements</li>
            <li>Investment and insurance products are subject to market risk</li>
            <li>Protect your sign-on credentials and review account notifications regularly</li>
          </ul>
        </div>

        <div className="mt-5 space-y-2 text-[11px] text-[#5F6368] leading-relaxed max-w-[880px]">
          <p>
            Online banking services, deposit account summaries, card controls, and statement
            documents are provided by DAMIJOSH BANK.
          </p>
          <p className="pt-2 text-[#3B3B3B]">
            © 2026 DAMIJOSH BANK. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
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
      className="inline-flex items-center text-white font-semibold tracking-wide text-[17px] sm:text-[18px] leading-none whitespace-nowrap shrink-0 hover:opacity-95"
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

  const handleSignOut = () => {
    signOutDemo();
    navigate('/login');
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
    <header className="bg-[#B21F2D] text-white border-b border-[#8F1824]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-[56px] md:h-[68px] flex items-center justify-between gap-4">
        <DamijoshWordmark label={wordmarkLabel} to={wordmarkTarget} />

        {/* Desktop utility links */}
        <div className="hidden md:flex items-center gap-6 text-[14px] whitespace-nowrap">
          {variant === 'public' && (
            <>
              <Link to="/help" className="text-white hover:underline">
                Help
              </Link>
              <Link to="/contact" className="text-white hover:underline">
                Contact
              </Link>
              {sessionUser ? (
                <Link
                  to={sessionUser.role === 'admin' ? '/admin' : '/dashboard'}
                  className="text-white font-semibold hover:underline"
                >
                  {sessionUser.role === 'admin' ? 'Admin Workspace' : 'Go to Accounts'}
                </Link>
              ) : (
                <Link to="/login" className="text-white font-semibold hover:underline">
                  Sign on
                </Link>
              )}
            </>
          )}

          {variant === 'auth' && (
            <>
              <Link to="/help" className="text-white hover:underline">
                Help
              </Link>
              <Link to="/" className="text-white hover:underline">
                Return Home
              </Link>
            </>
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

const PUBLIC_NAV_ITEMS = [
  {
    label: 'Personal',
    to: '/personal',
    subItems: [
      { label: 'Personal Banking Overview', to: '/personal' },
      { label: 'Checking Accounts', to: '/checking' },
      { label: 'Savings Accounts', to: '/savings' },
      { label: 'Credit Cards', to: '/credit-cards' },
      { label: 'Loans', to: '/loans' },
    ],
  },
  { label: 'Checking', to: '/checking' },
  { label: 'Savings', to: '/savings' },
  { label: 'Credit Cards', to: '/credit-cards' },
  { label: 'Loans', to: '/loans' },
  { label: 'Help', to: '/help' },
];

export function PublicNav({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    onCloseMobile();
  }, [location.pathname]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <nav aria-label="Public primary navigation" className="bg-white border-b border-[#D9D9D6]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Desktop strip */}
        <div className="hidden md:flex items-center gap-6 h-[44px]">
          {PUBLIC_NAV_ITEMS.map((item) => {
            if (item.subItems) {
              const isActive = location.pathname === item.to;
              return (
                <div key={item.to} ref={dropdownRef} className="relative h-full flex items-center">
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className={`inline-flex items-center gap-1 h-full text-[14px] border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'border-[#B21F2D] text-[#B21F2D] font-semibold'
                        : 'border-transparent text-[#252525] hover:text-[#B21F2D]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-[44px] z-30 w-[230px] bg-white border border-[#D9D9D6] rounded-[3px] py-1"
                    >
                      {item.subItems.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                          className="block px-4 py-2 text-[14px] text-[#252525] hover:bg-[#F0F0ED] hover:text-[#B21F2D]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex items-center h-full text-[14px] border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[#B21F2D] text-[#B21F2D] font-semibold'
                      : 'border-transparent text-[#252525] hover:text-[#B21F2D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden py-3 border-t border-[#D9D9D6]">
            <div className="flex flex-col divide-y divide-[#D9D9D6]">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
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
              <Link
                to="/contact"
                onClick={onCloseMobile}
                className="py-2.5 text-[15px] text-[#252525]"
              >
                Contact
              </Link>
              <Link
                to="/login"
                onClick={onCloseMobile}
                className="py-2.5 text-[15px] font-semibold text-[#B21F2D]"
              >
                Sign on
              </Link>
            </div>
          </div>
        )}
      </div>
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

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  Checkbox,
  FormField,
  PasswordInput,
  PrimaryButton,
  SecondaryButton,
  TextInput,
  TextLink,
} from '../../components/ui/FormControls';
import { AlertMessage } from '../../components/ui/FeedbackAndData';

export default function HomePage() {
  const { sessionUser, rememberedUsername, signInDemo } = useBankStore();
  const navigate = useNavigate();

  const [username, setUsername] = useState(rememberedUsername || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});

  const handleSignOn = (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="space-y-6">
      {/* Compact Two-Column Introduction + Sign-in Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-[#D9D9D6] rounded-[4px] p-6">
          <h1 className="text-[24px] sm:text-[26px] font-semibold text-[#252525] leading-snug">
            Practical everyday banking for checking, savings, and account management
          </h1>
          <p className="text-[14px] text-[#5F6368] mt-3 max-w-[58ch]">
            Manage your accounts, review transaction ledgers, check card settings, and download
            monthly statements in one clear online banking experience.
          </p>

          <div className="mt-5 pt-5 border-t border-[#D9D9D6] grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
            <div>
              <div className="font-semibold text-[#252525]">Clear account overview</div>
              <p className="text-[13px] text-[#5F6368] mt-1">
                Review checking and savings balances, masked account identifiers, and recent ledger
                entries in one compact view.
              </p>
            </div>
            <div>
              <div className="font-semibold text-[#252525]">Everyday account tools</div>
              <p className="text-[13px] text-[#5F6368] mt-1">
                Manage bill payees, review card controls, and update notification preferences from
                any screen size.
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#D9D9D6] flex flex-wrap items-center gap-4">
            <Link to="/personal">
              <SecondaryButton>Explore Personal Banking</SecondaryButton>
            </Link>
            <TextLink to="/register">Enroll in online access</TextLink>
          </div>
        </div>

        {/* Sign-in Panel */}
        <div className="lg:col-span-5 bg-white border border-[#D9D9D6] rounded-[4px] p-6">
          {sessionUser ? (
            <div>
              <h2 className="text-[18px] font-semibold text-[#252525]">
                Active Session
              </h2>
              <p className="text-[14px] text-[#5F6368] mt-2">
                You are currently signed in as{' '}
                <span className="font-semibold text-[#252525]">{sessionUser.displayName}</span>.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={sessionUser.role === 'admin' ? '/admin' : '/dashboard'}
                  className="w-full"
                >
                  <PrimaryButton fullWidth>
                    {sessionUser.role === 'admin'
                      ? 'Go to Admin Workspace'
                      : 'Go to Account Dashboard'}
                  </PrimaryButton>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-[18px] font-semibold text-[#252525] mb-1">
                Sign on to manage accounts
              </h2>
              <p className="text-[12px] text-[#5F6368] mb-4">
                Enter your DAMIJOSH BANK online username and password.
              </p>

              {formError && (
                <div className="mb-4">
                  <AlertMessage tone="error">{formError}</AlertMessage>
                </div>
              )}

              <form onSubmit={handleSignOn} noValidate>
                <FormField
                  id="home-username"
                  label="Username"
                  error={fieldErrors.username}
                  required
                >
                  <TextInput
                    id="home-username"
                    name="username"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    hasError={Boolean(fieldErrors.username)}
                    placeholder="Enter username"
                  />
                </FormField>

                <FormField
                  id="home-password"
                  label="Password"
                  error={fieldErrors.password}
                  required
                >
                  <PasswordInput
                    id="home-password"
                    name="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    hasError={Boolean(fieldErrors.password)}
                    placeholder="Enter password"
                  />
                </FormField>

                <div className="mb-4">
                  <Checkbox
                    id="home-remember-username"
                    label="Remember username"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                </div>

                <PrimaryButton type="submit" fullWidth>
                  Sign On
                </PrimaryButton>
              </form>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <div className="flex flex-wrap gap-3">
                  <TextLink to="/forgot-username" className="text-[13px]">
                    Forgot username?
                  </TextLink>
                  <TextLink to="/forgot-password" className="text-[13px]">
                    Forgot password?
                  </TextLink>
                </div>
                <TextLink to="/register" className="text-[13px]">
                  Enroll
                </TextLink>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Three Concise Product Entry Points */}
      <section aria-labelledby="products-heading" className="bg-white border border-[#D9D9D6] rounded-[4px]">
        <div className="px-6 py-4 border-b border-[#D9D9D6]">
          <h2 id="products-heading" className="text-[18px] font-semibold text-[#252525]">
            Everyday Banking Products
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D9D9D6]">
          <div className="p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-[16px] font-semibold text-[#252525]">Checking</h3>
              <p className="text-[14px] text-[#5F6368] mt-1.5">
                Day-to-day transaction access with statement tracking, bill payee management, and
                debit card controls.
              </p>
            </div>
            <div className="mt-4">
              <TextLink to="/checking">View Checking options</TextLink>
            </div>
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-[16px] font-semibold text-[#252525]">Savings</h3>
              <p className="text-[14px] text-[#5F6368] mt-1.5">
                Structured reserve accounts for personal goals, with internal transfer tools and
                quarterly summary views.
              </p>
            </div>
            <div className="mt-4">
              <TextLink to="/savings">View Savings options</TextLink>
            </div>
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-[16px] font-semibold text-[#252525]">Credit Cards</h3>
              <p className="text-[14px] text-[#5F6368] mt-1.5">
                Card summaries showing masked last four digits, lock/unlock controls, and linked
                account activity.
              </p>
            </div>
            <div className="mt-4">
              <TextLink to="/credit-cards">View Credit Cards</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Narrow Security / Help Information Strip */}
      <section className="bg-[#F0F0ED] border border-[#D9D9D6] rounded-[4px] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[13px]">
        <div>
          <span className="font-semibold text-[#252525]">Account Security & Support: </span>
          <span className="text-[#5F6368]">
            Keep your sign-on credentials private and review account alerts regularly.
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <TextLink to="/security" className="text-[13px]">
            Security Practices
          </TextLink>
          <TextLink to="/help" className="text-[13px]">
            Help Center
          </TextLink>
        </div>
      </section>
    </div>
  );
}

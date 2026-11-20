import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  Checkbox,
  FormField,
  PasswordInput,
  PrimaryButton,
  TextInput,
  TextLink,
} from '../../components/ui/FormControls';
import { AlertMessage } from '../../components/ui/FeedbackAndData';

export default function LoginPage() {
  const { rememberedUsername, signInDemo } = useBankStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [username, setUsername] = useState(rememberedUsername || '');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(rememberedUsername));
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});
  const [formError, setFormError] = useState('');

  const returnTo = searchParams.get('returnTo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">
        Sign on to DAMIJOSH BANK
      </h1>
      <p className="text-[13px] text-[#5F6368] mt-1.5 mb-4">
        Keep your sign-on credentials confidential and sign out when finished.
      </p>

      {formError && (
        <div className="mb-4">
          <AlertMessage tone="error">{formError}</AlertMessage>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="login-username"
          label="Username"
          error={fieldErrors.username}
          required
        >
          <TextInput
            id="login-username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            hasError={Boolean(fieldErrors.username)}
            placeholder="Enter username"
          />
        </FormField>

        <FormField
          id="login-password"
          label="Password"
          error={fieldErrors.password}
          required
        >
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hasError={Boolean(fieldErrors.password)}
            placeholder="Enter password"
          />
        </FormField>

        <div className="mb-5">
          <Checkbox
            id="login-remember"
            label="Remember username"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
        </div>

        <PrimaryButton type="submit" fullWidth>
          Sign On
        </PrimaryButton>
      </form>

      <div className="mt-4 pt-4 border-t border-[#D9D9D6] flex flex-col gap-2 text-[13px]">
        <div className="flex items-center justify-between">
          <TextLink to="/forgot-username" className="text-[13px]">
            Forgot username?
          </TextLink>
          <TextLink to="/forgot-password" className="text-[13px]">
            Forgot password?
          </TextLink>
        </div>
        <div>
          New to DAMIJOSH BANK online access?{' '}
          <TextLink to="/register" className="text-[13px]">
            Enroll now
          </TextLink>
        </div>
      </div>
    </div>
  );
}

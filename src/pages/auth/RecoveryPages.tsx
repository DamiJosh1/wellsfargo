import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  FormField,
  PasswordInput,
  PrimaryButton,
  TextInput,
  TextLink,
} from '../../components/ui/FormControls';
import { AlertMessage } from '../../components/ui/FeedbackAndData';

export function ForgotUsernamePage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">Forgot Username</h1>
      <p className="text-[13px] text-[#5F6368] mt-1">
        Enter the email address associated with your online banking profile.
      </p>

      {sent ? (
        <div className="mt-4 space-y-4">
          <AlertMessage tone="success" title="Request Received">
            If an account matches that email address, recovery instructions apply to your profile.
          </AlertMessage>
          <TextLink to="/login">Back to Sign On</TextLink>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4" noValidate>
          <FormField id="forgot-user-email" label="Email Address" error={error} required>
            <TextInput
              id="forgot-user-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              hasError={Boolean(error)}
              placeholder="Enter email address"
            />
          </FormField>
          <PrimaryButton type="submit" fullWidth>
            Continue
          </PrimaryButton>
        </form>
      )}

      <div className="mt-4 pt-3 border-t border-[#D9D9D6]">
        <TextLink to="/login" className="text-[13px]">
          Back to Sign On
        </TextLink>
      </div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Enter your username or email address.');
      return;
    }
    setError('');
    navigate('/verify-otp');
  };

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">Forgot Password</h1>
      <p className="text-[13px] text-[#5F6368] mt-1">
        Enter your username or email address to continue to verification.
      </p>

      <form onSubmit={handleSubmit} className="mt-4" noValidate>
        <FormField
          id="forgot-pass-id"
          label="Username or Email"
          error={error}
          required
        >
          <TextInput
            id="forgot-pass-id"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            hasError={Boolean(error)}
            placeholder="Enter username or email"
          />
        </FormField>
        <PrimaryButton type="submit" fullWidth>
          Continue to Verification
        </PrimaryButton>
      </form>

      <div className="mt-4 pt-3 border-t border-[#D9D9D6] flex items-center justify-between text-[13px]">
        <TextLink to="/login" className="text-[13px]">
          Back to Sign On
        </TextLink>
        <TextLink to="/verify-identity" className="text-[13px]">
          Verify identity
        </TextLink>
      </div>
    </div>
  );
}

export function VerifyIdentityPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Enter your username to continue.');
      return;
    }
    setError('');
    navigate('/verify-otp');
  };

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">Verify Identity</h1>
      <p className="text-[13px] text-[#5F6368] mt-1">
        Confirm your username to proceed to one-time code verification.
      </p>

      <form onSubmit={handleSubmit} className="mt-4" noValidate>
        <FormField id="verify-id-user" label="Username" error={error} required>
          <TextInput
            id="verify-id-user"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            hasError={Boolean(error)}
            placeholder="Enter username"
          />
        </FormField>
        <PrimaryButton type="submit" fullWidth>
          Continue
        </PrimaryButton>
      </form>

      <div className="mt-4 pt-3 border-t border-[#D9D9D6]">
        <TextLink to="/login" className="text-[13px]">
          Back to Sign On
        </TextLink>
      </div>
    </div>
  );
}

export function VerifyOtpPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Enter a valid 6-digit verification code.');
      return;
    }
    setError('');
    navigate('/reset-password');
  };

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">Enter Verification Code</h1>
      <p className="text-[13px] text-[#5F6368] mt-1 mb-4">
        Enter the six-digit verification code to continue to password reset.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormField id="otp-code" label="6-Digit Verification Code" error={error} required>
          <TextInput
            id="otp-code"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            hasError={Boolean(error)}
            placeholder="6-digit code"
          />
        </FormField>
        <PrimaryButton type="submit" fullWidth>
          Verify Code
        </PrimaryButton>
      </form>

      <div className="mt-4 pt-3 border-t border-[#D9D9D6]">
        <TextLink to="/forgot-password" className="text-[13px]">
          Back to Password Recovery
        </TextLink>
      </div>
    </div>
  );
}

export function ResetPasswordPage() {
  const { resetDemoPasswordLocal } = useBankStore();
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [errors, setErrors] = useState<{ newPass?: string; confirmPass?: string }>({});
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: { newPass?: string; confirmPass?: string } = {};
    if (newPass.length < 8) {
      next.newPass = 'Password must be at least 8 characters.';
    }
    if (confirmPass !== newPass) {
      next.confirmPass = 'Passwords do not match.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    resetDemoPasswordLocal('Mikhail');
    setDone(true);
  };

  return (
    <div className="w-full max-w-[400px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <h1 className="text-[22px] font-semibold text-[#252525]">Reset Password</h1>
      <p className="text-[13px] text-[#5F6368] mt-1">
        Create a new password for your WELLS FARGO BANK online profile.
      </p>

      {done ? (
        <div className="mt-4 space-y-4">
          <AlertMessage tone="success" title="Password Updated">
            Your online banking password has been updated for this session.
          </AlertMessage>
          <TextLink to="/login">Proceed to Sign On</TextLink>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4" noValidate>
          <FormField
            id="reset-pass"
            label="New Password"
            error={errors.newPass}
            required
          >
            <PasswordInput
              id="reset-pass"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              hasError={Boolean(errors.newPass)}
            />
          </FormField>
          <FormField
            id="reset-confirm"
            label="Confirm New Password"
            error={errors.confirmPass}
            required
          >
            <PasswordInput
              id="reset-confirm"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              hasError={Boolean(errors.confirmPass)}
            />
          </FormField>
          <PrimaryButton type="submit" fullWidth>
            Update Password
          </PrimaryButton>
        </form>
      )}

      <div className="mt-4 pt-3 border-t border-[#D9D9D6]">
        <TextLink to="/login" className="text-[13px]">
          Back to Sign On
        </TextLink>
      </div>
    </div>
  );
}

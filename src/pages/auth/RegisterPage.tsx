import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  FormField,
  PasswordInput,
  PrimaryButton,
  SecondaryButton,
  TextInput,
} from '../../components/ui/FormControls';
import { AlertMessage } from '../../components/ui/FeedbackAndData';
import { maskEmail, maskPhone } from '../../utils/formatters';

export default function RegisterPage() {
  const { registerDemoUser } = useBankStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [enrollCode, setEnrollCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  const validateStep = (targetStep: number) => {
    const next: Record<string, string> = {};
    if (targetStep === 1) {
      if (!fullName.trim()) next.fullName = 'Enter your full name.';
      if (!email.trim() || !email.includes('@')) next.email = 'Enter a valid email address.';
      if (phone.replace(/\D/g, '').length < 7) {
        next.phone = 'Enter a valid phone number.';
      }
      if (username.trim().length < 4) {
        next.username = 'Preferred username must be at least 4 characters.';
      }
    }
    if (targetStep === 2) {
      if (enrollCode.trim().length < 6) {
        next.enrollCode = 'Enter an enrollment code of at least 6 characters.';
      }
    }
    if (targetStep === 3) {
      const hasLetter = /[a-zA-Z]/.test(password);
      const hasNumber = /\d/.test(password);
      if (password.length < 8 || !hasLetter || !hasNumber) {
        next.password = 'Use at least 8 characters including both letters and numbers.';
      }
      if (confirmPassword !== password) {
        next.confirmPassword = 'Passwords do not match.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleContinue = () => {
    if (!validateStep(step)) return;
    if (step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleConfirmEnrollment = () => {
    registerDemoUser({ fullName, email, phone, username });
    setCompleted(true);
  };

  const progressWidth = `${(step / 4) * 100}%`;

  if (completed) {
    return (
      <div className="w-full max-w-[440px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <h1 className="text-[22px] font-semibold text-[#252525]">
          Enrollment Profile Saved
        </h1>
        <div className="mt-4">
          <AlertMessage tone="success" title="Profile Ready">
            Your online access profile for <span className="font-semibold">{username}</span> has
            been saved for this session.
          </AlertMessage>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <PrimaryButton onClick={() => navigate('/login')}>
            Proceed to Sign On
          </PrimaryButton>
          <Link to="/">
            <SecondaryButton>Return Home</SecondaryButton>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[440px] bg-white border border-[#D9D9D6] rounded-[4px] p-6">
      <div className="text-[12px] font-semibold text-[#5F6368]">
        Step {step} of 4
      </div>
      <div className="w-full h-[3px] bg-[#F0F0ED] mt-1.5 mb-4 rounded-[2px] overflow-hidden">
        <div
          className="h-full bg-[#B21F2D] transition-all"
          style={{ width: progressWidth }}
        />
      </div>

      <h1 className="text-[22px] font-semibold text-[#252525]">
        Enroll in Online Access
      </h1>
      <p className="text-[13px] text-[#5F6368] mt-1">
        Complete the steps below to configure your online banking profile.
      </p>

      <div className="mt-5">
        {step === 1 && (
          <div>
            <FormField id="reg-fullname" label="Full Name" error={errors.fullName} required>
              <TextInput
                id="reg-fullname"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                hasError={Boolean(errors.fullName)}
                placeholder="Enter full name"
              />
            </FormField>
            <FormField id="reg-email" label="Email Address" error={errors.email} required>
              <TextInput
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                hasError={Boolean(errors.email)}
                placeholder="Enter email address"
              />
            </FormField>
            <FormField id="reg-phone" label="Phone Number" error={errors.phone} required>
              <TextInput
                id="reg-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                hasError={Boolean(errors.phone)}
                placeholder="Enter phone number"
              />
            </FormField>
            <FormField
              id="reg-username"
              label="Preferred Username"
              error={errors.username}
              required
            >
              <TextInput
                id="reg-username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                hasError={Boolean(errors.username)}
                placeholder="4+ characters"
              />
            </FormField>
          </div>
        )}

        {step === 2 && (
          <div>
            <FormField
              id="reg-code"
              label="Enrollment Code"
              hint="Enter the online access enrollment code from your welcome notice (6+ characters)."
              error={errors.enrollCode}
              required
            >
              <TextInput
                id="reg-code"
                value={enrollCode}
                onChange={(e) => setEnrollCode(e.target.value)}
                hasError={Boolean(errors.enrollCode)}
                placeholder="Enter enrollment code"
              />
            </FormField>
          </div>
        )}

        {step === 3 && (
          <div>
            <FormField
              id="reg-password"
              label="Create Password"
              hint="Minimum 8 characters with at least one letter and one number."
              error={errors.password}
              required
            >
              <PasswordInput
                id="reg-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                hasError={Boolean(errors.password)}
              />
            </FormField>
            <FormField
              id="reg-confirm"
              label="Confirm Password"
              error={errors.confirmPassword}
              required
            >
              <PasswordInput
                id="reg-confirm"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                hasError={Boolean(errors.confirmPassword)}
              />
            </FormField>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-[13px] text-[#5F6368]">
              Review your profile details before confirming online access enrollment.
            </p>
            <dl className="divide-y divide-[#D9D9D6] border border-[#D9D9D6] rounded-[4px] text-[14px]">
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <dt className="text-[#5F6368]">Full Name</dt>
                <dd className="font-semibold text-[#252525]">{fullName}</dd>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <dt className="text-[#5F6368]">Masked Email</dt>
                <dd className="font-semibold text-[#252525]">{maskEmail(email)}</dd>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <dt className="text-[#5F6368]">Masked Phone</dt>
                <dd className="font-semibold text-[#252525]">{maskPhone(phone)}</dd>
              </div>
              <div className="px-4 py-2.5 flex justify-between gap-4">
                <dt className="text-[#5F6368]">Username</dt>
                <dd className="font-semibold text-[#252525]">{username}</dd>
              </div>
            </dl>
          </div>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#D9D9D6] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {step > 1 && (
            <SecondaryButton onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}>
              Back
            </SecondaryButton>
          )}
          <Link to="/login">
            <SecondaryButton>Cancel</SecondaryButton>
          </Link>
        </div>

        {step < 4 ? (
          <PrimaryButton onClick={handleContinue}>Continue</PrimaryButton>
        ) : (
          <PrimaryButton onClick={handleConfirmEnrollment}>Confirm Profile</PrimaryButton>
        )}
      </div>
    </div>
  );
}

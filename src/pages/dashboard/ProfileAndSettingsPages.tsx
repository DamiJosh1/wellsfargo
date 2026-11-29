import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { TrustedDevice } from '../../types/banking';
import {
  AlertMessage,
  Breadcrumbs,
  ConfirmDialog,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PasswordInput,
  PrimaryButton,
  SecondaryButton,
  TextInput,
  TextLink,
  Toggle,
} from '../../components/ui/FormControls';
import { maskEmail, maskPhone } from '../../utils/formatters';

export function ProfilePage() {
  const { sessionUser, updateProfileDemo } = useBankStore();

  const [editing, setEditing] = useState(false);
  const [preferredName, setPreferredName] = useState(sessionUser?.firstName || 'Mikhail');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!preferredName.trim()) {
      next.preferredName = 'Preferred display name cannot be empty.';
    }
    if (emailInput.trim() && !emailInput.includes('@')) {
      next.emailInput = 'Enter a valid email address.';
    }
    if (phoneInput.trim() && phoneInput.replace(/\D/g, '').length < 7) {
      next.phoneInput = 'Enter at least 7 digits for the phone number.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    updateProfileDemo({
      preferredName,
      maskedEmail: emailInput.trim()
        ? maskEmail(emailInput.trim())
        : sessionUser?.maskedEmail || 'jo***@example.test',
      maskedPhone: phoneInput.trim()
        ? maskPhone(phoneInput.trim())
        : sessionUser?.maskedPhone || '(***) ***-4821',
    });
    setEditing(false);
    setEmailInput('');
    setPhoneInput('');
    setSavedNotice('Profile contact details updated.');
  };

  return (
    <div className="space-y-5 max-w-[760px]">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Profile' },
          ]}
        />
        <PageTitle
          title="Profile & Contact Information"
          subtitle="Review and manage your masked contact information."
          action={
            <Link to="/dashboard/settings">
              <SecondaryButton>Account Settings & Security</SecondaryButton>
            </Link>
          }
        />
      </div>

      {savedNotice && <AlertMessage tone="success">{savedNotice}</AlertMessage>}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D9D9D6]">
          <h2 className="text-[17px] font-semibold text-[#252525]">
            Contact Details
          </h2>
          {!editing && (
            <SecondaryButton onClick={() => setEditing(true)}>Edit</SecondaryButton>
          )}
        </div>

        {!editing ? (
          <dl className="divide-y divide-[#D9D9D6] text-[14px] mt-2">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5F6368]">Full Name</dt>
              <dd className="font-semibold text-[#252525]">{sessionUser?.displayName}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5F6368]">Preferred Display Name</dt>
              <dd className="font-semibold text-[#252525]">{sessionUser?.firstName}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5F6368]">Masked Email</dt>
              <dd className="text-[#252525]">{sessionUser?.maskedEmail}</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-[#5F6368]">Masked Phone</dt>
              <dd className="text-[#252525] tabular-nums">{sessionUser?.maskedPhone}</dd>
            </div>
          </dl>
        ) : (
          <form onSubmit={handleSave} className="mt-4" noValidate>
            <FormField
              id="prof-pref-name"
              label="Preferred Display Name"
              error={errors.preferredName}
              required
            >
              <TextInput
                id="prof-pref-name"
                value={preferredName}
                onChange={(e) => setPreferredName(e.target.value)}
                hasError={Boolean(errors.preferredName)}
              />
            </FormField>

            <FormField
              id="prof-email"
              label="Update Email (optional — stored masked)"
              error={errors.emailInput}
            >
              <TextInput
                id="prof-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                hasError={Boolean(errors.emailInput)}
                placeholder="Leave blank to keep current masked email"
              />
            </FormField>

            <FormField
              id="prof-phone"
              label="Update Phone (optional — stored masked)"
              error={errors.phoneInput}
            >
              <TextInput
                id="prof-phone"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                hasError={Boolean(errors.phoneInput)}
                placeholder="Leave blank to keep current masked phone"
              />
            </FormField>

            <div className="flex flex-wrap gap-3 pt-2">
              <PrimaryButton type="submit">Save Changes</PrimaryButton>
              <SecondaryButton
                onClick={() => {
                  setEditing(false);
                  setErrors({});
                }}
              >
                Cancel
              </SecondaryButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function SettingsPage() {
  const {
    notificationPrefs,
    trustedDevices,
    securityEvents,
    updateNotificationPrefs,
    removeTrustedDevice,
    recordDemoPasswordChange,
  } = useBankStore();

  const [currPass, setCurrPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [passErrors, setPassErrors] = useState<Record<string, string>>({});
  const [passSaved, setPassSaved] = useState('');

  const [deviceToRemove, setDeviceToRemove] = useState<TrustedDevice | null>(null);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!currPass) next.currPass = 'Enter your current password.';
    if (newPass.length < 8) next.newPass = 'New password must be at least 8 characters.';
    if (confirmPass !== newPass) next.confirmPass = 'Passwords do not match.';
    setPassErrors(next);
    if (Object.keys(next).length > 0) return;

    recordDemoPasswordChange();
    setCurrPass('');
    setNewPass('');
    setConfirmPass('');
    setPassSaved('Password updated for this session.');
  };

  return (
    <div className="space-y-6 max-w-[840px]">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Settings & Security' },
          ]}
        />
        <PageTitle
          title="Settings & Security"
          subtitle="Manage notification preferences, password settings, and trusted devices."
          action={
            <TextLink to="/dashboard/profile" className="text-[14px]">
              Go to Profile
            </TextLink>
          }
        />
      </div>

      {/* Notification Preferences */}
      <section className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <h2 className="text-[17px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
          Notification Preferences
        </h2>
        <div className="divide-y divide-[#D9D9D6]">
          <Toggle
            id="pref-email"
            label="Email alerts"
            description="Balance and transfer summary notifications."
            checked={notificationPrefs.emailAlerts}
            onChange={(val) =>
              updateNotificationPrefs({ ...notificationPrefs, emailAlerts: val })
            }
          />
          <Toggle
            id="pref-sms"
            label="SMS text alerts"
            description="Account alert preference for text notifications."
            checked={notificationPrefs.smsAlerts}
            onChange={(val) =>
              updateNotificationPrefs({ ...notificationPrefs, smsAlerts: val })
            }
          />
          <Toggle
            id="pref-push"
            label="Push notifications"
            description="Session and account activity notification preferences."
            checked={notificationPrefs.pushAlerts}
            onChange={(val) =>
              updateNotificationPrefs({ ...notificationPrefs, pushAlerts: val })
            }
          />
          <Toggle
            id="pref-stmt"
            label="Statement availability notice"
            description="Monthly statement document availability reminders."
            checked={notificationPrefs.statementReadyNotice}
            onChange={(val) =>
              updateNotificationPrefs({ ...notificationPrefs, statementReadyNotice: val })
            }
          />
        </div>
      </section>

      {/* Password Change */}
      <section className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <h2 className="text-[17px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
          Change Password
        </h2>
        <p className="text-[13px] text-[#5F6368] mt-2">
          Update the password associated with your current session.
        </p>

        {passSaved && (
          <div className="mt-3">
            <AlertMessage tone="success">{passSaved}</AlertMessage>
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="mt-4 max-w-[400px]" noValidate>
          <FormField
            id="set-curr-pass"
            label="Current Password"
            error={passErrors.currPass}
            required
          >
            <PasswordInput
              id="set-curr-pass"
              value={currPass}
              onChange={(e) => setCurrPass(e.target.value)}
              hasError={Boolean(passErrors.currPass)}
            />
          </FormField>
          <FormField
            id="set-new-pass"
            label="New Password"
            error={passErrors.newPass}
            required
          >
            <PasswordInput
              id="set-new-pass"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              hasError={Boolean(passErrors.newPass)}
            />
          </FormField>
          <FormField
            id="set-conf-pass"
            label="Confirm New Password"
            error={passErrors.confirmPass}
            required
          >
            <PasswordInput
              id="set-conf-pass"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              hasError={Boolean(passErrors.confirmPass)}
            />
          </FormField>
          <PrimaryButton type="submit">Update Password</PrimaryButton>
        </form>
      </section>

      {/* Trusted Devices */}
      <section className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <h2 className="text-[17px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
          Trusted Devices
        </h2>
        {trustedDevices.length === 0 ? (
          <p className="text-[14px] text-[#5F6368] mt-3">
            No trusted devices are currently listed.
          </p>
        ) : (
          <div className="divide-y divide-[#D9D9D6]">
            {trustedDevices.map((dev) => (
              <div
                key={dev.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-[14px] text-[#252525]">
                    {dev.deviceName}
                  </div>
                  <div className="text-[12px] text-[#5F6368] tabular-nums">
                    {dev.locationLabel} · Last used: {dev.lastUsed}
                  </div>
                </div>
                <SecondaryButton onClick={() => setDeviceToRemove(dev)}>
                  Remove device
                </SecondaryButton>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Security Activity */}
      <section className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <h2 className="text-[17px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
          Security Activity
        </h2>
        <div className="divide-y divide-[#D9D9D6]">
          {securityEvents.map((ev) => (
            <div
              key={ev.id}
              className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[14px]"
            >
              <div>
                <div className="font-semibold text-[#252525]">{ev.event}</div>
                <div className="text-[12px] text-[#5F6368] tabular-nums">
                  {ev.timestamp} · {ev.locationLabel}
                </div>
              </div>
              <StatusText status={ev.status} />
            </div>
          ))}
        </div>
      </section>

      <ConfirmDialog
        open={Boolean(deviceToRemove)}
        title="Remove Trusted Device?"
        description={`Remove "${deviceToRemove?.deviceName}" from your trusted devices list?`}
        confirmLabel="Remove Device"
        onCancel={() => setDeviceToRemove(null)}
        onConfirm={() => {
          if (deviceToRemove) removeTrustedDevice(deviceToRemove.id);
          setDeviceToRemove(null);
        }}
      />
    </div>
  );
}

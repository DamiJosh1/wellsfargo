import React, { useState } from 'react';
import { Link, LinkProps } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  fullWidth?: boolean;
  loading?: boolean;
}

export function PrimaryButton({
  children,
  className = '',
  fullWidth = false,
  loading = false,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-[3px] text-[14px] font-semibold bg-[#B21F2D] text-white hover:bg-[#8F1824] active:bg-[#8F1824] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          <span>Processing…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = '',
  fullWidth = false,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-[3px] text-[14px] font-semibold bg-white text-[#252525] border border-[#D9D9D6] hover:bg-[#F0F0ED] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function TextLink({
  children,
  className = '',
  ...rest
}: LinkProps & { className?: string }) {
  return (
    <Link
      className={`text-[#B21F2D] hover:text-[#8F1824] underline underline-offset-2 font-normal text-[14px] ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function InlineError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-[12px] text-[#B3261E] font-normal">
      {message}
    </p>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({
  id,
  label,
  hint,
  error,
  required,
  children,
}: FormFieldProps) {
  return (
    <div className="mb-4">
      <label
        htmlFor={id}
        className="block text-[14px] font-semibold text-[#252525] mb-1.5"
      >
        {label}
        {required && (
          <span className="text-[#B3261E] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p className="mt-1 text-[12px] text-[#5F6368]">{hint}</p>
      )}
      <InlineError id={`${id}-error`} message={error} />
    </div>
  );
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({
  hasError = false,
  className = '',
  ...rest
}: TextInputProps) {
  return (
    <input
      className={`w-full h-[42px] px-3 bg-white text-[#252525] text-[14px] rounded-[3px] border ${
        hasError ? 'border-[#B3261E]' : 'border-[#D9D9D6]'
      } focus:border-[#252525] placeholder:text-[#5F6368]/70 disabled:bg-[#F0F0ED] disabled:text-[#5F6368] ${className}`}
      {...rest}
    />
  );
}

interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  hasError?: boolean;
}

export function PasswordInput({
  hasError = false,
  className = '',
  ...rest
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        className={`w-full h-[42px] pl-3 pr-11 bg-white text-[#252525] text-[14px] rounded-[3px] border ${
          hasError ? 'border-[#B3261E]' : 'border-[#D9D9D6]'
        } focus:border-[#252525] placeholder:text-[#5F6368]/70 ${className}`}
        {...rest}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
        className="absolute right-1 top-1/2 -translate-y-1/2 h-[34px] px-2 text-[#5F6368] hover:text-[#252525] flex items-center justify-center rounded-[2px] cursor-pointer"
      >
        {visible ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function SelectInput({
  hasError = false,
  className = '',
  children,
  ...rest
}: SelectInputProps) {
  return (
    <select
      className={`w-full h-[42px] px-3 bg-white text-[#252525] text-[14px] rounded-[3px] border ${
        hasError ? 'border-[#B3261E]' : 'border-[#D9D9D6]'
      } focus:border-[#252525] disabled:bg-[#F0F0ED] disabled:text-[#5F6368] ${className}`}
      {...rest}
    >
      {children}
    </select>
  );
}

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function Checkbox({ id, label, className = '', ...rest }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={`inline-flex items-center gap-2 text-[14px] text-[#252525] cursor-pointer select-none ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        className="w-4 h-4 accent-[#B21F2D] rounded-[2px] border border-[#D9D9D6] cursor-pointer"
        {...rest}
      />
      <span>{label}</span>
    </label>
  );
}

interface ToggleProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({
  id,
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <label
          htmlFor={id}
          className="text-[14px] font-semibold text-[#252525] cursor-pointer"
        >
          {label}
        </label>
        {description && (
          <p className="text-[12px] text-[#5F6368] mt-0.5">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[12px] text-[#5F6368]">
          {checked ? 'On' : 'Off'}
        </span>
        <input
          id={id}
          type="checkbox"
          role="switch"
          aria-checked={checked}
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
          className="w-5 h-5 accent-[#B21F2D] cursor-pointer"
        />
      </div>
    </div>
  );
}

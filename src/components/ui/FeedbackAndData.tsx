import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from './FormControls';

export function PageTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-5 border-b border-[#D9D9D6]">
      <div>
        <h1 className="text-[22px] sm:text-[24px] font-semibold text-[#252525] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[14px] text-[#5F6368] mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  if (!items.length) return null;
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1 text-[12px] text-[#5F6368]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#5F6368]" aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="text-[#5F6368] hover:text-[#B21F2D] hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'text-[#252525] font-semibold' : ''}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type AlertTone = 'info' | 'success' | 'warning' | 'error';

export function AlertMessage({
  tone = 'info',
  title,
  children,
}: {
  tone?: AlertTone;
  title?: string;
  children: React.ReactNode;
}) {
  const toneClasses: Record<AlertTone, string> = {
    info: 'bg-[#F0F0ED] border-[#D9D9D6] text-[#252525]',
    success: 'bg-white border-[#237A45] text-[#252525]',
    warning: 'bg-white border-[#9A6400] text-[#252525]',
    error: 'bg-white border-[#B3261E] text-[#B3261E]',
  };
  const labelColor: Record<AlertTone, string> = {
    info: 'text-[#252525]',
    success: 'text-[#237A45]',
    warning: 'text-[#9A6400]',
    error: 'text-[#B3261E]',
  };
  const prefixText: Record<AlertTone, string> = {
    info: 'Notice',
    success: 'Confirmed',
    warning: 'Caution',
    error: 'Error',
  };

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`border rounded-[4px] px-4 py-3 text-[13px] ${toneClasses[tone]}`}
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className={`font-semibold ${labelColor[tone]}`}>
          {title || prefixText[tone]}:
        </span>
        <div className="text-[#252525]">{children}</div>
      </div>
    </div>
  );
}

export function StatusText({
  status,
  tone,
}: {
  status: string;
  tone?: 'neutral' | 'success' | 'warning' | 'error';
}) {
  let resolvedTone = tone;
  if (!resolvedTone) {
    const lower = status.toLowerCase();
    if (
      lower.includes('active') ||
      lower.includes('posted') ||
      lower.includes('completed') ||
      lower.includes('success') ||
      lower.includes('resolved') ||
      lower.includes('reviewed')
    ) {
      resolvedTone = 'success';
    } else if (
      lower.includes('pending') ||
      lower.includes('review') ||
      lower.includes('locked') ||
      lower.includes('paused') ||
      lower.includes('info')
    ) {
      resolvedTone = 'warning';
    } else if (
      lower.includes('flagged') ||
      lower.includes('declined') ||
      lower.includes('restricted') ||
      lower.includes('closed') ||
      lower.includes('error')
    ) {
      resolvedTone = 'error';
    } else {
      resolvedTone = 'neutral';
    }
  }

  const colorMap = {
    neutral: 'text-[#5F6368]',
    success: 'text-[#237A45]',
    warning: 'text-[#9A6400]',
    error: 'text-[#B3261E]',
  };

  return (
    <span className={`text-[13px] font-semibold ${colorMap[resolvedTone]}`}>
      {status}
    </span>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 text-left">
      <h3 className="text-[16px] font-semibold text-[#252525]">{title}</h3>
      <p className="text-[14px] text-[#5F6368] mt-1">{description}</p>
      {actionLabel && onAction && (
        <div className="mt-4">
          <SecondaryButton onClick={onAction}>{actionLabel}</SecondaryButton>
        </div>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load records',
  description,
  onRetry,
}: {
  title?: string;
  description: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="bg-white border border-[#B3261E] rounded-[4px] p-5"
    >
      <h3 className="text-[16px] font-semibold text-[#B3261E]">{title}</h3>
      <p className="text-[14px] text-[#252525] mt-1">{description}</p>
      {onRetry && (
        <div className="mt-4">
          <SecondaryButton onClick={onRetry}>Retry</SecondaryButton>
        </div>
      )}
    </div>
  );
}

export function LoadingState({ label = 'Loading records...' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 text-[14px] text-[#5F6368]"
    >
      {label}
    </div>
  );
}

export function FilterBar({
  children,
  onReset,
  onApply,
}: {
  children: React.ReactNode;
  onReset?: () => void;
  onApply?: () => void;
}) {
  return (
    <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-4 mb-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
        {children}
      </div>
      {(onApply || onReset) && (
        <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-[#D9D9D6]">
          {onApply && (
            <PrimaryButton type="button" onClick={onApply}>
              Apply filters
            </PrimaryButton>
          )}
          {onReset && (
            <SecondaryButton type="button" onClick={onReset}>
              Reset filters
            </SecondaryButton>
          )}
        </div>
      )}
    </div>
  );
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
}: {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const start = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const end = Math.min(totalItems, currentPage * pageSize);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 mt-2 border-t border-[#D9D9D6] text-[13px] text-[#5F6368]">
      <div className="tabular-nums">
        Showing {start}–{end} of {totalItems} records
      </div>
      <div className="flex items-center gap-2">
        <SecondaryButton
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </SecondaryButton>
        <span className="px-2 tabular-nums text-[#252525]">
          Page {currentPage} of {totalPages}
        </span>
        <SecondaryButton
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </SecondaryButton>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  onCancel,
  children,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  children?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] max-w-[440px] w-full p-6">
        <h2
          id="confirm-dialog-title"
          className="text-[18px] font-semibold text-[#252525]"
        >
          {title}
        </h2>
        <p className="text-[14px] text-[#5F6368] mt-2">{description}</p>
        {children && <div className="mt-4">{children}</div>}
        <div className="flex flex-wrap justify-end gap-3 mt-6 pt-4 border-t border-[#D9D9D6]">
          <SecondaryButton onClick={onCancel}>{cancelLabel}</SecondaryButton>
          <PrimaryButton onClick={onConfirm}>{confirmLabel}</PrimaryButton>
        </div>
      </div>
    </div>
  );
}

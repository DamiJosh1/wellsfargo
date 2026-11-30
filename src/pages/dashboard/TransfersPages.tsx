import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  TRANSFER_FAILURE_MESSAGE,
  TRANSFER_FAILURE_TITLE,
  useBankStore,
} from '../../services/bankStore';
import {
  AlertMessage,
  Breadcrumbs,
  EmptyState,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SecondaryButton,
  SelectInput,
  TextInput,
} from '../../components/ui/FormControls';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

const PROCESSING_DELAY_MS = 1400;

export function TransferCenterPage() {
  const { sessionUser, transfers } = useBankStore();
  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userTransfers = transfers.filter((t) => t.customerId === customerId);

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transfer & Pay' },
          ]}
        />
        <PageTitle
          title="Transfer & Pay"
          subtitle="Select a transfer workflow or review recent transfer activity."
        />
      </div>

      {/* Action Rows */}
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
        <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#252525]">
              Between my accounts
            </h2>
            <p className="text-[14px] text-[#5F6368] mt-0.5">
              Transfer funds between your Wells Fargo Bank checking and savings accounts.
            </p>
          </div>
          <Link to="/dashboard/transfers/internal" className="shrink-0">
            <PrimaryButton>Start Internal Transfer</PrimaryButton>
          </Link>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:it ems-center sm:justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#252525]">
              External transfer
            </h2>
            <p className="text-[14px] text-[#5F6368] mt-0.5">
              Initiate a transfer to a linked external bank recipient.
            </p>
          </div>
          <Link to="/dashboard/transfers/external" className="shrink-0">
            <SecondaryButton>Start External Transfer</SecondaryButton>
          </Link>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-semibold text-[#252525]">
              Pay bills & manage payees
            </h2>
            <p className="text-[14px] text-[#5F6368] mt-0.5">
              Manage your saved bill payees and submit bill payment requests.
            </p>
          </div>
          <Link to="/dashboard/bill-pay" className="shrink-0">
            <SecondaryButton>Go to Bill Pay</SecondaryButton>
          </Link>
        </div>
      </div>

      {/* Transfer History */}
      <section aria-labelledby="transfer-history-heading">
        <h2
          id="transfer-history-heading"
          className="text-[17px] font-semibold text-[#252525] mb-2"
        >
          Transfer History
        </h2>
        {userTransfers.length === 0 ? (
          <EmptyState
            title="No recent transfers"
            description="Transfer records will appear here once processed."
          />
        ) : (
          <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                    <th className="py-2.5 px-4">Date</th>
                    <th className="py-2.5 px-4">Reference</th>
                    <th className="py-2.5 px-4">From</th>
                    <th className="py-2.5 px-4">To</th>
                    <th className="py-2.5 px-4 text-right">Amount</th>
                    <th className="py-2.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {userTransfers.map((trf) => (
                    <tr
                      key={trf.id}
                      className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                    >
                      <td className="py-3 px-4 tabular-nums text-[#5F6368] whitespace-nowrap">
                        {formatShortDate(trf.date)}
                      </td>
                      <td className="py-3 px-4 font-semibold text-[#252525] tabular-nums whitespace-nowrap">
                        {trf.referenceId}
                      </td>
                      <td className="py-3 px-4 text-[#252525]">{trf.fromAccountLabel}</td>
                      <td className="py-3 px-4 text-[#252525]">{trf.toAccountLabel}</td>
                      <td className="py-3 px-4 text-right font-semibold tabular-nums whitespace-nowrap">
                        {formatCurrency(trf.amount)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <StatusText status={trf.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-[#D9D9D6]">
              {userTransfers.map((trf) => (
                <div key={trf.id} className="p-4 space-y-1">
                  <div className="flex justify-between gap-2">
                    <span className="font-semibold text-[#252525] tabular-nums">
                      {trf.referenceId}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {formatCurrency(trf.amount)}
                    </span>
                  </div>
                  <div className="text-[13px] text-[#5F6368]">
                    {trf.fromAccountLabel} → {trf.toAccountLabel}
                  </div>
                  <div className="flex justify-between items-center text-[12px] text-[#5F6368] pt-1">
                    <span className="tabular-nums">{formatShortDate(trf.date)}</span>
                    <StatusText status={trf.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export function InternalTransferPage() {
  const { sessionUser, accounts } = useBankStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);

  const defaultFrom = searchParams.get('from') || userAccounts[0]?.id || '';
  const defaultTo =
    userAccounts.find((a) => a.id !== defaultFrom)?.id || userAccounts[1]?.id || '';

  const [fromId, setFromId] = useState(defaultFrom);
  const [toId, setToId] = useState(defaultTo);
  const [amountStr, setAmountStr] = useState('');
  const [memo, setMemo] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [transferError, setTransferError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const sourceAcc = userAccounts.find((a) => a.id === fromId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;

    const next: Record<string, string> = {};
    const trimmed = amountStr.trim();
    const parsedAmount = Number(trimmed);

    if (!fromId) next.fromId = 'Select a source account.';
    if (!toId) next.toId = 'Select a destination account.';
    if (fromId && toId && fromId === toId) {
      next.toId = 'Source and destination accounts cannot be the same.';
    }
    if (!trimmed || !/^\d+(\.\d{1,2})?$/.test(trimmed) || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      next.amount = 'Enter a valid positive amount (e.g. 25.00).';
    } else if (sourceAcc && parsedAmount > sourceAcc.availableBalance) {
      next.amount = `Amount cannot exceed available balance (${formatCurrency(
        sourceAcc.availableBalance
      )}).`;
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setTransferError(false);
    setIsProcessing(true);

    timerRef.current = window.setTimeout(() => {
      setIsProcessing(false);
      setTransferError(true);
    }, PROCESSING_DELAY_MS);
  };

  return (
    <div className="max-w-[680px]">
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Transfer & Pay', to: '/dashboard/transfers' },
          { label: 'Between My Accounts' },
        ]}
      />
      <PageTitle
        title="Internal Transfer"
        subtitle="Move funds between your WELLS FARGO BANK checking and savings accounts."
      />

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="int-from"
            label="From account"
            hint={
              sourceAcc
                ? `Available balance: ${formatCurrency(sourceAcc.availableBalance)}`
                : undefined
            }
            error={errors.fromId}
            required
          >
            <SelectInput
              id="int-from"
              value={fromId}
              disabled={isProcessing}
              onChange={(e) => {
                setFromId(e.target.value);
                setTransferError(false);
              }}
              hasError={Boolean(errors.fromId)}
            >
              {userAccounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.nickname} ({acc.maskedNumber}) — {formatCurrency(acc.availableBalance)}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <FormField id="int-to" label="To account" error={errors.toId} required>
            <SelectInput
              id="int-to"
              value={toId}
              disabled={isProcessing}
              onChange={(e) => {
                setToId(e.target.value);
                setTransferError(false);
              }}
              hasError={Boolean(errors.toId)}
            >
              {userAccounts.map((acc) => (
                <option key={acc.id} value={acc.id} disabled={acc.id === fromId}>
                  {acc.nickname} ({acc.maskedNumber})
                  {acc.id === fromId ? ' (Selected as source)' : ''}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <FormField id="int-amount" label="Amount (USD)" error={errors.amount} required>
            <TextInput
              id="int-amount"
              type="number"
              step="0.01"
              min="0.01"
              disabled={isProcessing}
              value={amountStr}
              onChange={(e) => {
                setAmountStr(e.target.value);
                setTransferError(false);
              }}
              hasError={Boolean(errors.amount)}
              placeholder="0.00"
            />
          </FormField>

          <FormField id="int-memo" label="Memo (optional)">
            <TextInput
              id="int-memo"
              maxLength={60}
              disabled={isProcessing}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Optional transfer note"
            />
          </FormField>

          {transferError && (
            <div className="mb-4">
              <AlertMessage tone="error" title={TRANSFER_FAILURE_TITLE}>
                {TRANSFER_FAILURE_MESSAGE}
              </AlertMessage>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-3 border-t border-[#D9D9D6]">
            <PrimaryButton type="submit" loading={isProcessing}>
              Submit Transfer
            </PrimaryButton>
            <SecondaryButton
              disabled={isProcessing}
              onClick={() => navigate('/dashboard/transfers')}
            >
              Cancel
            </SecondaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ExternalTransferPage() {
  const { sessionUser, accounts, externalRecipients } = useBankStore();
  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);

  const [fromAccountId, setFromAccountId] = useState(userAccounts[0]?.id || '');
  const [selectedRecipientId, setSelectedRecipientId] = useState(
    externalRecipients[0]?.id || ''
  );
  const [bankName, setBankName] = useState(externalRecipients[0]?.bankName || '');
  const [maskedAccount, setMaskedAccount] = useState(
    externalRecipients[0]?.maskedAccount || '••••7712'
  );
  const [amountStr, setAmountStr] = useState('');
  const [memo, setMemo] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [transferError, setTransferError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const sourceAcc = userAccounts.find((a) => a.id === fromAccountId);

  const handleRecipientChange = (id: string) => {
    setSelectedRecipientId(id);
    setTransferError(false);
    const match = externalRecipients.find((r) => r.id === id);
    if (match) {
      setBankName(match.bankName);
      setMaskedAccount(match.maskedAccount);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;

    const next: Record<string, string> = {};
    const trimmed = amountStr.trim();
    const num = Number(trimmed);

    if (!fromAccountId) next.fromAccountId = 'Select a source account.';
    if (!selectedRecipientId) next.recipient = 'Select a recipient.';
    if (!trimmed || !/^\d+(\.\d{1,2})?$/.test(trimmed) || !Number.isFinite(num) || num <= 0) {
      next.amount = 'Enter a valid positive amount (e.g. 25.00).';
    } else if (sourceAcc && num > sourceAcc.availableBalance) {
      next.amount = `Amount cannot exceed available balance (${formatCurrency(
        sourceAcc.availableBalance
      )}).`;
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setTransferError(false);
    setIsProcessing(true);

    timerRef.current = window.setTimeout(() => {
      setIsProcessing(false);
      setTransferError(true);
    }, PROCESSING_DELAY_MS);
  };

  return (
    <div className="space-y-6 max-w-[720px]">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transfer & Pay', to: '/dashboard/transfers' },
            { label: 'External Transfer' },
          ]}
        />
        <PageTitle
          title="External Transfer"
          subtitle="Send funds from your WELLS FARGO BANK account to a linked external recipient."
        />
      </div>

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
        <form onSubmit={handleSubmit} noValidate>
          <FormField
            id="ext-from"
            label="From account"
            hint={
              sourceAcc
                ? `Available balance: ${formatCurrency(sourceAcc.availableBalance)}`
                : undefined
            }
            error={errors.fromAccountId}
            required
          >
            <SelectInput
              id="ext-from"
              value={fromAccountId}
              disabled={isProcessing}
              onChange={(e) => {
                setFromAccountId(e.target.value);
                setTransferError(false);
              }}
              hasError={Boolean(errors.fromAccountId)}
            >
              {userAccounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.nickname} ({acc.maskedNumber}) — {formatCurrency(acc.availableBalance)}
                </option>
              ))}
            </SelectInput>
          </FormField>

          <FormField
            id="ext-recipient"
            label="Recipient"
            error={errors.recipient}
            required
          >
            <SelectInput
              id="ext-recipient"
              value={selectedRecipientId}
              disabled={isProcessing}
              onChange={(e) => handleRecipientChange(e.target.value)}
              hasError={Boolean(errors.recipient)}
            >
              {externalRecipients.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.displayName} — {r.bankName} ({r.maskedAccount})
                </option>
              ))}
            </SelectInput>
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="ext-bank" label="Destination Bank">
              <TextInput id="ext-bank" value={bankName} readOnly disabled />
            </FormField>
            <FormField id="ext-masked" label="Account Identifier">
              <TextInput id="ext-masked" value={maskedAccount} readOnly disabled />
            </FormField>
          </div>

          <FormField id="ext-amount" label="Transfer Amount (USD)" error={errors.amount} required>
            <TextInput
              id="ext-amount"
              type="number"
              step="0.01"
              min="0.01"
              disabled={isProcessing}
              value={amountStr}
              onChange={(e) => {
                setAmountStr(e.target.value);
                setTransferError(false);
              }}
              hasError={Boolean(errors.amount)}
              placeholder="0.00"
            />
          </FormField>

          <FormField id="ext-memo" label="Memo (optional)">
            <TextInput
              id="ext-memo"
              disabled={isProcessing}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Optional transfer note"
            />
          </FormField>

          {transferError && (
            <div className="mb-4">
              <AlertMessage tone="error" title={TRANSFER_FAILURE_TITLE}>
                {TRANSFER_FAILURE_MESSAGE}
              </AlertMessage>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-3 border-t border-[#D9D9D6]">
            <PrimaryButton type="submit" loading={isProcessing}>
              Submit Transfer
            </PrimaryButton>
            <Link to="/dashboard/transfers">
              <SecondaryButton disabled={isProcessing}>Cancel</SecondaryButton>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

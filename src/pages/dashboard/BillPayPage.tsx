import React, { useEffect, useRef, useState } from 'react';
import {
  TRANSFER_FAILURE_MESSAGE,
  TRANSFER_FAILURE_TITLE,
  useBankStore,
} from '../../services/bankStore';
import { BillPayee } from '../../types/banking';
import {
  AlertMessage,
  Breadcrumbs,
  ConfirmDialog,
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

export default function BillPayPage() {
  const {
    sessionUser,
    accounts,
    payees,
    addPayee,
    updatePayee,
    removePayee,
  } = useBankStore();

  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);

  // Payment form state
  const [selectedPayeeId, setSelectedPayeeId] = useState(payees[0]?.id || '');
  const [fromAccountId, setFromAccountId] = useState(userAccounts[0]?.id || '');
  const [amountStr, setAmountStr] = useState('');
  const [payDate, setPayDate] = useState('2026-11-25');
  const [memo, setMemo] = useState('');
  const [payErrors, setPayErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Add / Edit Payee inline state
  const [editingPayee, setEditingPayee] = useState<BillPayee | null>(null);
  const [showAddPayee, setShowAddPayee] = useState(false);
  const [payeeCompany, setPayeeCompany] = useState('');
  const [payeeLast4, setPayeeLast4] = useState('');
  const [payeeDueDate, setPayeeDueDate] = useState('2026-12-15');
  const [payeeFormError, setPayeeFormError] = useState('');

  // Confirm delete dialog
  const [removeTarget, setRemoveTarget] = useState<BillPayee | null>(null);

  const openAddPayee = () => {
    setEditingPayee(null);
    setPayeeCompany('');
    setPayeeLast4('');
    setPayeeDueDate('2026-12-15');
    setPayeeFormError('');
    setShowAddPayee(true);
  };

  const openEditPayee = (p: BillPayee) => {
    setEditingPayee(p);
    setPayeeCompany(p.companyName);
    setPayeeLast4(p.maskedReference.replace(/\D/g, '').slice(-4));
    setPayeeDueDate(p.nextDueDate);
    setPayeeFormError('');
    setShowAddPayee(true);
  };

  const handleSavePayee = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = payeeLast4.replace(/\D/g, '');
    if (!payeeCompany.trim()) {
      setPayeeFormError('Enter a payee company or display name.');
      return;
    }
    if (digits.length !== 4) {
      setPayeeFormError('Enter a 4-digit reference suffix.');
      return;
    }

    const maskedRef = `••••${digits}`;
    if (editingPayee) {
      updatePayee(editingPayee.id, {
        companyName: payeeCompany.trim(),
        maskedReference: maskedRef,
        nextDueDate: payeeDueDate,
      });
    } else {
      addPayee({
        companyName: payeeCompany.trim(),
        maskedReference: maskedRef,
        nextDueDate: payeeDueDate,
        status: 'Active',
      });
    }
    setShowAddPayee(false);
    setEditingPayee(null);
  };

  const handleSchedulePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (isProcessing) return;

    const next: Record<string, string> = {};
    const trimmed = amountStr.trim();
    const num = Number(trimmed);
    const payee = payees.find((p) => p.id === selectedPayeeId);
    const fromAcc = userAccounts.find((a) => a.id === fromAccountId);

    if (!payee) next.payee = 'Select a payee.';
    if (!fromAcc) next.fromAccount = 'Select a funding account.';
    if (!trimmed || !/^\d+(\.\d{1,2})?$/.test(trimmed) || !Number.isFinite(num) || num <= 0) {
      next.amount = 'Enter a valid positive amount (e.g. 25.00).';
    } else if (fromAcc && num > fromAcc.availableBalance) {
      next.amount = `Amount cannot exceed available balance (${formatCurrency(
        fromAcc.availableBalance
      )}).`;
    }
    if (!payDate) next.payDate = 'Select a payment date.';

    setPayErrors(next);
    if (Object.keys(next).length > 0 || !payee || !fromAcc) return;

    setPaymentError(false);
    setIsProcessing(true);

    timerRef.current = window.setTimeout(() => {
      setIsProcessing(false);
      setPaymentError(true);
    }, PROCESSING_DELAY_MS);
  };

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transfer & Pay', to: '/dashboard/transfers' },
            { label: 'Bill Pay' },
          ]}
        />
        <PageTitle
          title="Bill Pay & Payees"
          subtitle="Manage saved bill payees and submit payment requests."
          action={<PrimaryButton onClick={openAddPayee}>Add payee</PrimaryButton>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Payee List */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-[17px] font-semibold text-[#252525]">Saved Payees</h2>

          {showAddPayee && (
            <form
              onSubmit={handleSavePayee}
              className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 space-y-3"
              noValidate
            >
              <h3 className="text-[16px] font-semibold text-[#252525]">
                {editingPayee ? 'Edit Payee' : 'Add Payee'}
              </h3>
              {payeeFormError && <AlertMessage tone="error">{payeeFormError}</AlertMessage>}
              <FormField id="bp-company" label="Company / Display Name" required>
                <TextInput
                  id="bp-company"
                  value={payeeCompany}
                  onChange={(e) => setPayeeCompany(e.target.value)}
                  placeholder="e.g. Valley Water Co."
                />
              </FormField>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FormField
                  id="bp-last4"
                  label="Reference Last 4 Digits"
                  hint="4 digits only"
                  required
                >
                  <TextInput
                    id="bp-last4"
                    maxLength={4}
                    value={payeeLast4}
                    onChange={(e) => setPayeeLast4(e.target.value)}
                    placeholder="1234"
                  />
                </FormField>
                <FormField id="bp-due" label="Next Due Date">
                  <TextInput
                    id="bp-due"
                    type="date"
                    value={payeeDueDate}
                    onChange={(e) => setPayeeDueDate(e.target.value)}
                  />
                </FormField>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <PrimaryButton type="submit">
                  {editingPayee ? 'Save Payee' : 'Add Payee'}
                </PrimaryButton>
                <SecondaryButton onClick={() => setShowAddPayee(false)}>
                  Cancel
                </SecondaryButton>
              </div>
            </form>
          )}

          {payees.length === 0 ? (
            <EmptyState
              title="No saved payees"
              description="Add a payee to prepare a bill payment."
              actionLabel="Add payee"
              onAction={openAddPayee}
            />
          ) : (
            <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
              {payees.map((payee) => (
                <div
                  key={payee.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-[#252525] text-[15px]">
                      {payee.companyName}
                    </div>
                    <div className="text-[12px] text-[#5F6368] mt-0.5 flex flex-wrap gap-x-2">
                      <span>Ref: {payee.maskedReference}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Due: {formatShortDate(payee.nextDueDate)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <StatusText status={payee.status} />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <SecondaryButton
                      onClick={() => {
                        setSelectedPayeeId(payee.id);
                        setPaymentError(false);
                      }}
                    >
                      Select payee
                    </SecondaryButton>
                    <SecondaryButton onClick={() => openEditPayee(payee)}>
                      Edit
                    </SecondaryButton>
                    <SecondaryButton onClick={() => setRemoveTarget(payee)}>
                      Remove
                    </SecondaryButton>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment Form */}
        <div className="lg:col-span-5 bg-white border border-[#D9D9D6] rounded-[4px] p-5">
          <h2 className="text-[17px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
            Schedule Payment
          </h2>

          <form onSubmit={handleSchedulePayment} className="mt-4" noValidate>
            <FormField id="pay-payee" label="Payee" error={payErrors.payee} required>
              <SelectInput
                id="pay-payee"
                value={selectedPayeeId}
                disabled={isProcessing}
                onChange={(e) => {
                  setSelectedPayeeId(e.target.value);
                  setPaymentError(false);
                }}
                hasError={Boolean(payErrors.payee)}
              >
                {payees.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.companyName} ({p.maskedReference})
                  </option>
                ))}
              </SelectInput>
            </FormField>

            <FormField
              id="pay-from"
              label="From account"
              error={payErrors.fromAccount}
              required
            >
              <SelectInput
                id="pay-from"
                value={fromAccountId}
                disabled={isProcessing}
                onChange={(e) => {
                  setFromAccountId(e.target.value);
                  setPaymentError(false);
                }}
                hasError={Boolean(payErrors.fromAccount)}
              >
                {userAccounts.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.nickname} ({a.maskedNumber}) — {formatCurrency(a.availableBalance)}
                  </option>
                ))}
              </SelectInput>
            </FormField>

            <FormField id="pay-amount" label="Amount (USD)" error={payErrors.amount} required>
              <TextInput
                id="pay-amount"
                type="number"
                step="0.01"
                min="0.01"
                disabled={isProcessing}
                value={amountStr}
                onChange={(e) => {
                  setAmountStr(e.target.value);
                  setPaymentError(false);
                }}
                hasError={Boolean(payErrors.amount)}
                placeholder="0.00"
              />
            </FormField>

            <FormField id="pay-date" label="Payment Date" error={payErrors.payDate} required>
              <TextInput
                id="pay-date"
                type="date"
                disabled={isProcessing}
                value={payDate}
                onChange={(e) => {
                  setPayDate(e.target.value);
                  setPaymentError(false);
                }}
                hasError={Boolean(payErrors.payDate)}
              />
            </FormField>

            <FormField id="pay-memo" label="Memo (optional)">
              <TextInput
                id="pay-memo"
                disabled={isProcessing}
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
                placeholder="Optional reference note"
              />
            </FormField>

            {paymentError && (
              <div className="mb-4">
                <AlertMessage tone="error" title={TRANSFER_FAILURE_TITLE}>
                  {TRANSFER_FAILURE_MESSAGE}
                </AlertMessage>
              </div>
            )}

            <PrimaryButton
              type="submit"
              fullWidth
              loading={isProcessing}
              disabled={payees.length === 0}
            >
              Submit Payment
            </PrimaryButton>
          </form>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(removeTarget)}
        title="Remove Payee?"
        description={`Remove "${removeTarget?.companyName}" from your saved payee list?`}
        confirmLabel="Remove Payee"
        onCancel={() => setRemoveTarget(null)}
        onConfirm={() => {
          if (removeTarget) {
            removePayee(removeTarget.id);
            if (selectedPayeeId === removeTarget.id) {
              setSelectedPayeeId('');
            }
          }
          setRemoveTarget(null);
        }}
      />
    </div>
  );
}

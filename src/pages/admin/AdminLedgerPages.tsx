import React, { useState } from 'react';
import { useBankStore } from '../../services/bankStore';
import { TransactionRecord, TransferRecord, TransferReviewStatus } from '../../types/banking';
import {
  AlertMessage,
  Breadcrumbs,
  ConfirmDialog,
  EmptyState,
  FilterBar,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  SecondaryButton,
  SelectInput,
  TextInput,
} from '../../components/ui/FormControls';
import {
  formatCurrency,
  formatShortDate,
  formatSignedCurrency,
} from '../../utils/formatters';

export function AdminTransactionsPage() {
  const { transactions, customers } = useBankStore();
  const customerLookup = Object.fromEntries(
    customers.map((c) => [c.id, c.displayName])
  );

  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [custFilter, setCustFilter] = useState('All');
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);

  const filtered = transactions.filter((tx) => {
    if (dateFilter && tx.date !== dateFilter) return false;
    if (statusFilter !== 'All' && tx.status !== statusFilter) return false;
    if (typeFilter !== 'All' && tx.type !== typeFilter) return false;
    if (custFilter !== 'All' && tx.customerId !== custFilter) return false;
    return true;
  });

  const reset = () => {
    setDateFilter('');
    setStatusFilter('All');
    setTypeFilter('All');
    setCustFilter('All');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Transactions' }]}
        />
        <PageTitle
          title="Transactions Ledger"
          subtitle="Searchable read-only transaction ledger."
        />
      </div>

      <FilterBar onReset={reset}>
        <FormField id="adm-tx-date" label="Date">
          <TextInput
            id="adm-tx-date"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </FormField>
        <FormField id="adm-tx-status" label="Status">
          <SelectInput
            id="adm-tx-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Posted">Posted</option>
            <option value="Pending">Pending</option>
          </SelectInput>
        </FormField>
        <FormField id="adm-tx-type" label="Type">
          <SelectInput
            id="adm-tx-type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="All">All types</option>
            <option value="Credit">Credit</option>
            <option value="Debit">Debit</option>
          </SelectInput>
        </FormField>
        <FormField id="adm-tx-cust" label="Customer">
          <SelectInput
            id="adm-tx-cust"
            value={custFilter}
            onChange={(e) => setCustFilter(e.target.value)}
          >
            <option value="All">All customers</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} ({c.displayName})
              </option>
            ))}
          </SelectInput>
        </FormField>
      </FilterBar>

      {selectedTx && (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D9D9D6]">
            <h2 className="text-[16px] font-semibold text-[#252525]">
              Transaction Detail — {selectedTx.referenceId}
            </h2>
            <SecondaryButton onClick={() => setSelectedTx(null)}>Close</SecondaryButton>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[13px]">
            <div>
              <span className="text-[#5F6368]">Date/Time: </span>
              <span className="font-semibold tabular-nums">{selectedTx.dateTime}</span>
            </div>
            <div>
              <span className="text-[#5F6368]">Customer: </span>
              <span className="font-semibold">
                {customerLookup[selectedTx.customerId] || selectedTx.customerId}
              </span>
            </div>
            <div>
              <span className="text-[#5F6368]">Amount: </span>
              <span className="font-semibold tabular-nums">
                {formatSignedCurrency(selectedTx.amount, selectedTx.type)}
              </span>
            </div>
          </div>
          <div className="text-[13px] text-[#5F6368]">
            Description: <span className="text-[#252525]">{selectedTx.description}</span> ·
            Category: {selectedTx.category}
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching transactions"
          description="Reset filters to view all transactions."
          actionLabel="Reset filters"
          onAction={reset}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Date/time</th>
                  <th className="py-2.5 px-4">Reference</th>
                  <th className="py-2.5 px-4">Customer</th>
                  <th className="py-2.5 px-4">Type</th>
                  <th className="py-2.5 px-4 text-right">Amount</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Inspect</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                  >
                    <td className="py-3 px-4 tabular-nums text-[#5F6368] whitespace-nowrap">
                      {tx.dateTime}
                    </td>
                    <td className="py-3 px-4 tabular-nums font-semibold">{tx.referenceId}</td>
                    <td className="py-3 px-4">
                      {customerLookup[tx.customerId] || tx.customerId}
                    </td>
                    <td className="py-3 px-4">{tx.type}</td>
                    <td className="py-3 px-4 text-right tabular-nums font-semibold whitespace-nowrap">
                      {formatSignedCurrency(tx.amount, tx.type)}
                    </td>
                    <td className="py-3 px-4">
                      <StatusText status={tx.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <SecondaryButton onClick={() => setSelectedTx(tx)}>
                        View
                      </SecondaryButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#D9D9D6]">
            {filtered.map((tx) => (
              <div key={tx.id} className="p-4 space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="font-semibold text-[#252525] tabular-nums">
                    {tx.referenceId}
                  </span>
                  <span className="font-semibold tabular-nums">
                    {formatSignedCurrency(tx.amount, tx.type)}
                  </span>
                </div>
                <div className="text-[12px] text-[#5F6368]">
                  {tx.dateTime} · {customerLookup[tx.customerId] || tx.customerId}
                </div>
                <div className="flex justify-between items-center">
                  <StatusText status={tx.status} />
                  <SecondaryButton onClick={() => setSelectedTx(tx)}>
                    View
                  </SecondaryButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminTransfersPage() {
  const { transfers, reviewTransferAdmin } = useBankStore();
  const [target, setTarget] = useState<{
    transfer: TransferRecord;
    nextStatus: TransferReviewStatus;
  } | null>(null);
  const [reason, setReason] = useState('');
  const [notice, setNotice] = useState('');

  const handleConfirm = () => {
    if (!target) return;
    reviewTransferAdmin(
      target.transfer.id,
      target.nextStatus,
      reason.trim() || `Marked ${target.nextStatus} by admin`
    );
    setNotice(
      `Transfer ${target.transfer.referenceId} marked "${target.nextStatus}" and recorded in the audit log.`
    );
    setTarget(null);
    setReason('');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Transfers' }]}
        />
        <PageTitle
          title="Transfer Records"
          subtitle="Review transfer records and mark them as Reviewed or Flagged."
        />
      </div>

      {notice && <AlertMessage tone="success">{notice}</AlertMessage>}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                <th className="py-2.5 px-4">Date</th>
                <th className="py-2.5 px-4">Reference</th>
                <th className="py-2.5 px-4">Kind</th>
                <th className="py-2.5 px-4">Route</th>
                <th className="py-2.5 px-4 text-right">Amount</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Review</th>
              </tr>
            </thead>
            <tbody>
              {transfers.map((trf) => (
                <tr
                  key={trf.id}
                  className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                >
                  <td className="py-3 px-4 tabular-nums text-[#5F6368]">
                    {formatShortDate(trf.date)}
                  </td>
                  <td className="py-3 px-4 font-semibold tabular-nums">{trf.referenceId}</td>
                  <td className="py-3 px-4 text-[#5F6368]">{trf.kind}</td>
                  <td className="py-3 px-4 text-[#252525]">
                    {trf.fromAccountLabel} → {trf.toAccountLabel}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums font-semibold">
                    {formatCurrency(trf.amount)}
                  </td>
                  <td className="py-3 px-4">
                    <StatusText status={trf.status} />
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex gap-2">
                      <SecondaryButton
                        onClick={() =>
                          setTarget({ transfer: trf, nextStatus: 'Reviewed' })
                        }
                      >
                        Mark Reviewed
                      </SecondaryButton>
                      <SecondaryButton
                        onClick={() =>
                          setTarget({ transfer: trf, nextStatus: 'Flagged' })
                        }
                      >
                        Flag
                      </SecondaryButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden divide-y divide-[#D9D9D6]">
          {transfers.map((trf) => (
            <div key={trf.id} className="p-4 space-y-2">
              <div className="flex justify-between gap-2">
                <span className="font-semibold tabular-nums">{trf.referenceId}</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(trf.amount)}
                </span>
              </div>
              <div className="text-[12px] text-[#5F6368]">
                {trf.fromAccountLabel} → {trf.toAccountLabel}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusText status={trf.status} />
                <div className="flex gap-2">
                  <SecondaryButton
                    onClick={() =>
                      setTarget({ transfer: trf, nextStatus: 'Reviewed' })
                    }
                  >
                    Mark Reviewed
                  </SecondaryButton>
                  <SecondaryButton
                    onClick={() =>
                      setTarget({ transfer: trf, nextStatus: 'Flagged' })
                    }
                  >
                    Flag
                  </SecondaryButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(target)}
        title={`Mark Transfer as ${target?.nextStatus}?`}
        description={`This updates record ${target?.transfer.referenceId} and logs actor, timestamp, and reason to the audit log.`}
        confirmLabel={`Confirm ${target?.nextStatus}`}
        onCancel={() => {
          setTarget(null);
          setReason('');
        }}
        onConfirm={handleConfirm}
      >
        <FormField id="adm-trf-reason" label="Audit reason" required>
          <TextInput
            id="adm-trf-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter review or flag reason"
          />
        </FormField>
      </ConfirmDialog>
    </div>
  );
}

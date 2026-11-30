import React, { useState } from 'react';
import { useBankStore } from '../../services/bankStore';
import {
  AlertMessage,
  Breadcrumbs,
  ConfirmDialog,
  EmptyState,
  FilterBar,
  PageTitle,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SelectInput,
  TextInput,
} from '../../components/ui/FormControls';

export function AdminAuditLogsPage() {
  const { auditLogs } = useBankStore();
  const [actionFilter, setActionFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');

  const actionTypes = ['All', ...Array.from(new Set(auditLogs.map((l) => l.action)))];

  const filtered = auditLogs.filter((entry) => {
    if (actionFilter !== 'All' && entry.action !== actionFilter) return false;
    if (dateFilter && !entry.timestamp.startsWith(dateFilter)) return false;
    return true;
  });

  const reset = () => {
    setActionFilter('All');
    setDateFilter('');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Audit Log' }]}
        />
        <PageTitle
          title="Audit Log"
          subtitle="Append-only session log of administrative actions."
        />
      </div>

      <FilterBar onReset={reset}>
        <div className="sm:col-span-2">
          <FormField id="aud-action" label="Filter by action">
            <SelectInput
              id="aud-action"
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
            >
              {actionTypes.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </SelectInput>
          </FormField>
        </div>
        <FormField id="aud-date" label="Filter by date">
          <TextInput
            id="aud-date"
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </FormField>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching audit entries"
          description="Clear filters to inspect the session audit log."
          actionLabel="Reset filters"
          onAction={reset}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Actor</th>
                  <th className="py-2.5 px-4">Action</th>
                  <th className="py-2.5 px-4">Record reference</th>
                  <th className="py-2.5 px-4">Reason</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                  >
                    <td className="py-3 px-4 tabular-nums text-[#5F6368] whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-3 px-4 text-[#252525]">{log.actor}</td>
                    <td className="py-3 px-4 font-semibold text-[#252525]">{log.action}</td>
                    <td className="py-3 px-4 tabular-nums text-[#5F6368]">
                      {log.recordReference}
                    </td>
                    <td className="py-3 px-4 text-[#5F6368]">{log.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#D9D9D6]">
            {filtered.map((log) => (
              <div key={log.id} className="p-4 text-[13px] space-y-1">
                <div className="font-semibold text-[#252525]">
                  {log.action} ({log.recordReference})
                </div>
                <div className="text-[#5F6368] tabular-nums">
                  {log.timestamp} · {log.actor}
                </div>
                <div className="text-[#5F6368]">Reason: {log.reason}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminSettingsPage() {
  const { resetAllDemoData } = useBankStore();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="space-y-5 max-w-[680px]">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Settings' }]}
        />
        <PageTitle
          title="Admin Settings"
          subtitle="Environment controls for the WELLS FARGO BANK workspace."
        />
      </div>

      {resetDone && (
        <AlertMessage tone="success" title="Session Data Reset">
          All accounts, balances, transfers, cards, disputes, and applications have been restored
          to initial defaults.
        </AlertMessage>
      )}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
        <div className="p-5 flex justify-between items-center gap-4">
          <div>
            <div className="text-[12px] text-[#5F6368]">Environment</div>
            <div className="text-[15px] font-semibold text-[#252525] mt-0.5">
              WELLS FARGO BANK Online Banking
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div>
            <h2 className="text-[16px] font-semibold text-[#252525]">
              Reset Session Data
            </h2>
            <p className="text-[14px] text-[#5F6368] mt-1">
              Restores all balances, transactions, transfers, payees, card lock states,
              applications, and disputes back to their initial session defaults.
            </p>
          </div>
          <PrimaryButton onClick={() => setConfirmOpen(true)}>
            Reset Session Data
          </PrimaryButton>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset Session Data?"
        description="This action resets all records in this browser session back to initial defaults."
        confirmLabel="Confirm Reset"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          resetAllDemoData();
          setConfirmOpen(false);
          setResetDone(true);
        }}
      />
    </div>
  );
}

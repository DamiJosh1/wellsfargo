import React from 'react';
import { Link } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { PageTitle, StatusText } from '../../components/ui/FeedbackAndData';
import { TextLink } from '../../components/ui/FormControls';

export default function AdminOverviewPage() {
  const { customers, accounts, transactions, disputes, tickets, auditLogs } =
    useBankStore();

  const openSupportCases =
    disputes.filter((d) => d.status !== 'Resolved').length + tickets.length;

  const summaryMetrics = [
    {
      label: 'Customers',
      value: customers.length,
      to: '/admin/customers',
      note: 'Active profiles',
    },
    {
      label: 'Accounts',
      value: accounts.length,
      to: '/admin/accounts',
      note: 'Checking & savings',
    },
    {
      label: 'Transactions',
      value: transactions.length,
      to: '/admin/transactions',
      note: 'Ledger entries',
    },
    {
      label: 'Open Cases',
      value: openSupportCases,
      to: '/admin/disputes',
      note: 'Disputes & inquiries',
    },
  ];

  return (
    <div className="space-y-6">
      <PageTitle
        title="Admin Operational Overview"
        subtitle="Operational summary across customers, accounts, transactions, and review queues."
      />

      {/* Small Summary Figures */}
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D9D9D6]">
        {summaryMetrics.map((m) => (
          <Link
            key={m.label}
            to={m.to}
            className="p-4 hover:bg-[#F5F5F3] transition-colors block"
          >
            <div className="text-[12px] font-semibold text-[#5F6368]">{m.label}</div>
            <div className="text-[22px] font-semibold text-[#252525] tabular-nums mt-1">
              {m.value}
            </div>
            <div className="text-[11px] text-[#5F6368] mt-1">{m.note}</div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] px-5 py-3.5 flex flex-wrap items-center gap-5 text-[14px]">
        <span className="font-semibold text-[#252525]">Quick links:</span>
        <TextLink to="/admin/customers">Customers</TextLink>
        <TextLink to="/admin/transactions">Transactions</TextLink>
        <TextLink to="/admin/disputes">Disputes & Support</TextLink>
        <TextLink to="/admin/audit-logs">Audit Log</TextLink>
      </div>

      {/* Recent Activity Table */}
      <section aria-labelledby="admin-recent-activity">
        <div className="flex items-center justify-between mb-2">
          <h2
            id="admin-recent-activity"
            className="text-[17px] font-semibold text-[#252525]"
          >
            Recent Activity
          </h2>
          <TextLink to="/admin/audit-logs" className="text-[13px]">
            View full audit log
          </TextLink>
        </div>

        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Timestamp</th>
                  <th className="py-2.5 px-4">Event</th>
                  <th className="py-2.5 px-4">Actor</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.slice(0, 6).map((log) => (
                  <tr
                    key={log.id}
                    className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                  >
                    <td className="py-3 px-4 tabular-nums text-[#5F6368] whitespace-nowrap">
                      {log.timestamp}
                    </td>
                    <td className="py-3 px-4 text-[#252525]">
                      <span className="font-semibold">{log.action}</span>{' '}
                      <span className="text-[#5F6368]">({log.recordReference})</span>
                    </td>
                    <td className="py-3 px-4 text-[#5F6368]">{log.actor}</td>
                    <td className="py-3 px-4">
                      <StatusText status="Recorded" tone="neutral" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sm:hidden divide-y divide-[#D9D9D6]">
            {auditLogs.slice(0, 6).map((log) => (
              <div key={log.id} className="p-4 text-[13px] space-y-1">
                <div className="font-semibold text-[#252525]">
                  {log.action} ({log.recordReference})
                </div>
                <div className="text-[#5F6368] tabular-nums">
                  {log.timestamp} · {log.actor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

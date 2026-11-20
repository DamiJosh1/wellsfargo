import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  Breadcrumbs,
  EmptyState,
  FilterBar,
  PageTitle,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  SecondaryButton,
  SelectInput,
} from '../../components/ui/FormControls';
import { downloadDemoStatementPdf, formatShortDate } from '../../utils/formatters';

export default function StatementsPage({ mode }: { mode: 'statements' | 'documents' }) {
  const { sessionUser, accounts, statements } = useBankStore();
  const [searchParams] = useSearchParams();

  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);

  const [accountFilter, setAccountFilter] = useState(
    searchParams.get('account') || 'All'
  );
  const [yearFilter, setYearFilter] = useState('All');

  const years = ['All', ...Array.from(new Set(statements.map((s) => s.year)))];

  const filtered = statements.filter((doc) => {
    if (accountFilter !== 'All' && doc.accountId !== accountFilter) return false;
    if (yearFilter !== 'All' && doc.year !== yearFilter) return false;
    return true;
  });

  const resetFilters = () => {
    setAccountFilter('All');
    setYearFilter('All');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: mode === 'statements' ? 'Statements' : 'Documents' },
          ]}
        />
        <PageTitle
          title={
            mode === 'statements'
              ? 'Statements & Documents'
              : 'Account Documents'
          }
          subtitle="Review and download statement documents for your accounts."
        />
      </div>

      <FilterBar onReset={resetFilters}>
        <FormField id="stmt-account" label="Account">
          <SelectInput
            id="stmt-account"
            value={accountFilter}
            onChange={(e) => setAccountFilter(e.target.value)}
          >
            <option value="All">All accounts</option>
            {userAccounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nickname} ({a.maskedNumber})
              </option>
            ))}
          </SelectInput>
        </FormField>

        <FormField id="stmt-year" label="Year">
          <SelectInput
            id="stmt-year"
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y === 'All' ? 'All years' : y}
              </option>
            ))}
          </SelectInput>
        </FormField>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching documents"
          description="No statements match the selected account and year filters."
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Document</th>
                  <th className="py-2.5 px-4">Account</th>
                  <th className="py-2.5 px-4">Period</th>
                  <th className="py-2.5 px-4">Date available</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((doc) => (
                  <tr
                    key={doc.id}
                    className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                  >
                    <td className="py-3 px-4 font-semibold text-[#252525]">
                      {doc.documentName}
                    </td>
                    <td className="py-3 px-4 text-[#5F6368]">{doc.accountLabel}</td>
                    <td className="py-3 px-4 text-[#5F6368] tabular-nums">{doc.period}</td>
                    <td className="py-3 px-4 text-[#5F6368] tabular-nums">
                      {formatShortDate(doc.dateAvailable)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <SecondaryButton
                        onClick={() =>
                          downloadDemoStatementPdf({
                            documentName: doc.documentName,
                            accountLabel: doc.accountLabel,
                            period: doc.period,
                            dateAvailable: doc.dateAvailable,
                          })
                        }
                      >
                        Download PDF
                      </SecondaryButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#D9D9D6]">
            {filtered.map((doc) => (
              <div key={doc.id} className="p-4 space-y-2">
                <div className="font-semibold text-[#252525] text-[14px]">
                  {doc.documentName}
                </div>
                <div className="text-[12px] text-[#5F6368]">
                  {doc.accountLabel} · {doc.period}
                </div>
                <div className="text-[12px] text-[#5F6368] tabular-nums">
                  Available: {formatShortDate(doc.dateAvailable)}
                </div>
                <SecondaryButton
                  fullWidth
                  onClick={() =>
                    downloadDemoStatementPdf({
                      documentName: doc.documentName,
                      accountLabel: doc.accountLabel,
                      period: doc.period,
                      dateAvailable: doc.dateAvailable,
                    })
                  }
                >
                  Download PDF
                </SecondaryButton>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

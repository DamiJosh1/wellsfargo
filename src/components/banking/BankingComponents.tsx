import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { BankAccount, TransactionRecord } from '../../types/banking';
import { useBankStore } from '../../services/bankStore';
import {
  formatCurrency,
  formatShortDate,
  formatSignedCurrency,
} from '../../utils/formatters';
import { StatusText } from '../ui/FeedbackAndData';

export function BalanceEyeButton({
  hidden,
  onToggle,
  label,
}: {
  hidden: boolean;
  onToggle: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label || (hidden ? 'Show balance' : 'Hide balance')}
      aria-pressed={hidden}
      title={hidden ? 'Show balance' : 'Hide balance'}
      className="inline-flex items-center justify-center w-7 h-7 rounded-[3px] text-[#5F6368] hover:text-[#252525] hover:bg-[#F0F0ED] transition-colors cursor-pointer shrink-0"
    >
      {hidden ? (
        <EyeOff className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Eye className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}

export function BalanceSummary({
  accounts,
  label = 'Total Available Balances',
}: {
  accounts: BankAccount[];
  label?: string;
}) {
  const { balancesHidden, toggleBalancesHidden } = useBankStore();
  const totalAvailable = accounts.reduce((sum, a) => sum + a.availableBalance, 0);
  const totalCurrent = accounts.reduce((sum, a) => sum + a.currentBalance, 0);

  return (
    <div className="bg-white border border-[#D9D9D6] rounded-[4px] px-5 py-4 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <div className="text-[12px] text-[#5F6368]">{label}</div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="text-[22px] font-semibold text-[#252525] tabular-nums">
            {balancesHidden ? '$••••••' : formatCurrency(totalAvailable)}
          </div>
          <BalanceEyeButton
            hidden={balancesHidden}
            onToggle={toggleBalancesHidden}
            label={balancesHidden ? 'Show total balances' : 'Hide total balances'}
          />
        </div>
      </div>
      <div className="sm:text-right">
        <div className="text-[12px] text-[#5F6368]">Total Current Balance</div>
        <div className="text-[16px] font-semibold text-[#252525] tabular-nums mt-0.5">
          {balancesHidden ? '$••••••' : formatCurrency(totalCurrent)}
        </div>
      </div>
    </div>
  );
}

export function AccountRow({
  account,
  showActions = true,
}: {
  account: BankAccount;
  showActions?: boolean;
}) {
  const { balancesHidden, toggleBalancesHidden } = useBankStore();

  return (
    <div className="py-4 px-4 sm:px-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b border-[#D9D9D6] last:border-b-0 bg-white">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <Link
            to={`/dashboard/accounts/${account.id}`}
            className="text-[16px] font-semibold text-[#B21F2D] hover:text-[#8F1824] hover:underline"
          >
            {account.nickname}
          </Link>
          <span className="text-[13px] text-[#5F6368]">{account.maskedNumber}</span>
        </div>
        <div className="text-[12px] text-[#5F6368] mt-1 flex flex-wrap items-center gap-x-2">
          <span>{account.type}</span>
          <span aria-hidden="true">·</span>
          <StatusText status={account.status} />
        </div>
      </div>

      <div className="flex flex-wrap items-end sm:items-center justify-between md:justify-end gap-6">
        <div className="md:text-right">
          <div className="text-[12px] text-[#5F6368]">Available balance</div>
          <div className="flex items-center md:justify-end gap-1">
            <div className="text-[16px] font-semibold text-[#252525] tabular-nums">
              {balancesHidden ? '$••••••' : formatCurrency(account.availableBalance)}
            </div>
            <BalanceEyeButton
              hidden={balancesHidden}
              onToggle={toggleBalancesHidden}
              label={
                balancesHidden
                  ? `Show ${account.nickname} balance`
                  : `Hide ${account.nickname} balance`
              }
            />
          </div>
        </div>
        <div className="md:text-right">
          <div className="text-[12px] text-[#5F6368]">Current balance</div>
          <div className="text-[14px] text-[#252525] tabular-nums">
            {balancesHidden ? '$••••••' : formatCurrency(account.currentBalance)}
          </div>
        </div>
        {showActions && (
          <div className="shrink-0">
            <Link
              to={`/dashboard/accounts/${account.id}`}
              className="text-[14px] font-semibold text-[#B21F2D] hover:text-[#8F1824] hover:underline whitespace-nowrap"
            >
              View details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function TransactionTable({
  transactions,
  accountLookup,
  showRunningBalance = false,
  showAccountColumn = true,
}: {
  transactions: TransactionRecord[];
  accountLookup?: Record<string, string>;
  showRunningBalance?: boolean;
  showAccountColumn?: boolean;
}) {
  if (transactions.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
              <th className="py-2.5 px-4">Date</th>
              <th className="py-2.5 px-4">Description</th>
              <th className="py-2.5 px-4">Type</th>
              {showAccountColumn && <th className="py-2.5 px-4">Account</th>}
              <th className="py-2.5 px-4 text-right">Amount</th>
              {showRunningBalance && (
                <th className="py-2.5 px-4 text-right">Running Balance</th>
              )}
              <th className="py-2.5 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                className="border-b border-[#D9D9D6] last:border-b-0 hover:bg-[#F5F5F3]/60 text-[14px]"
              >
                <td className="py-3 px-4 tabular-nums text-[#5F6368] whitespace-nowrap">
                  {formatShortDate(tx.date)}
                </td>
                <td className="py-3 px-4">
                  <Link
                    to={`/dashboard/transactions/${tx.id}`}
                    className="text-[#252525] font-semibold hover:text-[#B21F2D] hover:underline"
                  >
                    {tx.description}
                  </Link>
                  <div className="text-[12px] text-[#5F6368]">{tx.category}</div>
                </td>
                <td className="py-3 px-4 text-[#252525] whitespace-nowrap">
                  {tx.type === 'Credit' ? 'Credit (In)' : 'Debit (Out)'}
                </td>
                {showAccountColumn && (
                  <td className="py-3 px-4 text-[#5F6368]">
                    {accountLookup?.[tx.accountId] || tx.accountId}
                  </td>
                )}
                <td
                  className={`py-3 px-4 text-right tabular-nums font-semibold whitespace-nowrap ${
                    tx.type === 'Credit' ? 'text-[#237A45]' : 'text-[#252525]'
                  }`}
                >
                  {formatSignedCurrency(tx.amount, tx.type)}
                </td>
                {showRunningBalance && (
                  <td className="py-3 px-4 text-right tabular-nums text-[#5F6368] whitespace-nowrap">
                    {formatCurrency(tx.runningBalance)}
                  </td>
                )}
                <td className="py-3 px-4 whitespace-nowrap">
                  <StatusText status={tx.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Rows */}
      <div className="md:hidden divide-y divide-[#D9D9D6]">
        {transactions.map((tx) => (
          <div key={tx.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  to={`/dashboard/transactions/${tx.id}`}
                  className="text-[14px] font-semibold text-[#252525] hover:text-[#B21F2D] underline"
                >
                  {tx.description}
                </Link>
                <div className="text-[12px] text-[#5F6368] mt-0.5 tabular-nums">
                  {formatShortDate(tx.date)} · {tx.type === 'Credit' ? 'Credit (In)' : 'Debit (Out)'}
                </div>
                {showAccountColumn && (
                  <div className="text-[12px] text-[#5F6368] mt-0.5">
                    {accountLookup?.[tx.accountId] || tx.accountId}
                  </div>
                )}
              </div>
              <div className="text-right shrink-0">
                <div
                  className={`text-[14px] font-semibold tabular-nums ${
                    tx.type === 'Credit' ? 'text-[#237A45]' : 'text-[#252525]'
                  }`}
                >
                  {formatSignedCurrency(tx.amount, tx.type)}
                </div>
                <div className="mt-0.5">
                  <StatusText status={tx.status} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

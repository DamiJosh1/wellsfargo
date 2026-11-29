import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  AccountRow,
  BalanceEyeButton,
  BalanceSummary,
  TransactionTable,
} from '../../components/banking/BankingComponents';
import {
  Breadcrumbs,
  EmptyState,
  FilterBar,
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
import { formatCurrency } from '../../utils/formatters';

export function AccountsListPage() {
  const { sessionUser, accounts } = useBankStore();
  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Accounts' },
        ]}
      />
      <PageTitle
        title="Accounts"
        subtitle="Checking and savings accounts linked to your online profile."
        action={
          <Link to="/dashboard/transfers/internal">
            <PrimaryButton>Transfer Funds</PrimaryButton>
          </Link>
        }
      />

      <BalanceSummary accounts={userAccounts} />

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <div className="px-5 py-3 bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
          Deposit Accounts
        </div>
        {userAccounts.map((account) => (
          <AccountRow key={account.id} account={account} />
        ))}
      </div>
    </div>
  );
}

export function AccountDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { accounts, transactions, balancesHidden, toggleBalancesHidden } =
    useBankStore();

  const account = accounts.find((a) => a.id === id);

  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [txType, setTxType] = useState<'All' | 'Credit' | 'Debit'>('All');

  if (!account) {
    return (
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Accounts', to: '/dashboard/accounts' },
            { label: 'Not Found' },
          ]}
        />
        <EmptyState
          title="Account Not Found"
          description="The requested account identifier could not be located."
          actionLabel="Back to Accounts"
          onAction={() => navigate('/dashboard/accounts')}
        />
      </div>
    );
  }

  const accountTx = transactions.filter((tx) => {
    if (tx.accountId !== account.id) return false;
    if (txType !== 'All' && tx.type !== txType) return false;
    if (dateFrom && tx.date < dateFrom) return false;
    if (dateTo && tx.date > dateTo) return false;
    return true;
  });

  const clearFilters = () => {
    setDateFrom('');
    setDateTo('');
    setTxType('All');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Accounts', to: '/dashboard/accounts' },
            { label: `${account.nickname} (${account.maskedNumber})` },
          ]}
        />
        <PageTitle
          title={`${account.nickname} (${account.maskedNumber})`}
          subtitle={account.openedLabel}
        />
      </div>

      {/* Top Account Summary */}
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-[#D9D9D6]">
          <div>
            <div className="text-[12px] text-[#5F6368]">Available Balance</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="text-[22px] font-semibold text-[#252525] tabular-nums">
                {balancesHidden ? '$••••••' : formatCurrency(account.availableBalance)}
              </div>
              <BalanceEyeButton
                hidden={balancesHidden}
                onToggle={toggleBalancesHidden}
                label={balancesHidden ? 'Show account balance' : 'Hide account balance'}
              />
            </div>
          </div>
          <div>
            <div className="text-[12px] text-[#5F6368]">Current Balance</div>
            <div className="text-[18px] font-semibold text-[#252525] tabular-nums mt-0.5">
              {balancesHidden ? '$••••••' : formatCurrency(account.currentBalance)}
            </div>
          </div>
          <div>
            <div className="text-[12px] text-[#5F6368]">Account Status</div>
            <div className="mt-1">
              <StatusText status={account.status} />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4">
          <Link to={`/dashboard/transfers/internal?from=${account.id}`}>
            <PrimaryButton>Transfer</PrimaryButton>
          </Link>
          <Link to={`/dashboard/statements?account=${account.id}`}>
            <SecondaryButton>View statements</SecondaryButton>
          </Link>
          <Link to={`/dashboard/transactions?account=${account.id}`}>
            <SecondaryButton>View all activity</SecondaryButton>
          </Link>
        </div>
      </div>

      {/* Activity Filters */}
      <FilterBar onReset={clearFilters}>
        <FormField id="acct-date-from" label="From date">
          <TextInput
            id="acct-date-from"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </FormField>
        <FormField id="acct-date-to" label="To date">
          <TextInput
            id="acct-date-to"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </FormField>
        <FormField id="acct-tx-type" label="Transaction type">
          <SelectInput
            id="acct-tx-type"
            value={txType}
            onChange={(e) => setTxType(e.target.value as 'All' | 'Credit' | 'Debit')}
          >
            <option value="All">All types</option>
            <option value="Credit">Credit (Incoming)</option>
            <option value="Debit">Debit (Outgoing)</option>
          </SelectInput>
        </FormField>
      </FilterBar>

      {/* Activity Table */}
      <section>
        <h2 className="text-[17px] font-semibold text-[#252525] mb-2">
          Account Activity
        </h2>
        {accountTx.length === 0 ? (
          <EmptyState
            title="No matching activity"
            description="No transactions matched the selected date range or type."
            actionLabel="Clear filters"
            onAction={clearFilters}
          />
        ) : (
          <TransactionTable
            transactions={accountTx}
            showRunningBalance
            showAccountColumn={false}
          />
        )}
      </section>
    </div>
  );
}

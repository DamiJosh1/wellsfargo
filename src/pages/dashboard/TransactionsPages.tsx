import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { TransactionTable } from '../../components/banking/BankingComponents';
import {
  Breadcrumbs,
  EmptyState,
  FilterBar,
  PageTitle,
  Pagination,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SecondaryButton,
  SelectInput,
  TextInput,
} from '../../components/ui/FormControls';
import {
  formatCurrency,
  formatShortDate,
  formatSignedCurrency,
} from '../../utils/formatters';

const PAGE_SIZE = 6;

export function TransactionsListPage() {
  const { sessionUser, accounts, transactions } = useBankStore();
  const [searchParams] = useSearchParams();
  const customerId = sessionUser?.customerId || 'CUST-1042';

  const userAccounts = accounts.filter((a) => a.customerId === customerId);
  const accountLookup = Object.fromEntries(
    userAccounts.map((a) => [a.id, `${a.nickname} (${a.maskedNumber})`])
  );

  // Draft filter inputs
  const initialAccount = searchParams.get('account') || 'All';
  const [draftDateFrom, setDraftDateFrom] = useState('');
  const [draftDateTo, setDraftDateTo] = useState('');
  const [draftAccount, setDraftAccount] = useState(initialAccount);
  const [draftType, setDraftType] = useState('All');
  const [draftStatus, setDraftStatus] = useState('All');

  // Applied filters
  const [applied, setApplied] = useState({
    dateFrom: '',
    dateTo: '',
    account: initialAccount,
    type: 'All',
    status: 'All',
  });

  const [currentPage, setCurrentPage] = useState(1);

  const handleApply = () => {
    setApplied({
      dateFrom: draftDateFrom,
      dateTo: draftDateTo,
      account: draftAccount,
      type: draftType,
      status: draftStatus,
    });
    setCurrentPage(1);
  };

  const handleReset = () => {
    setDraftDateFrom('');
    setDraftDateTo('');
    setDraftAccount('All');
    setDraftType('All');
    setDraftStatus('All');
    setApplied({
      dateFrom: '',
      dateTo: '',
      account: 'All',
      type: 'All',
      status: 'All',
    });
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    return transactions.filter((tx) => {
      if (tx.customerId !== customerId) return false;
      if (applied.account !== 'All' && tx.accountId !== applied.account) return false;
      if (applied.type !== 'All' && tx.type !== applied.type) return false;
      if (applied.status !== 'All' && tx.status !== applied.status) return false;
      if (applied.dateFrom && tx.date < applied.dateFrom) return false;
      if (applied.dateTo && tx.date > applied.dateTo) return false;
      return true;
    });
  }, [transactions, customerId, applied]);

  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Transactions' },
        ]}
      />
      <PageTitle
        title="Transaction History"
        subtitle="Filter and review debit and credit activity across your accounts."
      />

      <FilterBar onApply={handleApply} onReset={handleReset}>
        <FormField id="tx-date-from" label="From date">
          <TextInput
            id="tx-date-from"
            type="date"
            value={draftDateFrom}
            onChange={(e) => setDraftDateFrom(e.target.value)}
          />
        </FormField>
        <FormField id="tx-date-to" label="To date">
          <TextInput
            id="tx-date-to"
            type="date"
            value={draftDateTo}
            onChange={(e) => setDraftDateTo(e.target.value)}
          />
        </FormField>
        <FormField id="tx-account" label="Account">
          <SelectInput
            id="tx-account"
            value={draftAccount}
            onChange={(e) => setDraftAccount(e.target.value)}
          >
            <option value="All">All accounts</option>
            {userAccounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nickname} ({a.maskedNumber})
              </option>
            ))}
          </SelectInput>
        </FormField>
        <div className="grid grid-cols-2 gap-3">
          <FormField id="tx-type" label="Type">
            <SelectInput
              id="tx-type"
              value={draftType}
              onChange={(e) => setDraftType(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Credit">Credit (In)</option>
              <option value="Debit">Debit (Out)</option>
            </SelectInput>
          </FormField>
          <FormField id="tx-status" label="Status">
            <SelectInput
              id="tx-status"
              value={draftStatus}
              onChange={(e) => setDraftStatus(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Posted">Posted</option>
              <option value="Pending">Pending</option>
            </SelectInput>
          </FormField>
        </div>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching transactions"
          description="Adjust or reset your filters to view account activity."
          actionLabel="Reset filters"
          onAction={handleReset}
        />
      ) : (
        <div>
          <TransactionTable
            transactions={paginated}
            accountLookup={accountLookup}
          />
          <Pagination
            currentPage={currentPage}
            totalItems={filtered.length}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
}

export function TransactionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { transactions, accounts } = useBankStore();

  const tx = transactions.find((t) => t.id === id);
  const account = tx ? accounts.find((a) => a.id === tx.accountId) : undefined;

  if (!tx) {
    return (
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transactions', to: '/dashboard/transactions' },
            { label: 'Not Found' },
          ]}
        />
        <EmptyState
          title="Transaction Not Found"
          description="The requested transaction identifier could not be located."
          actionLabel="Back to Transactions"
          onAction={() => navigate('/dashboard/transactions')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-[760px]">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transactions', to: '/dashboard/transactions' },
            { label: tx.referenceId },
          ]}
        />
        <PageTitle
          title={tx.description}
          subtitle={`Transaction detail · ${tx.referenceId}`}
        />
      </div>

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <dl className="divide-y divide-[#D9D9D6] text-[14px]">
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Date & Time</dt>
            <dd className="font-semibold text-[#252525] tabular-nums">
              {formatShortDate(tx.date)} ({tx.dateTime.split(' ')[1] || '00:00'})
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Description</dt>
            <dd className="font-semibold text-[#252525] text-right">{tx.description}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Reference ID</dt>
            <dd className="text-[#252525] tabular-nums">{tx.referenceId}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Account</dt>
            <dd className="text-[#252525]">
              {account ? `${account.nickname} (${account.maskedNumber})` : tx.accountId}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Direction / Category</dt>
            <dd className="text-[#252525]">
              {tx.type === 'Credit' ? 'Credit (Incoming)' : 'Debit (Outgoing)'} · {tx.category}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Amount</dt>
            <dd
              className={`font-semibold tabular-nums ${
                tx.type === 'Credit' ? 'text-[#237A45]' : 'text-[#252525]'
              }`}
            >
              {formatSignedCurrency(tx.amount, tx.type)}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Available Balance After</dt>
            <dd className="text-[#252525] tabular-nums">
              {formatCurrency(tx.runningBalance)}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Status</dt>
            <dd>
              <StatusText status={tx.status} />
            </dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to={`/dashboard/disputes/new?txId=${tx.id}`}>
          <PrimaryButton>Dispute this transaction</PrimaryButton>
        </Link>
        <SecondaryButton onClick={() => window.print()}>Print view</SecondaryButton>
        <Link to="/dashboard/transactions">
          <SecondaryButton>Back to Transactions</SecondaryButton>
        </Link>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { AccountStatus, BankAccount } from '../../types/banking';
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
  TextLink,
} from '../../components/ui/FormControls';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

export function AdminCustomersPage() {
  const { customers, accounts } = useBankStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = customers.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.displayName.toLowerCase().includes(q) ||
      c.maskedEmail.toLowerCase().includes(q);
    const matchesStatus = statusFilter === 'All' || c.demoStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const reset = () => {
    setSearch('');
    setStatusFilter('All');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Customers' }]}
        />
        <PageTitle
          title="Customer Records"
          subtitle="Search and inspect customer profiles."
        />
      </div>

      <FilterBar onReset={reset}>
        <div className="sm:col-span-2">
          <FormField id="adm-cust-search" label="Search by ID, display name, or email">
            <TextInput
              id="adm-cust-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. CUST-1042 or Mikhail"
            />
          </FormField>
        </div>
        <FormField id="adm-cust-status" label="Status">
          <SelectInput
            id="adm-cust-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="In Review">In Review</option>
          </SelectInput>
        </FormField>
      </FilterBar>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching customers"
          description="Reset filters to view all customer records."
          actionLabel="Reset filters"
          onAction={reset}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Customer ID</th>
                  <th className="py-2.5 px-4">Display name</th>
                  <th className="py-2.5 px-4">Masked email</th>
                  <th className="py-2.5 px-4 text-right">Account count</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">View</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const count = accounts.filter((a) => a.customerId === c.id).length;
                  return (
                    <tr
                      key={c.id}
                      className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                    >
                      <td className="py-3 px-4 tabular-nums font-semibold text-[#252525]">
                        {c.id}
                      </td>
                      <td className="py-3 px-4 text-[#252525]">{c.displayName}</td>
                      <td className="py-3 px-4 text-[#5F6368]">{c.maskedEmail}</td>
                      <td className="py-3 px-4 text-right tabular-nums">{count}</td>
                      <td className="py-3 px-4">
                        <StatusText status={c.demoStatus} />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <TextLink to={`/admin/customers/${c.id}`}>View</TextLink>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#D9D9D6]">
            {filtered.map((c) => {
              const count = accounts.filter((a) => a.customerId === c.id).length;
              return (
                <div key={c.id} className="p-4 flex justify-between items-start gap-3">
                  <div>
                    <div className="font-semibold text-[#252525]">
                      {c.displayName} ({c.id})
                    </div>
                    <div className="text-[12px] text-[#5F6368]">
                      {c.maskedEmail} · {count} accounts
                    </div>
                    <div className="mt-1">
                      <StatusText status={c.demoStatus} />
                    </div>
                  </div>
                  <TextLink to={`/admin/customers/${c.id}`}>View</TextLink>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminCustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { customers, accounts } = useBankStore();

  const customer = customers.find((c) => c.id === id);
  if (!customer) {
    return (
      <EmptyState
        title="Customer Not Found"
        description="The requested customer ID could not be found."
        actionLabel="Back to Customers"
        onAction={() => navigate('/admin/customers')}
      />
    );
  }

  const custAccounts = accounts.filter((a) => a.customerId === customer.id);

  return (
    <div className="space-y-5 max-w-[780px]">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Admin', to: '/admin' },
            { label: 'Customers', to: '/admin/customers' },
            { label: customer.id },
          ]}
        />
        <PageTitle
          title={`${customer.displayName} (${customer.id})`}
          subtitle="Masked customer profile details."
        />
      </div>

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <dl className="divide-y divide-[#D9D9D6] text-[14px]">
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Customer ID</dt>
            <dd className="font-semibold tabular-nums">{customer.id}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Full Name</dt>
            <dd className="text-[#252525]">{customer.fullName}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Masked Email</dt>
            <dd className="text-[#252525]">{customer.maskedEmail}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Masked Phone</dt>
            <dd className="text-[#252525] tabular-nums">{customer.maskedPhone}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Joined Date</dt>
            <dd className="text-[#252525] tabular-nums">
              {formatShortDate(customer.joinedDate)}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Status</dt>
            <dd>
              <StatusText status={customer.demoStatus} />
            </dd>
          </div>
        </dl>
      </div>

      <section>
        <h2 className="text-[16px] font-semibold text-[#252525] mb-2">
          Linked Accounts ({custAccounts.length})
        </h2>
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6] text-[14px]">
          {custAccounts.map((acc) => (
            <div key={acc.id} className="px-5 py-3 flex justify-between gap-4">
              <div>
                <div className="font-semibold text-[#252525]">
                  {acc.nickname} ({acc.maskedNumber})
                </div>
                <div className="text-[12px] text-[#5F6368]">
                  {acc.id} · {acc.type}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold tabular-nums">
                  {formatCurrency(acc.availableBalance)}
                </div>
                <StatusText status={acc.status} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Link to="/admin/customers">
        <SecondaryButton>Back to Customers</SecondaryButton>
      </Link>
    </div>
  );
}

export function AdminAccountsPage() {
  const { accounts, customers, updateAccountStatusAdmin } = useBankStore();
  const customerLookup = Object.fromEntries(
    customers.map((c) => [c.id, c.displayName])
  );

  const [pendingChange, setPendingChange] = useState<{
    account: BankAccount;
    nextStatus: AccountStatus;
  } | null>(null);
  const [reason, setReason] = useState('');
  const [statusNotice, setStatusNotice] = useState('');

  const handleConfirmStatus = () => {
    if (!pendingChange) return;
    updateAccountStatusAdmin(
      pendingChange.account.id,
      pendingChange.nextStatus,
      reason.trim() || 'Admin status update'
    );
    setStatusNotice(
      `Updated ${pendingChange.account.id} status to "${pendingChange.nextStatus}" and recorded an entry in the audit log.`
    );
    setPendingChange(null);
    setReason('');
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Accounts' }]}
        />
        <PageTitle
          title="Account Management"
          subtitle="Inspect accounts and update account statuses with audit logging."
        />
      </div>

      <AlertMessage tone="info" title="Operational Safeguard">
        Account creation and balance modification are disabled in this console. Status updates
        record an audit log entry only.
      </AlertMessage>

      {statusNotice && <AlertMessage tone="success">{statusNotice}</AlertMessage>}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                <th className="py-2.5 px-4">Account ID</th>
                <th className="py-2.5 px-4">Customer</th>
                <th className="py-2.5 px-4">Type</th>
                <th className="py-2.5 px-4">Masked number</th>
                <th className="py-2.5 px-4 text-right">Available balance</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr
                  key={acc.id}
                  className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                >
                  <td className="py-3 px-4 tabular-nums font-semibold">{acc.id}</td>
                  <td className="py-3 px-4">
                    {customerLookup[acc.customerId] || acc.customerId}
                  </td>
                  <td className="py-3 px-4 text-[#5F6368]">{acc.type}</td>
                  <td className="py-3 px-4 tabular-nums text-[#5F6368]">
                    {acc.maskedNumber}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums font-semibold">
                    {formatCurrency(acc.availableBalance)}
                  </td>
                  <td className="py-3 px-4">
                    <StatusText status={acc.status} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <SecondaryButton
                      onClick={() =>
                        setPendingChange({
                          account: acc,
                          nextStatus:
                            acc.status === 'Active' ? 'Restricted' : 'Active',
                        })
                      }
                    >
                      {acc.status === 'Active' ? 'Set Restricted' : 'Set Active'}
                    </SecondaryButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden divide-y divide-[#D9D9D6]">
          {accounts.map((acc) => (
            <div key={acc.id} className="p-4 space-y-2">
              <div className="flex justify-between gap-2">
                <div>
                  <div className="font-semibold text-[#252525]">
                    {acc.id} ({acc.maskedNumber})
                  </div>
                  <div className="text-[12px] text-[#5F6368]">
                    {customerLookup[acc.customerId] || acc.customerId} · {acc.type}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold tabular-nums">
                    {formatCurrency(acc.availableBalance)}
                  </div>
                  <StatusText status={acc.status} />
                </div>
              </div>
              <SecondaryButton
                onClick={() =>
                  setPendingChange({
                    account: acc,
                    nextStatus:
                      acc.status === 'Active' ? 'Restricted' : 'Active',
                  })
                }
              >
                {acc.status === 'Active' ? 'Set Restricted' : 'Set Active'}
              </SecondaryButton>
            </div>
          ))}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(pendingChange)}
        title="Confirm Account Status Change"
        description={`Change ${pendingChange?.account.id} from "${pendingChange?.account.status}" to "${pendingChange?.nextStatus}"? This records an audit entry.`}
        confirmLabel="Confirm Status Change"
        onCancel={() => {
          setPendingChange(null);
          setReason('');
        }}
        onConfirm={handleConfirmStatus}
      >
        <FormField id="adm-acct-reason" label="Audit reason">
          <TextInput
            id="adm-acct-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="e.g. Routine account status review"
          />
        </FormField>
      </ConfirmDialog>
    </div>
  );
}

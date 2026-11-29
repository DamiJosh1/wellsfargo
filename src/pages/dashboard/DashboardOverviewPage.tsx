import React from 'react';
import { Link } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import {
  AccountRow,
  BalanceSummary,
  TransactionTable,
} from '../../components/banking/BankingComponents';
import { PageTitle } from '../../components/ui/FeedbackAndData';
import { SecondaryButton, TextLink } from '../../components/ui/FormControls';

export default function DashboardOverviewPage() {
  const { sessionUser, accounts, transactions } = useBankStore();

  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userAccounts = accounts.filter((a) => a.customerId === customerId);
  const userTransactions = transactions
    .filter((t) => t.customerId === customerId)
    .slice(0, 6);

  const accountLookup = Object.fromEntries(
    userAccounts.map((a) => [a.id, `${a.nickname} (${a.maskedNumber})`])
  );

  return (
    <div className="space-y-6">
      <div>
        <div className="text-[12px] text-[#5F6368] mb-1">
          Friday, November 20, 2026
        </div>
        <PageTitle
          title={`Welcome back, ${sessionUser?.firstName || 'Mikhail'}`}
          subtitle="Review your checking and savings balances and recent account activity."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Column (~2/3): Accounts */}
        <div className="lg:col-span-8 space-y-5">
          <BalanceSummary accounts={userAccounts} />

          <section aria-labelledby="dashboard-accounts-heading">
            <div className="flex items-center justify-between mb-2">
              <h2
                id="dashboard-accounts-heading"
                className="text-[17px] font-semibold text-[#252525]"
              >
                Accounts
              </h2>
              <TextLink to="/dashboard/accounts" className="text-[13px]">
                View all accounts
              </TextLink>
            </div>
            <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
              {userAccounts.map((acc) => (
                <AccountRow key={acc.id} account={acc} />
              ))}
            </div>
          </section>
        </div>

        {/* Secondary Column (~1/3): Quick Actions */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5">
            <h2 className="text-[16px] font-semibold text-[#252525] pb-3 border-b border-[#D9D9D6]">
              Quick Actions
            </h2>
            <div className="flex flex-col gap-2.5 mt-4">
              <Link to="/dashboard/transfers/internal">
                <SecondaryButton fullWidth className="justify-start">
                  Transfer Between Accounts
                </SecondaryButton>
              </Link>
              <Link to="/dashboard/bill-pay">
                <SecondaryButton fullWidth className="justify-start">
                  Pay Bills
                </SecondaryButton>
              </Link>
              <Link to="/dashboard/statements">
                <SecondaryButton fullWidth className="justify-start">
                  View Statements
                </SecondaryButton>
              </Link>
              <Link to="/dashboard/cards">
                <SecondaryButton fullWidth className="justify-start">
                  Manage Cards
                </SecondaryButton>
              </Link>
            </div>
          </div>

          <div className="bg-[#F0F0ED] border border-[#D9D9D6] rounded-[4px] p-4 text-[13px] text-[#5F6368]">
            <div className="font-semibold text-[#252525]">Need assistance?</div>
            <p className="mt-1">
              Browse help topics, review account messages, or submit a transaction dispute.
            </p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              <TextLink to="/dashboard/help" className="text-[13px]">
                Help Center
              </TextLink>
              <TextLink to="/dashboard/disputes/new" className="text-[13px]">
                Dispute a Transaction
              </TextLink>
            </div>
          </div>
        </aside>
      </div>

      {/* Recent Activity */}
      <section aria-labelledby="recent-activity-heading">
        <div className="flex items-center justify-between mb-2">
          <h2
            id="recent-activity-heading"
            className="text-[17px] font-semibold text-[#252525]"
          >
            Recent Activity
          </h2>
          <TextLink to="/dashboard/transactions" className="text-[13px]">
            Full transaction history
          </TextLink>
        </div>
        <TransactionTable
          transactions={userTransactions}
          accountLookup={accountLookup}
        />
      </section>
    </div>
  );
}

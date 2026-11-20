import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useBankStore } from '../../services/bankStore';
import { DemoCard } from '../../types/banking';
import {
  AlertMessage,
  Breadcrumbs,
  ConfirmDialog,
  EmptyState,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import { PrimaryButton, SecondaryButton } from '../../components/ui/FormControls';
import { TransactionTable } from '../../components/banking/BankingComponents';

export function CardsListPage() {
  const { sessionUser, cards, toggleCardLock, requestCardReplacementPreview } =
    useBankStore();
  const customerId = sessionUser?.customerId || 'CUST-1042';
  const userCards = cards.filter((c) => c.customerId === customerId);

  const [replaceTarget, setReplaceTarget] = useState<DemoCard | null>(null);
  const [noticeText, setNoticeText] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Cards' },
          ]}
        />
        <PageTitle
          title="Cards"
          subtitle="Manage masked card summaries and card lock controls."
        />
      </div>

      <AlertMessage tone="info" title="Card Information">
        Only masked last four digits and expiry month/year are shown. Full card numbers, CVVs,
        and PINs are never displayed or collected.
      </AlertMessage>

      {noticeText && <AlertMessage tone="success">{noticeText}</AlertMessage>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {userCards.map((card) => (
          <div
            key={card.id}
            className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#D9D9D6]">
                <div>
                  <div className="text-[12px] text-[#5F6368]">{card.type}</div>
                  <h2 className="text-[17px] font-semibold text-[#252525] mt-0.5">
                    {card.nickname}
                  </h2>
                </div>
                <StatusText status={card.status} />
              </div>

              <dl className="mt-3 space-y-1.5 text-[14px]">
                <div className="flex justify-between">
                  <dt className="text-[#5F6368]">Card number (masked)</dt>
                  <dd className="font-semibold text-[#252525] tabular-nums">
                    •••• •••• •••• {card.lastFour}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5F6368]">Expires (MM/YY)</dt>
                  <dd className="text-[#252525] tabular-nums">{card.expiryMonthYear}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5F6368]">Linked account</dt>
                  <dd className="text-[#252525]">{card.linkedAccountLabel}</dd>
                </div>
              </dl>

              {card.replacementRequested && (
                <div className="mt-3 text-[12px] text-[#9A6400] font-semibold">
                  Replacement request recorded for this session.
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#D9D9D6]">
              <Link to={`/dashboard/cards/${card.id}`}>
                <PrimaryButton>View details</PrimaryButton>
              </Link>
              <SecondaryButton
                onClick={() => {
                  toggleCardLock(card.id);
                  setNoticeText(
                    `${card.nickname} (••••${card.lastFour}) is now ${
                      card.status === 'Active' ? 'Locked' : 'Active'
                    }.`
                  );
                }}
              >
                {card.status === 'Active' ? 'Lock card' : 'Unlock card'}
              </SecondaryButton>
              <SecondaryButton onClick={() => setReplaceTarget(card)}>
                Request replacement
              </SecondaryButton>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(replaceTarget)}
        title="Request Card Replacement"
        description={`Record a replacement request for ${replaceTarget?.nickname} (••••${replaceTarget?.lastFour})?`}
        confirmLabel="Confirm Request"
        onCancel={() => setReplaceTarget(null)}
        onConfirm={() => {
          if (replaceTarget) {
            requestCardReplacementPreview(replaceTarget.id);
            setNoticeText(
              `Replacement request recorded for ${replaceTarget.nickname} (••••${replaceTarget.lastFour}).`
            );
          }
          setReplaceTarget(null);
        }}
      />
    </div>
  );
}

export function CardDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cards, transactions, toggleCardLock } = useBankStore();

  const card = cards.find((c) => c.id === id);

  if (!card) {
    return (
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Cards', to: '/dashboard/cards' },
            { label: 'Not Found' },
          ]}
        />
        <EmptyState
          title="Card Not Found"
          description="The requested card identifier could not be found."
          actionLabel="Back to Cards"
          onAction={() => navigate('/dashboard/cards')}
        />
      </div>
    );
  }

  const recentCardTx = transactions
    .filter((t) => t.accountId === card.linkedAccountId && t.type === 'Debit')
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Cards', to: '/dashboard/cards' },
            { label: `${card.nickname} (••••${card.lastFour})` },
          ]}
        />
        <PageTitle
          title={`${card.nickname} (••••${card.lastFour})`}
          subtitle={card.type}
        />
      </div>

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pb-4 border-b border-[#D9D9D6]">
          <div>
            <div className="text-[12px] text-[#5F6368]">Masked Number</div>
            <div className="text-[16px] font-semibold tabular-nums mt-0.5">
              •••• •••• •••• {card.lastFour}
            </div>
          </div>
          <div>
            <div className="text-[12px] text-[#5F6368]">Expiry (MM/YY)</div>
            <div className="text-[16px] font-semibold tabular-nums mt-0.5">
              {card.expiryMonthYear}
            </div>
          </div>
          <div>
            <div className="text-[12px] text-[#5F6368]">Linked Account</div>
            <div className="text-[14px] font-semibold mt-0.5">
              <Link
                to={`/dashboard/accounts/${card.linkedAccountId}`}
                className="text-[#B21F2D] hover:underline"
              >
                {card.linkedAccountLabel}
              </Link>
            </div>
          </div>
          <div>
            <div className="text-[12px] text-[#5F6368]">Status</div>
            <div className="mt-1">
              <StatusText status={card.status} />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4">
          <PrimaryButton onClick={() => toggleCardLock(card.id)}>
            {card.status === 'Active' ? 'Lock card' : 'Unlock card'}
          </PrimaryButton>
        </div>
      </div>

      <section>
        <h2 className="text-[17px] font-semibold text-[#252525] mb-2">
          Recent Linked Card Activity
        </h2>
        {recentCardTx.length === 0 ? (
          <EmptyState
            title="No card transactions"
            description="No debit activity found for the linked account."
          />
        ) : (
          <TransactionTable transactions={recentCardTx} showAccountColumn={false} />
        )}
      </section>
    </div>
  );
}

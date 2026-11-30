import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { RotateCw, Wifi } from 'lucide-react';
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

function CardVisualFront({
  card,
  cardholderName,
}: {
  card: DemoCard;
  cardholderName: string;
}) {
  const isLocked = card.status === 'Locked';
  return (
    <div
      className={`relative w-full max-w-[360px] aspect-[1.586/1] rounded-[12px] p-5 text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col justify-between border border-white/15 ${
        isLocked
          ? 'bg-gradient-to-br from-[#52545A] via-[#666970] to-[#3A3C42]'
          : 'bg-gradient-to-br from-[#A61723] via-[#C61F2E] to-[#770E18]'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.14),transparent_55%)] pointer-events-none"
      />

      {/* Top header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-serif font-bold tracking-[0.06em] text-[14px] sm:text-[15px]">
          WELLS FARGO BANK
        </span>
        <span className="text-[11px] uppercase tracking-wider text-white/85 font-semibold">
          {card.type}
        </span>
      </div>

      {/* EMV Chip & Contactless */}
      <div className="relative z-10 flex items-center justify-between my-1">
        <div className="w-10 h-7 rounded-[5px] bg-gradient-to-br from-[#E9D79E] via-[#D8B968] to-[#AE8E3D] border border-[#F5E7B8]/60 flex items-center justify-center">
          <div className="w-6 h-4 border border-[#8A6D24]/45 rounded-[2px]" />
        </div>
        <Wifi className="w-5 h-5 rotate-90 text-white/80" aria-hidden="true" />
      </div>

      {/* Masked PAN & Cardholder */}
      <div className="relative z-10 space-y-2">
        <div className="text-[17px] sm:text-[18px] font-semibold tracking-[0.16em] tabular-nums">
          •••• •••• •••• {card.lastFour}
        </div>
        <div className="flex items-end justify-between text-[11px]">
          <div>
            <div className="text-white/70 uppercase text-[9px] tracking-wider">Cardholder</div>
            <div className="font-semibold uppercase tracking-wide text-[12px]">
              {cardholderName}
            </div>
          </div>
          <div className="text-right">
            <div className="text-white/70 uppercase text-[9px] tracking-wider">Valid Thru</div>
            <div className="font-semibold tabular-nums text-[12px]">
              {card.expiryMonthYear}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CardVisualBack({
  card,
  cardholderName,
}: {
  card: DemoCard;
  cardholderName: string;
}) {
  const isLocked = card.status === 'Locked';
  return (
    <div
      className={`relative w-full max-w-[360px] aspect-[1.586/1] rounded-[12px] text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col justify-between border border-white/15 ${
        isLocked
          ? 'bg-gradient-to-br from-[#484A50] via-[#5C5F66] to-[#32343A]'
          : 'bg-gradient-to-br from-[#98141F] via-[#B81C2A] to-[#6B0C14]'
      }`}
    >
      {/* Top Issuer Line & Magnetic Stripe */}
      <div>
        <div className="px-4 pt-2.5 pb-1.5 flex items-center justify-between text-[9px] tracking-wider text-white/75 uppercase">
          <span>Wells Fargo Bank</span>
          <span>{card.id}</span>
        </div>
        <div className="w-full h-9 bg-[#161616]" />
      </div>

      {/* Cardholder, Masked PAN, Expiry & Masked CVV */}
      <div className="px-5 py-2 space-y-2">
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-wide text-white/95">
            {cardholderName}
          </div>
          <div className="text-[10px] text-white/75">
            {card.linkedAccountLabel}
          </div>
        </div>

        <div className="text-[16px] sm:text-[17px] font-semibold tracking-[0.14em] tabular-nums">
          •••• •••• •••• {card.lastFour}
        </div>

        <div className="flex items-center gap-6 text-[11px]">
          <div>
            <span className="text-white/75 mr-1.5">Valid Thru</span>
            <span className="font-semibold tabular-nums">{card.expiryMonthYear}</span>
          </div>
          <div>
            <span className="text-white/75 mr-1.5">CVV</span>
            <span className="font-semibold tabular-nums">•••</span>
          </div>
        </div>
      </div>

      {/* Bottom Service Info */}
      <div className="px-5 pb-3.5 flex items-end justify-between text-[10px] text-white/80">
        <div>
          <div>Wells Fargo Card Support</div>
          <div className="text-white/65">Online Help Center &amp; Card Controls</div>
        </div>
        <div className="font-serif font-bold text-[11px] tracking-wider text-white/90">
          {card.status.toUpperCase()}
        </div>
      </div>
    </div>
  );
}

function CardFrontBackViewer({
  card,
  cardholderName,
  showBothByDefault = false,
}: {
  card: DemoCard;
  cardholderName: string;
  showBothByDefault?: boolean;
}) {
  const [side, setSide] = useState<'front' | 'back'>('front');

  if (showBothByDefault) {
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#5F6368]">
              Card Front
            </div>
            <CardVisualFront card={card} cardholderName={cardholderName} />
          </div>
          <div className="space-y-2">
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#5F6368]">
              Card Back
            </div>
            <CardVisualBack card={card} cardholderName={cardholderName} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between max-w-[360px]">
        <span className="text-[12px] font-semibold uppercase tracking-wider text-[#5F6368]">
          {side === 'front' ? 'Front View' : 'Back View'}
        </span>
        <button
          type="button"
          onClick={() => setSide((s) => (s === 'front' ? 'back' : 'front'))}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#B21F2D] hover:underline cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{side === 'front' ? 'Show back' : 'Show front'}</span>
        </button>
      </div>
      {side === 'front' ? (
        <CardVisualFront card={card} cardholderName={cardholderName} />
      ) : (
        <CardVisualBack card={card} cardholderName={cardholderName} />
      )}
    </div>
  );
}

export function CardsListPage() {
  const { sessionUser, cards, toggleCardLock, requestCardReplacementPreview } =
    useBankStore();
  const customerId = sessionUser?.customerId || 'CUST-1042';
  const cardholderName = sessionUser?.displayName || 'Mikhail';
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
          subtitle="Manage masked card summaries, front and back previews, and card lock controls."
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
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#D9D9D6]">
                <div>
                  <div className="text-[12px] text-[#5F6368]">{card.type}</div>
                  <h2 className="text-[17px] font-semibold text-[#252525] mt-0.5">
                    {card.nickname}
                  </h2>
                </div>
                <StatusText status={card.status} />
              </div>

              <CardFrontBackViewer card={card} cardholderName={cardholderName} />

              <dl className="pt-1 space-y-1.5 text-[14px]">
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
                <div className="text-[12px] text-[#9A6400] font-semibold">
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
  const { sessionUser, cards, transactions, toggleCardLock } = useBankStore();

  const cardholderName = sessionUser?.displayName || 'Mikhail';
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

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 space-y-6">
        <CardFrontBackViewer
          card={card}
          cardholderName={cardholderName}
          showBothByDefault
        />

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pb-4 pt-4 border-t border-b border-[#D9D9D6]">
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

        <div className="flex flex-wrap items-center gap-3">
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

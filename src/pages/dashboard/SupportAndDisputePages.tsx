import React, { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { HELP_FAQS } from '../../data/mockSeed';
import { useBankStore } from '../../services/bankStore';
import {
  AlertMessage,
  Breadcrumbs,
  EmptyState,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SecondaryButton,
  SelectInput,
  TextInput,
  TextLink,
} from '../../components/ui/FormControls';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

export function DashboardHelpPage() {
  const { tickets, createSupportTicket } = useBankStore();
  const [search, setSearch] = useState('');
  const [showContactForm, setShowContactForm] = useState(false);

  const [topic, setTopic] = useState('Transfers & Payments');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [createdTicketRef, setCreatedTicketRef] = useState<string | null>(null);

  const filteredFaqs = HELP_FAQS.filter((f) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      f.question.toLowerCase().includes(q) ||
      f.answer.toLowerCase().includes(q) ||
      f.topic.toLowerCase().includes(q)
    );
  });

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!subject.trim()) next.subject = 'Enter a subject line.';
    if (!message.trim()) next.message = 'Enter a short description.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const ref = createSupportTicket({ topic, subject, message });
    setCreatedTicketRef(ref);
    setSubject('');
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Help & Support' },
          ]}
        />
        <PageTitle
          title="Help & Support"
          subtitle="Search help topics or submit a support inquiry."
          action={
            <div className="flex flex-wrap gap-2">
              <Link to="/dashboard/messages">
                <SecondaryButton>View Messages</SecondaryButton>
              </Link>
              <PrimaryButton onClick={() => setShowContactForm((s) => !s)}>
                {showContactForm ? 'Hide Contact Form' : 'Contact Support'}
              </PrimaryButton>
            </div>
          }
        />
      </div>

      {showContactForm && (
        <section className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 max-w-[680px]">
          <h2 className="text-[17px] font-semibold text-[#252525] mb-2">
            Contact Support
          </h2>
          <AlertMessage tone="warning" title="Safety Reminder">
            Do not include passwords, PINs, CVVs, or full card numbers in your message.
          </AlertMessage>

          {createdTicketRef ? (
            <div className="mt-4 space-y-3">
              <AlertMessage tone="success" title="Support Inquiry Recorded">
                Reference <span className="font-semibold">{createdTicketRef}</span> has been
                recorded for this session.
              </AlertMessage>
              <SecondaryButton onClick={() => setCreatedTicketRef(null)}>
                Submit another inquiry
              </SecondaryButton>
            </div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="mt-4" noValidate>
              <FormField id="sup-topic" label="Topic">
                <SelectInput
                  id="sup-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option>Transfers & Payments</option>
                  <option>Cards & Security</option>
                  <option>Statements & Documents</option>
                  <option>General Inquiry</option>
                </SelectInput>
              </FormField>
              <FormField id="sup-subject" label="Subject" error={errors.subject} required>
                <TextInput
                  id="sup-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  hasError={Boolean(errors.subject)}
                />
              </FormField>
              <FormField id="sup-message" label="Message" error={errors.message} required>
                <textarea
                  id="sup-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className={`w-full p-3 bg-white text-[#252525] text-[14px] rounded-[3px] border ${
                    errors.message ? 'border-[#B3261E]' : 'border-[#D9D9D6]'
                  }`}
                />
              </FormField>
              <PrimaryButton type="submit">Submit Inquiry</PrimaryButton>
            </form>
          )}
        </section>
      )}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5">
        <FormField id="dash-faq-search" label="Search Help Topics">
          <TextInput
            id="dash-faq-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs (e.g. transfer, card, statement)"
          />
        </FormField>
        <div className="flex flex-wrap gap-3 text-[13px] pt-1">
          <span className="text-[#5F6368]">Quick topics:</span>
          <button
            type="button"
            onClick={() => setSearch('Transfers')}
            className="text-[#B21F2D] hover:underline cursor-pointer"
          >
            Transfers
          </button>
          <button
            type="button"
            onClick={() => setSearch('Cards')}
            className="text-[#B21F2D] hover:underline cursor-pointer"
          >
            Cards
          </button>
          <button
            type="button"
            onClick={() => setSearch('Statements')}
            className="text-[#B21F2D] hover:underline cursor-pointer"
          >
            Statements
          </button>
          <TextLink to="/dashboard/disputes/new" className="text-[13px]">
            Dispute a transaction
          </TextLink>
        </div>
      </div>

      {filteredFaqs.length === 0 ? (
        <EmptyState
          title="No matching FAQs"
          description="Clear the search field to browse all help topics."
          actionLabel="Show all FAQs"
          onAction={() => setSearch('')}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
          {filteredFaqs.map((faq) => (
            <div key={faq.id} className="p-5">
              <div className="text-[12px] text-[#5F6368]">{faq.topic}</div>
              <h3 className="text-[16px] font-semibold text-[#252525] mt-0.5">
                {faq.question}
              </h3>
              <p className="text-[14px] text-[#5F6368] mt-1">{faq.answer}</p>
            </div>
          ))}
        </div>
      )}

      {tickets.length > 0 && (
        <section>
          <h2 className="text-[17px] font-semibold text-[#252525] mb-2">
            Your Support Inquiries
          </h2>
          <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
            {tickets.map((t) => (
              <div key={t.id} className="p-4 flex flex-wrap justify-between gap-2 text-[14px]">
                <div>
                  <div className="font-semibold text-[#252525]">
                    {t.referenceId} — {t.subject}
                  </div>
                  <div className="text-[12px] text-[#5F6368] mt-0.5">
                    {t.topic} · {t.createdAt}
                  </div>
                </div>
                <StatusText status={t.status} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function MessagesPage() {
  const { messages, markMessageRead } = useBankStore();
  const [selectedId, setSelectedId] = useState(messages[0]?.id || '');
  const activeMessage = messages.find((m) => m.id === selectedId) || messages[0];

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Messages' },
          ]}
        />
        <PageTitle
          title="Messages"
          subtitle="Inbox notifications and account notices."
          action={
            <Link to="/dashboard/help">
              <SecondaryButton>Open Support Form</SecondaryButton>
            </Link>
          }
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-5 bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
          {messages.map((msg) => (
            <button
              key={msg.id}
              type="button"
              onClick={() => {
                setSelectedId(msg.id);
                markMessageRead(msg.id);
              }}
              className={`w-full text-left p-4 hover:bg-[#F5F5F3] transition-colors cursor-pointer ${
                activeMessage?.id === msg.id ? 'bg-[#F0F0ED]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] text-[#5F6368]">{msg.from}</span>
                {msg.unread && (
                  <span className="text-[11px] font-semibold text-[#B21F2D]">Unread</span>
                )}
              </div>
              <div className="text-[14px] font-semibold text-[#252525] mt-1">
                {msg.subject}
              </div>
              <div className="text-[12px] text-[#5F6368] tabular-nums mt-0.5">
                {formatShortDate(msg.date)}
              </div>
            </button>
          ))}
        </div>

        <div className="md:col-span-7 bg-white border border-[#D9D9D6] rounded-[4px] p-6">
          {activeMessage ? (
            <div>
              <div className="text-[12px] text-[#5F6368]">{activeMessage.from}</div>
              <h2 className="text-[18px] font-semibold text-[#252525] mt-1">
                {activeMessage.subject}
              </h2>
              <div className="text-[12px] text-[#5F6368] tabular-nums mt-1 pb-4 border-b border-[#D9D9D6]">
                Date: {formatShortDate(activeMessage.date)}
              </div>
              <p className="text-[14px] text-[#252525] mt-4 leading-relaxed">
                {activeMessage.body}
              </p>
            </div>
          ) : (
            <EmptyState title="No messages" description="No messages are available." />
          )}
        </div>
      </div>
    </div>
  );
}

const DISPUTE_REASONS = [
  'Unrecognized charge',
  'Duplicate charge',
  'Incorrect amount billed',
  'Goods or service not received',
];

export function DisputeNewPage() {
  const { sessionUser, transactions, createDisputeCase } = useBankStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const customerId = sessionUser?.customerId || 'CUST-1042';
  const eligibleTx = transactions.filter(
    (t) => t.customerId === customerId && t.type === 'Debit'
  );

  const initialTxId = searchParams.get('txId') || eligibleTx[0]?.id || '';

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [txId, setTxId] = useState(initialTxId);
  const [reason, setReason] = useState(DISPUTE_REASONS[0]);
  const [explanation, setExplanation] = useState('');
  const [error, setError] = useState('');
  const [createdRef, setCreatedRef] = useState<string | null>(null);

  const selectedTx = eligibleTx.find((t) => t.id === txId);

  const handleNext = () => {
    setError('');
    if (step === 1 && !txId) {
      setError('Select a transaction.');
      return;
    }
    if (step === 2 && !reason) {
      setError('Select a dispute reason.');
      return;
    }
    if (step === 3 && explanation.trim().length < 8) {
      setError('Provide a brief explanation (at least 8 characters).');
      return;
    }
    setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
  };

  const handleSubmit = () => {
    const ref = createDisputeCase({
      transactionId: txId,
      reason,
      explanation,
    });
    setCreatedRef(ref);
  };

  return (
    <div className="max-w-[680px] space-y-5">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Transactions', to: '/dashboard/transactions' },
            { label: 'Dispute Transaction' },
          ]}
        />
        <PageTitle
          title="Dispute a Transaction"
          subtitle="Guided 4-step workflow to record a transaction dispute inquiry."
        />
      </div>

      {createdRef ? (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-4">
          <AlertMessage tone="success" title="Dispute Case Recorded">
            Case reference <span className="font-semibold">{createdRef}</span> has been recorded for
            review in this session.
          </AlertMessage>
          <div className="flex flex-wrap gap-3">
            <Link to={`/dashboard/disputes/${createdRef}`}>
              <PrimaryButton>View Case Detail</PrimaryButton>
            </Link>
            <Link to="/dashboard/transactions">
              <SecondaryButton>Back to Transactions</SecondaryButton>
            </Link>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6">
          <div className="text-[12px] font-semibold text-[#5F6368] mb-3">
            Step {step} of 4
          </div>

          {error && (
            <div className="mb-4">
              <AlertMessage tone="error">{error}</AlertMessage>
            </div>
          )}

          {step === 1 && (
            <div>
              <FormField id="dsp-tx" label="Step 1: Choose a transaction" required>
                <SelectInput
                  id="dsp-tx"
                  value={txId}
                  onChange={(e) => setTxId(e.target.value)}
                >
                  {eligibleTx.map((t) => (
                    <option key={t.id} value={t.id}>
                      {formatShortDate(t.date)} — {t.description} ({formatCurrency(t.amount)})
                    </option>
                  ))}
                </SelectInput>
              </FormField>
            </div>
          )}

          {step === 2 && (
            <div>
              <FormField id="dsp-reason" label="Step 2: Select a dispute reason" required>
                <SelectInput
                  id="dsp-reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  {DISPUTE_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </SelectInput>
              </FormField>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <AlertMessage tone="warning" title="Privacy Reminder">
                Do not enter passwords, PINs, CVVs, or full card numbers.
              </AlertMessage>
              <FormField id="dsp-exp" label="Step 3: Brief explanation" required>
                <textarea
                  id="dsp-exp"
                  rows={4}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Describe why you are submitting this dispute..."
                  className="w-full p-3 bg-white text-[#252525] text-[14px] rounded-[3px] border border-[#D9D9D6]"
                />
              </FormField>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-[16px] font-semibold text-[#252525]">
                Step 4: Review and Submit Case
              </h2>
              <dl className="divide-y divide-[#D9D9D6] border border-[#D9D9D6] rounded-[4px] text-[14px]">
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5F6368]">Transaction</dt>
                  <dd className="font-semibold text-[#252525] text-right">
                    {selectedTx?.description} ({formatCurrency(selectedTx?.amount || 0)})
                  </dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5F6368]">Reason</dt>
                  <dd className="text-[#252525] text-right">{reason}</dd>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <dt className="text-[#5F6368]">Explanation</dt>
                  <dd className="text-[#252525] text-right">{explanation}</dd>
                </div>
              </dl>
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-3 mt-6 pt-4 border-t border-[#D9D9D6]">
            <div className="flex gap-2">
              {step > 1 && (
                <SecondaryButton onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}>
                  Back
                </SecondaryButton>
              )}
              <SecondaryButton onClick={() => navigate('/dashboard/transactions')}>
                Cancel
              </SecondaryButton>
            </div>
            {step < 4 ? (
              <PrimaryButton onClick={handleNext}>Continue</PrimaryButton>
            ) : (
              <PrimaryButton onClick={handleSubmit}>Submit Case</PrimaryButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function DisputeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { disputes } = useBankStore();
  const navigate = useNavigate();

  const dispute = disputes.find((d) => d.referenceId === id || d.id === id);

  if (!dispute) {
    return (
      <EmptyState
        title="Dispute Case Not Found"
        description="The requested dispute reference could not be found in this session."
        actionLabel="Back to Transactions"
        onAction={() => navigate('/dashboard/transactions')}
      />
    );
  }

  return (
    <div className="max-w-[680px] space-y-5">
      <div>
        <Breadcrumbs
          items={[
            { label: 'Dashboard', to: '/dashboard' },
            { label: 'Dispute Case' },
            { label: dispute.referenceId },
          ]}
        />
        <PageTitle
          title={`Case ${dispute.referenceId}`}
          subtitle="Transaction dispute record for this session."
        />
      </div>

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
        <dl className="divide-y divide-[#D9D9D6] text-[14px]">
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Status</dt>
            <dd>
              <StatusText status={dispute.status} />
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Transaction</dt>
            <dd className="font-semibold text-[#252525]">
              {dispute.transactionDescription} ({formatCurrency(dispute.transactionAmount)})
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Reason</dt>
            <dd className="text-[#252525]">{dispute.reason}</dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Created Date</dt>
            <dd className="text-[#252525] tabular-nums">
              {formatShortDate(dispute.createdAt)}
            </dd>
          </div>
          <div className="px-5 py-3 flex justify-between gap-4">
            <dt className="text-[#5F6368]">Explanation</dt>
            <dd className="text-[#252525] text-right">{dispute.explanation}</dd>
          </div>
        </dl>
      </div>

      <Link to="/dashboard/transactions">
        <SecondaryButton>Back to Transactions</SecondaryButton>
      </Link>
    </div>
  );
}

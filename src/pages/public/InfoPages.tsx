import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HELP_FAQS } from '../../data/mockSeed';
import {
  AlertMessage,
  EmptyState,
  PageTitle,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SecondaryButton,
  SelectInput,
  TextInput,
  TextLink,
} from '../../components/ui/FormControls';
import { generateDemoRef } from '../../utils/formatters';

export function AboutPage() {
  return (
    <div>
      <PageTitle
        title="About WELLS FARGO BANK"
        subtitle="Traditional retail banking interface focused on clarity, utility, and straightforward account tools."
      />
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-4 max-w-[820px]">
        <p className="text-[14px] text-[#252525]">
          WELLS FARGO BANK provides practical online banking tools for reviewing deposit accounts,
          inspecting transaction ledgers, managing card settings, and accessing account statements.
        </p>
        <div className="pt-4 border-t border-[#D9D9D6]">
          <h2 className="text-[16px] font-semibold text-[#252525]">Design & Accessibility</h2>
          <p className="text-[14px] text-[#5F6368] mt-1">
            Our online banking pages prioritize readable tables, clear form validation, keyboard
            navigation, and consistent layouts across desktop, tablet, and mobile devices.
          </p>
        </div>
      </div>
    </div>
  );
}

export function PublicHelpPage() {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [selectedTopic, setSelectedTopic] = useState('All');

  useEffect(() => {
    const paramQ = searchParams.get('q');
    if (paramQ !== null) {
      setQuery(paramQ);
    }
  }, [searchParams]);

  const topics = ['All', ...Array.from(new Set(HELP_FAQS.map((f) => f.topic)))];

  const filteredFaqs = HELP_FAQS.filter((faq) => {
    const matchesTopic = selectedTopic === 'All' || faq.topic === selectedTopic;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      faq.question.toLowerCase().includes(q) ||
      faq.answer.toLowerCase().includes(q) ||
      faq.topic.toLowerCase().includes(q);
    return matchesTopic && matchesQuery;
  });

  return (
    <div>
      <PageTitle
        title="Help Center"
        subtitle="Search common questions about WELLS FARGO BANK Online Banking."
      />

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 mb-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-2">
            <FormField id="public-help-search" label="Search FAQs">
              <TextInput
                id="public-help-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by keyword (e.g. transfers, cards, statements)"
              />
            </FormField>
          </div>
          <div>
            <FormField id="public-help-topic" label="Topic">
              <SelectInput
                id="public-help-topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </SelectInput>
            </FormField>
          </div>
        </div>
      </div>

      {filteredFaqs.length === 0 ? (
        <EmptyState
          title="No matching help topics"
          description="Try clearing your search or selecting All topics."
          actionLabel="Clear search"
          onAction={() => {
            setQuery('');
            setSelectedTopic('All');
          }}
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
          {filteredFaqs.map((faq) => (
            <div key={faq.id} className="p-5">
              <div className="text-[12px] text-[#5F6368] mb-1">{faq.topic}</div>
              <h2 className="text-[16px] font-semibold text-[#252525]">{faq.question}</h2>
              <p className="text-[14px] text-[#5F6368] mt-1.5">{faq.answer}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 text-[14px] text-[#5F6368]">
        Need further assistance? <TextLink to="/contact">Open the Contact Us form</TextLink>.
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Account Question');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Enter your name.';
    if (!email.trim() || !email.includes('@')) nextErrors.email = 'Enter a valid email address.';
    if (!message.trim()) nextErrors.message = 'Enter a short message.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedRef(generateDemoRef('MSG'));
  };

  return (
    <div>
      <PageTitle
        title="Contact WELLS FARGO BANK"
        subtitle="Send an online inquiry or review customer service hours."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-[#D9D9D6] rounded-[4px] p-6">
          <AlertMessage tone="warning" title="Security Reminder">
            Do not include passwords, PINs, full account numbers, or card numbers in this form.
          </AlertMessage>

          {submittedRef ? (
            <div className="mt-5 space-y-4">
              <AlertMessage tone="success" title="Inquiry Recorded">
                Reference <span className="font-semibold">{submittedRef}</span> has been recorded.
              </AlertMessage>
              <SecondaryButton
                onClick={() => {
                  setSubmittedRef(null);
                  setMessage('');
                }}
              >
                Send another inquiry
              </SecondaryButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5" noValidate>
              <FormField id="contact-name" label="Your Name" error={errors.name} required>
                <TextInput
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  hasError={Boolean(errors.name)}
                />
              </FormField>
              <FormField id="contact-email" label="Email Address" error={errors.email} required>
                <TextInput
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  hasError={Boolean(errors.email)}
                />
              </FormField>
              <FormField id="contact-topic" label="Topic">
                <SelectInput
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option>General Account Question</option>
                  <option>Checking & Savings Information</option>
                  <option>Sign-On Assistance</option>
                </SelectInput>
              </FormField>
              <FormField id="contact-message" label="Message" error={errors.message} required>
                <textarea
                  id="contact-message"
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
        </div>

        <div className="lg:col-span-5 bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-4">
          <h2 className="text-[16px] font-semibold text-[#252525]">Support Channels</h2>
          <div className="text-[14px] text-[#5F6368] space-y-2 border-t border-[#D9D9D6] pt-3">
            <div>
              <span className="font-semibold text-[#252525]">Customer Service:</span> (800) 555-0199
            </div>
            <div>
              <span className="font-semibold text-[#252525]">Hours:</span> Mon–Fri, 8:00 AM – 6:00 PM
            </div>
            <div>
              <span className="font-semibold text-[#252525]">Online Messages:</span>{' '}
              <TextLink to="/login">Sign on to send a support ticket</TextLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SecurityPage() {
  return (
    <div>
      <PageTitle
        title="Security Practices"
        subtitle="Guidance for keeping your WELLS FARGO BANK sign-on and account information protected."
      />
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-4 max-w-[820px] text-[14px]">
        <h2 className="text-[16px] font-semibold text-[#252525]">Account Protection Guidelines</h2>
        <ul className="list-disc list-inside space-y-2 text-[#5F6368]">
          <li>Keep your username and password confidential and avoid reusing passwords across sites.</li>
          <li>Contact details and card numbers are masked in the interface to protect your privacy.</li>
          <li>Never share passwords, PINs, or verification codes in support messages.</li>
          <li>Sign out when using shared or public devices.</li>
        </ul>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div>
      <PageTitle
        title="Privacy Notice"
        subtitle="How WELLS FARGO BANK handles session and profile information."
      />
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-3 max-w-[820px] text-[14px] text-[#5F6368]">
        <p>
          Wells Fargo Bank masks sensitive contact information such as email addresses and phone
          numbers across profile and administrative views.
        </p>
        <p>
          Credentials entered during sign-on are never displayed in URLs, console output, or
          persistent browser storage.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div>
      <PageTitle
        title="Terms of Use"
        subtitle="General terms governing access to WELLS FARGO BANK Online Banking."
      />
      <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 space-y-3 max-w-[820px] text-[14px] text-[#5F6368]">
        <p>
          Use of WELLS FARGO BANK Online Banking is subject to standard account access terms,
          password confidentiality rules, and session security controls.
        </p>
        <p>
          Certain transfer and payment actions may be temporarily unavailable depending on system
          processing conditions.
        </p>
      </div>
    </div>
  );
}

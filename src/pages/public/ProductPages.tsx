import React from 'react';
import { Link } from 'react-router-dom';
import { PageTitle } from '../../components/ui/FeedbackAndData';
import { PrimaryButton, SecondaryButton, TextLink } from '../../components/ui/FormControls';

interface ProductRowItem {
  id: string;
  name: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaTo: string;
}

function ProductPageTemplate({
  title,
  intro,
  anchors,
  items,
}: {
  title: string;
  intro: string;
  anchors?: { id: string; label: string }[];
  items: ProductRowItem[];
}) {
  return (
    <div>
      <PageTitle title={title} subtitle={intro} />

      {anchors && anchors.length > 0 && (
        <div className="flex flex-wrap items-center gap-4 pb-4 mb-5 border-b border-[#D9D9D6] text-[13px]">
          <span className="font-semibold text-[#5F6368]">On this page:</span>
          {anchors.map((a) => (
            <a
              key={a.id}
              href={`#${a.id}`}
              className="text-[#B21F2D] hover:underline"
            >
              {a.label}
            </a>
          ))}
        </div>
      )}

      <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
        {items.map((item) => (
          <section key={item.id} id={item.id} className="p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="max-w-[700px]">
                <h2 className="text-[18px] font-semibold text-[#252525]">{item.name}</h2>
                <p className="text-[14px] text-[#5F6368] mt-1.5">{item.description}</p>
                <ul className="mt-3 space-y-1 text-[14px] text-[#252525] list-disc list-inside">
                  {item.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2">
                <Link to={item.ctaTo}>
                  <PrimaryButton>{item.ctaLabel}</PrimaryButton>
                </Link>
                <Link to="/help">
                  <SecondaryButton>Read FAQs</SecondaryButton>
                </Link>
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="mt-5 text-[13px] text-[#5F6368]">
        Already enrolled in online banking? <TextLink to="/login">Sign on to your account</TextLink>.
      </div>
    </div>
  );
}

export function PersonalPage() {
  return (
    <ProductPageTemplate
      title="Personal Banking"
      intro="Explore Wells Fargo Bank personal banking categories for everyday deposits, cards, and lending."
      anchors={[
        { id: 'overview-checking', label: 'Checking' },
        { id: 'overview-savings', label: 'Savings' },
        { id: 'overview-cards', label: 'Credit Cards' },
        { id: 'overview-loans', label: 'Loans' },
      ]}
      items={[
        {
          id: 'overview-checking',
          name: 'Personal Checking Accounts',
          description:
            'Built for day-to-day payments, account ledger tracking, and convenient online access.',
          features: [
            'Masked account numbers and clear available vs. current balances',
            'Interactive transaction filters and detailed ledger views',
            'Payee list management and bill scheduling tools',
          ],
          ctaLabel: 'Learn more about Checking',
          ctaTo: '/checking',
        },
        {
          id: 'overview-savings',
          name: 'Personal Savings Accounts',
          description:
            'Dedicated reserve accounts designed for personal savings goals and quarterly summaries.',
          features: [
            'Internal account transfer options from linked checking accounts',
            'Monthly and quarterly statement document downloads',
            'Clear balance and transaction reporting',
          ],
          ctaLabel: 'Learn more about Savings',
          ctaTo: '/savings',
        },
        {
          id: 'overview-cards',
          name: 'Credit & Debit Card Controls',
          description:
            'Manage card summaries, lock/unlock controls, and replacement requests.',
          features: [
            'Masked last four digits and expiry month/year display',
            'Immediate card lock and unlock controls',
            'Linked account and recent card activity tracking',
          ],
          ctaLabel: 'Learn more about Credit Cards',
          ctaTo: '/credit-cards',
        },
        {
          id: 'overview-loans',
          name: 'Personal & Home Loan Summaries',
          description:
            'Informational overview of standard lending categories and support resources.',
          features: [
            'Clear installment structure explanations',
            'Direct access to customer support for borrowing questions',
            'Links to online account tools and Help Center',
          ],
          ctaLabel: 'Learn more about Loans',
          ctaTo: '/loans',
        },
      ]}
    />
  );
}

export function CheckingPage() {
  return (
    <ProductPageTemplate
      title="Checking Accounts"
      intro="Compare Wells Fargo Bank checking options designed for everyday retail banking."
      items={[
        {
          id: 'everyday-checking',
          name: 'Everyday Checking',
          description:
            'Standard checking option for routine deposits, bill payees, and debit card access.',
          features: [
            'Transaction history with category, running balance, and status',
            'Internal transfer tools to linked savings accounts',
            'Monthly statement PDF downloads',
          ],
          ctaLabel: 'Enroll in Online Access',
          ctaTo: '/register',
        },
        {
          id: 'clear-access-checking',
          name: 'Clear Access Checking',
          description:
            'Simplified checking option focused on straightforward balance and expense tracking.',
          features: [
            'Masked card management and lock/unlock controls',
            'Notification toggle controls for email and push alerts',
            'Online statement and document access',
          ],
          ctaLabel: 'Sign On',
          ctaTo: '/login',
        },
      ]}
    />
  );
}

export function SavingsPage() {
  return (
    <ProductPageTemplate
      title="Savings Accounts"
      intro="Review savings account options available within Wells Fargo Bank Online Banking."
      items={[
        {
          id: 'primary-reserve',
          name: 'Primary Reserve Savings',
          description:
            'Core savings account for managing reserve funds and tracking quarterly summaries.',
          features: [
            'Link with Everyday Checking for convenient transfers',
            'Review quarterly summary documents online',
            'Clear balance and transaction tracking',
          ],
          ctaLabel: 'Enroll in Online Access',
          ctaTo: '/register',
        },
        {
          id: 'goal-savings',
          name: 'Goal Savings',
          description:
            'Structured savings option for organizing targeted personal reserve balances.',
          features: [
            'View available and current balances in tabular format',
            'Filter transaction history by date range and credit/debit type',
            'Online alert preferences for balance updates',
          ],
          ctaLabel: 'Sign On',
          ctaTo: '/login',
        },
      ]}
    />
  );
}

export function CreditCardsPage() {
  return (
    <ProductPageTemplate
      title="Credit Cards"
      intro="Explore Wells Fargo Bank card options and online card management features."
      items={[
        {
          id: 'cash-back-card',
          name: 'Wells Fargo Cash Back Card',
          description:
            'Everyday credit card managed online with masked card details and lock controls.',
          features: [
            'Displays card type, nickname, masked last 4 digits, status, and expiry',
            'Includes online lock and unlock card controls',
            'Card replacement request workflow',
          ],
          ctaLabel: 'Sign On to Manage Cards',
          ctaTo: '/login',
        },
        {
          id: 'everyday-card',
          name: 'WELLS FARGO Everyday Card',
          description:
            'Straightforward card option with online activity monitoring and dispute support.',
          features: [
            'Masked card presentation to protect card credentials',
            'Guided transaction dispute submission flow',
            'Consolidated online statement access',
          ],
          ctaLabel: 'Enroll in Online Access',
          ctaTo: '/register',
        },
      ]}
    />
  );
}

export function LoansPage() {
  return (
    <ProductPageTemplate
      title="Loans"
      intro="Read general information about Wells Fargo Bank  lending categories."
      items={[
        {
          id: 'home-lending',
          name: 'Home Mortgage Information',
          description:
            'Overview of standard residential financing options and support channels.',
          features: [
            'Clear documentation guidance for prospective borrowers',
            'Dedicated online support for general mortgage questions',
            'Integrated access from your online banking profile',
          ],
          ctaLabel: 'Contact Support',
          ctaTo: '/contact',
        },
        {
          id: 'personal-installment',
          name: 'Personal Installment Overview',
          description:
            'Summary of fixed-term personal borrowing options and repayment tracking.',
          features: [
            'Predictable monthly schedule overview',
            'Online help topics and inquiry support',
            'Straightforward account management tools',
          ],
          ctaLabel: 'Visit Help Center',
          ctaTo: '/help',
        },
      ]}
    />
  );
}

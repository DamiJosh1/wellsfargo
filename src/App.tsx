/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { BankProvider } from './services/bankStore';
import {
  AdminLayout,
  AuthLayout,
  BankingLayout,
  PublicLayout,
} from './components/layout/Layouts';
import { LoadingState } from './components/ui/FeedbackAndData';

// Public pages
import HomePage from './pages/public/HomePage';
import {
  CheckingPage,
  CreditCardsPage,
  LoansPage,
  PersonalPage,
  SavingsPage,
} from './pages/public/ProductPages';
import {
  AboutPage,
  ContactPage,
  PrivacyPage,
  PublicHelpPage,
  SecurityPage,
  TermsPage,
} from './pages/public/InfoPages';

// Auth pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import {
  ForgotPasswordPage,
  ForgotUsernamePage,
  ResetPasswordPage,
  VerifyIdentityPage,
  VerifyOtpPage,
} from './pages/auth/RecoveryPages';

// Customer banking pages (lazy-loaded route chunks)
const DashboardOverviewPage = lazy(() => import('./pages/dashboard/DashboardOverviewPage'));
const AccountsListPage = lazy(() =>
  import('./pages/dashboard/AccountsPages').then((m) => ({ default: m.AccountsListPage }))
);
const AccountDetailPage = lazy(() =>
  import('./pages/dashboard/AccountsPages').then((m) => ({ default: m.AccountDetailPage }))
);
const TransactionsListPage = lazy(() =>
  import('./pages/dashboard/TransactionsPages').then((m) => ({
    default: m.TransactionsListPage,
  }))
);
const TransactionDetailPage = lazy(() =>
  import('./pages/dashboard/TransactionsPages').then((m) => ({
    default: m.TransactionDetailPage,
  }))
);
const TransferCenterPage = lazy(() =>
  import('./pages/dashboard/TransfersPages').then((m) => ({
    default: m.TransferCenterPage,
  }))
);
const InternalTransferPage = lazy(() =>
  import('./pages/dashboard/TransfersPages').then((m) => ({
    default: m.InternalTransferPage,
  }))
);
const ExternalTransferPage = lazy(() =>
  import('./pages/dashboard/TransfersPages').then((m) => ({
    default: m.ExternalTransferPage,
  }))
);
const BillPayPage = lazy(() => import('./pages/dashboard/BillPayPage'));
const CardsListPage = lazy(() =>
  import('./pages/dashboard/CardsPages').then((m) => ({ default: m.CardsListPage }))
);
const CardDetailPage = lazy(() =>
  import('./pages/dashboard/CardsPages').then((m) => ({ default: m.CardDetailPage }))
);
const StatementsPage = lazy(() => import('./pages/dashboard/StatementsPage'));
const ProfilePage = lazy(() =>
  import('./pages/dashboard/ProfileAndSettingsPages').then((m) => ({
    default: m.ProfilePage,
  }))
);
const SettingsPage = lazy(() =>
  import('./pages/dashboard/ProfileAndSettingsPages').then((m) => ({
    default: m.SettingsPage,
  }))
);
const DashboardHelpPage = lazy(() =>
  import('./pages/dashboard/SupportAndDisputePages').then((m) => ({
    default: m.DashboardHelpPage,
  }))
);
const MessagesPage = lazy(() =>
  import('./pages/dashboard/SupportAndDisputePages').then((m) => ({
    default: m.MessagesPage,
  }))
);
const DisputeNewPage = lazy(() =>
  import('./pages/dashboard/SupportAndDisputePages').then((m) => ({
    default: m.DisputeNewPage,
  }))
);
const DisputeDetailPage = lazy(() =>
  import('./pages/dashboard/SupportAndDisputePages').then((m) => ({
    default: m.DisputeDetailPage,
  }))
);

// Admin pages (lazy-loaded route chunks)
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminCustomersPage = lazy(() =>
  import('./pages/admin/AdminCustomerAccountPages').then((m) => ({
    default: m.AdminCustomersPage,
  }))
);
const AdminCustomerDetailPage = lazy(() =>
  import('./pages/admin/AdminCustomerAccountPages').then((m) => ({
    default: m.AdminCustomerDetailPage,
  }))
);
const AdminAccountsPage = lazy(() =>
  import('./pages/admin/AdminCustomerAccountPages').then((m) => ({
    default: m.AdminAccountsPage,
  }))
);
const AdminTransactionsPage = lazy(() =>
  import('./pages/admin/AdminLedgerPages').then((m) => ({
    default: m.AdminTransactionsPage,
  }))
);
const AdminTransfersPage = lazy(() =>
  import('./pages/admin/AdminLedgerPages').then((m) => ({
    default: m.AdminTransfersPage,
  }))
);
const AdminApplicationsPage = lazy(() =>
  import('./pages/admin/AdminQueuePages').then((m) => ({
    default: m.AdminApplicationsPage,
  }))
);
const AdminDisputesPage = lazy(() =>
  import('./pages/admin/AdminQueuePages').then((m) => ({
    default: m.AdminDisputesPage,
  }))
);
const AdminAuditLogsPage = lazy(() =>
  import('./pages/admin/AdminAuditAndSettingsPages').then((m) => ({
    default: m.AdminAuditLogsPage,
  }))
);
const AdminSettingsPage = lazy(() =>
  import('./pages/admin/AdminAuditAndSettingsPages').then((m) => ({
    default: m.AdminSettingsPage,
  }))
);

import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BankProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-8">
              <LoadingState label="Loading DAMIJOSH BANK page..." />
            </div>
          }
        >
          <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/personal" element={<PersonalPage />} />
              <Route path="/checking" element={<CheckingPage />} />
              <Route path="/savings" element={<SavingsPage />} />
              <Route path="/credit-cards" element={<CreditCardsPage />} />
              <Route path="/loans" element={<LoansPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/help" element={<PublicHelpPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
            </Route>

            {/* Authentication Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-username" element={<ForgotUsernamePage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verify-identity" element={<VerifyIdentityPage />} />
              <Route path="/verify-otp" element={<VerifyOtpPage />} />
            </Route>

            {/* Protected Customer Routes */}
            <Route path="/dashboard" element={<BankingLayout />}>
              <Route index element={<DashboardOverviewPage />} />
              <Route path="accounts" element={<AccountsListPage />} />
              <Route path="accounts/:id" element={<AccountDetailPage />} />
              <Route path="transactions" element={<TransactionsListPage />} />
              <Route path="transactions/:id" element={<TransactionDetailPage />} />
              <Route path="transfers" element={<TransferCenterPage />} />
              <Route path="transfers/internal" element={<InternalTransferPage />} />
              <Route path="transfers/external" element={<ExternalTransferPage />} />
              <Route path="bill-pay" element={<BillPayPage />} />
              <Route path="cards" element={<CardsListPage />} />
              <Route path="cards/:id" element={<CardDetailPage />} />
              <Route
                path="statements"
                element={<StatementsPage mode="statements" />}
              />
              <Route
                path="documents"
                element={<StatementsPage mode="documents" />}
              />
              <Route path="profile" element={<ProfilePage />} />
              <Route path="settings" element={<SettingsPage />} />
              <Route path="help" element={<DashboardHelpPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="disputes/new" element={<DisputeNewPage />} />
              <Route path="disputes/:id" element={<DisputeDetailPage />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="customers/:id" element={<AdminCustomerDetailPage />} />
              <Route path="accounts" element={<AdminAccountsPage />} />
              <Route path="transactions" element={<AdminTransactionsPage />} />
              <Route path="transfers" element={<AdminTransfersPage />} />
              <Route path="applications" element={<AdminApplicationsPage />} />
              <Route path="disputes" element={<AdminDisputesPage />} />
              <Route path="audit-logs" element={<AdminAuditLogsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </BankProvider>
  );
}

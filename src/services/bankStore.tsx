import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AccountStatus,
  ApplicationStatus,
  AuditLogEntry,
  BankAccount,
  BillPayee,
  BillPayPreviewRecord,
  CustomerRecord,
  DemoApplication,
  DemoCard,
  DisputeCase,
  DisputeStatus,
  ExternalRecipient,
  NotificationPreferences,
  SecurityEvent,
  SessionUser,
  StatementDocument,
  SupportMessage,
  SupportTicket,
  TransactionRecord,
  TransferRecord,
  TransferReviewStatus,
  TrustedDevice,
} from '../types/banking';
import {
  DEMO_USERS,
  SEED_ACCOUNTS,
  SEED_APPLICATIONS,
  SEED_AUDIT_LOGS,
  SEED_BILL_PAYEES,
  SEED_CARDS,
  SEED_CUSTOMERS,
  SEED_DISPUTES,
  SEED_EXTERNAL_RECIPIENTS,
  SEED_MESSAGES,
  SEED_NOTIFICATION_PREFS,
  SEED_SECURITY_EVENTS,
  SEED_STATEMENTS,
  SEED_TICKETS,
  SEED_TRANSACTIONS,
  SEED_TRANSFERS,
  SEED_TRUSTED_DEVICES,
} from '../data/mockSeed';
import { generateDemoRef, maskEmail, maskPhone } from '../utils/formatters';

const SESSION_KEY = 'damijosh_demo_session_v1';

export const TRANSFER_FAILURE_TITLE = "We couldn't process your transfer";
export const TRANSFER_FAILURE_MESSAGE =
  "We're unable to complete this transfer right now. Please try again later. No money has been transferred.";

interface BankContextValue {
  sessionUser: SessionUser | null;
  rememberedUsername: string;
  customers: CustomerRecord[];
  accounts: BankAccount[];
  transactions: TransactionRecord[];
  transfers: TransferRecord[];
  externalRecipients: ExternalRecipient[];
  payees: BillPayee[];
  billPreviews: BillPayPreviewRecord[];
  cards: DemoCard[];
  statements: StatementDocument[];
  trustedDevices: TrustedDevice[];
  securityEvents: SecurityEvent[];
  notificationPrefs: NotificationPreferences;
  messages: SupportMessage[];
  tickets: SupportTicket[];
  disputes: DisputeCase[];
  applications: DemoApplication[];
  auditLogs: AuditLogEntry[];
  balancesHidden: boolean;
  toggleBalancesHidden: () => void;

  signInDemo: (params: {
    username: string;
    password: string;
    rememberUsername?: boolean;
  }) => { ok: boolean; error?: string; user?: SessionUser };
  signOutDemo: () => void;
  registerDemoUser: (params: {
    fullName: string;
    email: string;
    phone: string;
    username: string;
  }) => SessionUser;
  resetDemoPasswordLocal: (usernameOrEmail: string) => boolean;

  runInternalTransfer: (params: {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
    memo: string;
  }) => { ok: boolean; error?: string; referenceId?: string };

  addPayee: (payee: Omit<BillPayee, 'id'>) => void;
  updatePayee: (id: string, updates: Partial<BillPayee>) => void;
  removePayee: (id: string) => void;
  recordBillPreview: (preview: Omit<BillPayPreviewRecord, 'id' | 'referenceId'>) => string;

  toggleCardLock: (cardId: string) => void;
  requestCardReplacementPreview: (cardId: string) => void;

  updateProfileDemo: (updates: {
    preferredName: string;
    maskedEmail: string;
    maskedPhone: string;
  }) => void;
  updateNotificationPrefs: (prefs: NotificationPreferences) => void;
  removeTrustedDevice: (deviceId: string) => void;
  recordDemoPasswordChange: () => void;

  markMessageRead: (messageId: string) => void;
  createSupportTicket: (params: {
    topic: string;
    subject: string;
    message: string;
  }) => string;
  createDisputeCase: (params: {
    transactionId: string;
    reason: string;
    explanation: string;
  }) => string;

  // Admin actions
  updateAccountStatusAdmin: (accountId: string, status: AccountStatus, reason: string) => void;
  reviewTransferAdmin: (transferId: string, status: TransferReviewStatus, reason: string) => void;
  updateApplicationStatusAdmin: (
    appId: string,
    status: ApplicationStatus,
    reason: string
  ) => void;
  updateDisputeAdmin: (
    disputeId: string,
    status: DisputeStatus,
    internalNote: string
  ) => void;
  resetAllDemoData: () => void;
}

const BankContext = createContext<BankContextValue | null>(null);

function loadInitialSession(): SessionUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionUser;
    if (parsed && (parsed.role === 'customer' || parsed.role === 'admin') && parsed.id) {
      if (parsed.id === DEMO_USERS.customer.id) {
        return DEMO_USERS.customer;
      }
      return parsed;
    }
  } catch {
    // ignore storage read errors
  }
  return null;
}

export function BankProvider({ children }: { children: React.ReactNode }) {
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(loadInitialSession);
  const [rememberedUsername, setRememberedUsername] = useState<string>('');
  const [registeredUser, setRegisteredUser] = useState<SessionUser | null>(null);

  const [customers, setCustomers] = useState<CustomerRecord[]>(SEED_CUSTOMERS);
  const [accounts, setAccounts] = useState<BankAccount[]>(SEED_ACCOUNTS);
  const [transactions, setTransactions] = useState<TransactionRecord[]>(SEED_TRANSACTIONS);
  const [transfers, setTransfers] = useState<TransferRecord[]>(SEED_TRANSFERS);
  const [externalRecipients] = useState<ExternalRecipient[]>(SEED_EXTERNAL_RECIPIENTS);
  const [payees, setPayees] = useState<BillPayee[]>(SEED_BILL_PAYEES);
  const [billPreviews, setBillPreviews] = useState<BillPayPreviewRecord[]>([]);
  const [cards, setCards] = useState<DemoCard[]>(SEED_CARDS);
  const [statements] = useState<StatementDocument[]>(SEED_STATEMENTS);
  const [trustedDevices, setTrustedDevices] = useState<TrustedDevice[]>(SEED_TRUSTED_DEVICES);
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>(SEED_SECURITY_EVENTS);
  const [notificationPrefs, setNotificationPrefs] =
    useState<NotificationPreferences>(SEED_NOTIFICATION_PREFS);
  const [messages, setMessages] = useState<SupportMessage[]>(SEED_MESSAGES);
  const [tickets, setTickets] = useState<SupportTicket[]>(SEED_TICKETS);
  const [disputes, setDisputes] = useState<DisputeCase[]>(SEED_DISPUTES);
  const [applications, setApplications] = useState<DemoApplication[]>(SEED_APPLICATIONS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(SEED_AUDIT_LOGS);
  const [balancesHidden, setBalancesHidden] = useState<boolean>(false);

  const toggleBalancesHidden = () => {
    setBalancesHidden((prev) => !prev);
  };

  useEffect(() => {
    try {
      if (sessionUser) {
        // Store only safe non-credential session metadata
        const safeSession: SessionUser = {
          id: sessionUser.id,
          username: sessionUser.username,
          displayName: sessionUser.displayName,
          firstName: sessionUser.firstName,
          role: sessionUser.role,
          maskedEmail: sessionUser.maskedEmail,
          maskedPhone: sessionUser.maskedPhone,
          customerId: sessionUser.customerId,
        };
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeSession));
      } else {
        sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage write errors
    }
  }, [sessionUser]);

  const appendAuditLog = (action: string, recordReference: string, reason: string) => {
    const now = new Date();
    const timestamp = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    const entry: AuditLogEntry = {
      id: generateDemoRef('AUD'),
      timestamp,
      actor: sessionUser?.username || 'account.admin',
      action,
      recordReference,
      reason: reason.trim() || 'Administrative update',
    };
    setAuditLogs((prev) => [entry, ...prev]);
  };

  const signInDemo: BankContextValue['signInDemo'] = ({
    username,
    password,
    rememberUsername,
  }) => {
    const cleanUser = username.trim().toLowerCase();
    if (!cleanUser) {
      return { ok: false, error: 'Please enter your username.' };
    }
    if (!password || password.length < 12) {
      return {
        ok: false,
        error: 'Please enter a password of at least 12 characters.',
      };
    }

    let matchedUser: SessionUser | null = null;
    if (cleanUser === DEMO_USERS.admin.username.toLowerCase()) {
      if (password.length < 8) {
        return {
          ok: false,
          error: 'Admin sign-on requires at least 8 characters.',
        };
      }
      matchedUser = DEMO_USERS.admin;
    } else if (
      registeredUser &&
      cleanUser === registeredUser.username.toLowerCase()
    ) {
      matchedUser = registeredUser;
    } else if (cleanUser === DEMO_USERS.customer.username.toLowerCase()) {
      if (password !== 'Godsentmike1') {
        return {
          ok: false,
          error: 'Unable to sign on with those credentials.',
        };
      }
      matchedUser = DEMO_USERS.customer;
    } else {
      return {
        ok: false,
        error: 'We could not recognize that username. Check your entry or enroll in online access.',
      };
    }

    if (rememberUsername) {
      setRememberedUsername(matchedUser.username);
    } else {
      setRememberedUsername('');
    }

    setSessionUser(matchedUser);
    const now = new Date();
    setSecurityEvents((prev) => [
      {
        id: generateDemoRef('SEC'),
        timestamp: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
        event: 'Account sign-in completed',
        locationLabel: 'Web Session',
        status: 'Success',
      },
      ...prev,
    ]);

    return { ok: true, user: matchedUser };
  };

  const signOutDemo = () => {
    setSessionUser(null);
  };

  const registerDemoUser: BankContextValue['registerDemoUser'] = ({
    fullName,
    email,
    phone,
    username,
  }) => {
    const firstName = fullName.trim().split(/\s+/)[0] || 'Mikhail';
    const newCustomerId = 'CUST-1042';
    const created: SessionUser = {
      id: generateDemoRef('USR'),
      username: username.trim(),
      displayName: fullName.trim(),
      firstName,
      role: 'customer',
      maskedEmail: maskEmail(email.trim()),
      maskedPhone: maskPhone(phone.trim()),
      customerId: newCustomerId,
    };
    setRegisteredUser(created);
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === newCustomerId
          ? {
              ...c,
              displayName: created.displayName,
              fullName: created.displayName,
              preferredName: created.firstName,
              maskedEmail: created.maskedEmail,
              maskedPhone: created.maskedPhone,
            }
          : c
      )
    );
    return created;
  };

  const resetDemoPasswordLocal = (usernameOrEmail: string) => {
    if (!usernameOrEmail.trim()) return false;
    const now = new Date();
    setSecurityEvents((prev) => [
      {
        id: generateDemoRef('SEC'),
        timestamp: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
        event: 'Password updated',
        locationLabel: 'Web Session',
        status: 'Notice',
      },
      ...prev,
    ]);
    return true;
  };

  // Every transfer attempt fails cleanly without altering balances, transactions, or transfer records.
  const runInternalTransfer: BankContextValue['runInternalTransfer'] = ({
    fromAccountId,
    toAccountId,
    amount,
  }) => {
    if (fromAccountId === toAccountId) {
      return { ok: false, error: 'Source and destination accounts must be different.' };
    }
    const source = accounts.find((a) => a.id === fromAccountId);
    const dest = accounts.find((a) => a.id === toAccountId);
    if (!source || !dest) {
      return { ok: false, error: 'Selected accounts could not be found.' };
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      return { ok: false, error: 'Enter a positive numeric amount.' };
    }
    if (amount > source.availableBalance) {
      return { ok: false, error: 'Amount exceeds available balance.' };
    }

    return { ok: false, error: TRANSFER_FAILURE_MESSAGE };
  };

  const addPayee = (payee: Omit<BillPayee, 'id'>) => {
    setPayees((prev) => [...prev, { ...payee, id: generateDemoRef('PAY') }]);
  };

  const updatePayee = (id: string, updates: Partial<BillPayee>) => {
    setPayees((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  };

  const removePayee = (id: string) => {
    setPayees((prev) => prev.filter((p) => p.id !== id));
  };

  const recordBillPreview: BankContextValue['recordBillPreview'] = (preview) => {
    const referenceId = generateDemoRef('BP');
    setBillPreviews((prev) => [
      { ...preview, id: generateDemoRef('BP'), referenceId },
      ...prev,
    ]);
    return referenceId;
  };

  const toggleCardLock = (cardId: string) => {
    setCards((prev) =>
      prev.map((c) =>
        c.id === cardId
          ? { ...c, status: c.status === 'Active' ? 'Locked' : 'Active' }
          : c
      )
    );
  };

  const requestCardReplacementPreview = (cardId: string) => {
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, replacementRequested: true } : c))
    );
  };

  const updateProfileDemo: BankContextValue['updateProfileDemo'] = ({
    preferredName,
    maskedEmail: nextEmail,
    maskedPhone: nextPhone,
  }) => {
    setSessionUser((prev) =>
      prev
        ? {
            ...prev,
            firstName: preferredName.trim() || prev.firstName,
            maskedEmail: nextEmail.trim() || prev.maskedEmail,
            maskedPhone: nextPhone.trim() || prev.maskedPhone,
          }
        : prev
    );
    if (sessionUser?.customerId) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === sessionUser.customerId
            ? {
                ...c,
                preferredName: preferredName.trim() || c.preferredName,
                maskedEmail: nextEmail.trim() || c.maskedEmail,
                maskedPhone: nextPhone.trim() || c.maskedPhone,
              }
            : c
        )
      );
    }
  };

  const updateNotificationPrefs = (prefs: NotificationPreferences) => {
    setNotificationPrefs(prefs);
  };

  const removeTrustedDevice = (deviceId: string) => {
    setTrustedDevices((prev) => prev.filter((d) => d.id !== deviceId));
  };

  const recordDemoPasswordChange = () => {
    const now = new Date();
    setSecurityEvents((prev) => [
      {
        id: generateDemoRef('SEC'),
        timestamp: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
        event: 'Password updated',
        locationLabel: 'Web Session',
        status: 'Notice',
      },
      ...prev,
    ]);
  };

  const markMessageRead = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, unread: false } : m))
    );
  };

  const createSupportTicket: BankContextValue['createSupportTicket'] = ({
    topic,
    subject,
    message,
  }) => {
    const referenceId = generateDemoRef('SUP');
    const now = new Date();
    setTickets((prev) => [
      {
        id: generateDemoRef('TCK'),
        referenceId,
        topic,
        subject: subject.trim(),
        message: message.trim(),
        createdAt: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
        status: 'Open',
      },
      ...prev,
    ]);
    return referenceId;
  };

  const createDisputeCase: BankContextValue['createDisputeCase'] = ({
    transactionId,
    reason,
    explanation,
  }) => {
    const tx = transactions.find((t) => t.id === transactionId);
    const referenceId = generateDemoRef('DSP');
    const newCase: DisputeCase = {
      id: generateDemoRef('DSP'),
      referenceId,
      customerId: sessionUser?.customerId || 'CUST-1042',
      transactionId,
      transactionDescription: tx?.description || 'Transaction',
      transactionAmount: tx?.amount || 0,
      reason,
      explanation: explanation.trim(),
      createdAt: '2026-11-20',
      status: 'Submitted',
    };
    setDisputes((prev) => [newCase, ...prev]);
    return referenceId;
  };

  const updateAccountStatusAdmin = (
    accountId: string,
    status: AccountStatus,
    reason: string
  ) => {
    setAccounts((prev) => prev.map((a) => (a.id === accountId ? { ...a, status } : a)));
    appendAuditLog(`Account Status → ${status}`, accountId, reason);
  };

  const reviewTransferAdmin = (
    transferId: string,
    status: TransferReviewStatus,
    reason: string
  ) => {
    const trf = transfers.find((t) => t.id === transferId);
    setTransfers((prev) => prev.map((t) => (t.id === transferId ? { ...t, status } : t)));
    appendAuditLog(`Transfer Marked ${status}`, trf?.referenceId || transferId, reason);
  };

  const updateApplicationStatusAdmin = (
    appId: string,
    status: ApplicationStatus,
    reason: string
  ) => {
    const app = applications.find((a) => a.id === appId);
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, demoStatus: status } : a))
    );
    appendAuditLog(`Application → ${status}`, app?.referenceId || appId, reason);
  };

  const updateDisputeAdmin = (
    disputeId: string,
    status: DisputeStatus,
    internalNote: string
  ) => {
    const dsp = disputes.find((d) => d.id === disputeId);
    setDisputes((prev) =>
      prev.map((d) =>
        d.id === disputeId
          ? { ...d, status, internalNote: internalNote.trim() || d.internalNote }
          : d
      )
    );
    appendAuditLog(`Dispute → ${status}`, dsp?.referenceId || disputeId, internalNote);
  };

  const resetAllDemoData = () => {
    setCustomers(SEED_CUSTOMERS);
    setAccounts(SEED_ACCOUNTS);
    setTransactions(SEED_TRANSACTIONS);
    setTransfers(SEED_TRANSFERS);
    setPayees(SEED_BILL_PAYEES);
    setBillPreviews([]);
    setCards(SEED_CARDS);
    setTrustedDevices(SEED_TRUSTED_DEVICES);
    setSecurityEvents(SEED_SECURITY_EVENTS);
    setNotificationPrefs(SEED_NOTIFICATION_PREFS);
    setMessages(SEED_MESSAGES);
    setTickets(SEED_TICKETS);
    setDisputes(SEED_DISPUTES);
    setApplications(SEED_APPLICATIONS);
    setAuditLogs(SEED_AUDIT_LOGS);
    appendAuditLog('Session Data Reset', 'SYSTEM', 'Admin reset session records');
  };

  return (
    <BankContext.Provider
      value={{
        sessionUser,
        rememberedUsername,
        customers,
        accounts,
        transactions,
        transfers,
        externalRecipients,
        payees,
        billPreviews,
        cards,
        statements,
        trustedDevices,
        securityEvents,
        notificationPrefs,
        messages,
        tickets,
        disputes,
        applications,
        auditLogs,
        balancesHidden,
        toggleBalancesHidden,
        signInDemo,
        signOutDemo,
        registerDemoUser,
        resetDemoPasswordLocal,
        runInternalTransfer,
        addPayee,
        updatePayee,
        removePayee,
        recordBillPreview,
        toggleCardLock,
        requestCardReplacementPreview,
        updateProfileDemo,
        updateNotificationPrefs,
        removeTrustedDevice,
        recordDemoPasswordChange,
        markMessageRead,
        createSupportTicket,
        createDisputeCase,
        updateAccountStatusAdmin,
        reviewTransferAdmin,
        updateApplicationStatusAdmin,
        updateDisputeAdmin,
        resetAllDemoData,
      }}
    >
      {children}
    </BankContext.Provider>
  );
}

export function useBankStore() {
  const ctx = useContext(BankContext);
  if (!ctx) {
    throw new Error('useBankStore must be used within BankProvider');
  }
  return ctx;
}

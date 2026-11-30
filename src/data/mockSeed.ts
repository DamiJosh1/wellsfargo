import {
  AuditLogEntry,
  BankAccount,
  BillPayee,
  CustomerRecord,
  DemoApplication,
  DemoCard,
  DisputeCase,
  ExternalRecipient,
  NotificationPreferences,
  SecurityEvent,
  SessionUser,
  StatementDocument,
  SupportMessage,
  SupportTicket,
  TransactionRecord,
  TransferRecord,
  TrustedDevice,
} from '../types/banking';

export const DEMO_USERS: Record<string, SessionUser> = {
  customer: {
    id: 'usr-cust-01',
    username: 'Doctormike0001111@gmail.com',
    displayName: 'Mikhail',
    firstName: 'Mikhail',
    role: 'customer',
    maskedEmail: 'do***@gmail.com',
    maskedPhone: '(***) ***-4821',
    customerId: 'CUST-1042',
  },
  admin: {
    id: 'usr-admin-01',
    username: 'damijosh.admin',
    displayName: 'Alex Mercer',
    firstName: 'Alex',
    role: 'admin',
    maskedEmail: 'op***@damijosh.test',
    maskedPhone: '(***) ***-9001',
  },
};

export const SEED_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'CUST-1042',
    displayName: 'Mikhail',
    fullName: 'Mikhail',
    preferredName: 'Mikhail',
    maskedEmail: 'mi***@example.test',
    maskedPhone: '(***) ***-4821',
    demoStatus: 'Active',
    joinedDate: '2023-04-12',
  },
  {
    id: 'CUST-1089',
    displayName: 'Elena Vance',
    fullName: 'Elena R. Vance',
    preferredName: 'Elena',
    maskedEmail: 'el***@example.test',
    maskedPhone: '(***) ***-7319',
    demoStatus: 'Active',
    joinedDate: '2024-01-19',
  },
  {
    id: 'CUST-1104',
    displayName: 'Marcus Chen',
    fullName: 'Marcus T. Chen',
    preferredName: 'Marcus',
    maskedEmail: 'ma***@example.test',
    maskedPhone: '(***) ***-2056',
    demoStatus: 'In Review',
    joinedDate: '2025-08-03',
  },
];

export const SEED_ACCOUNTS: BankAccount[] = [
  {
    id: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    nickname: 'Everyday Checking',
    type: 'Checking',
    maskedNumber: '•••••423',
    availableBalance: 78500.05,
    currentBalance: 78500.05,
    status: 'Active',
    openedLabel: 'Checking Account · Active',
  },
  {
    id: 'ACC-SAV-9104',
    customerId: 'CUST-1042',
    nickname: 'Primary Reserve Savings',
    type: 'Savings',
    maskedNumber: '••••9104',
    availableBalance: 119745.01,
    currentBalance: 119745.01,
    status: 'Active',
    openedLabel: 'Savings Account · Active',
  },
  {
    id: 'ACC-CHK-3318',
    customerId: 'CUST-1089',
    nickname: 'Household Checking',
    type: 'Checking',
    maskedNumber: '••••3318',
    availableBalance: 2190.15,
    currentBalance: 2190.15,
    status: 'Active',
    openedLabel: 'Checking Account · Active',
  },
  {
    id: 'ACC-SAV-6640',
    customerId: 'CUST-1104',
    nickname: 'Goal Savings',
    type: 'Savings',
    maskedNumber: '••••6640',
    availableBalance: 8400.00,
    currentBalance: 8400.00,
    status: 'Restricted',
    openedLabel: 'Savings Account · Restricted',
  },
];

export const SEED_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TX-9001',
    referenceId: 'TX-9001',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-09-13',
    dateTime: '2026-09-13 19:50',
    description: 'Account Debit',
    category: 'Transfer & Debit',
    type: 'Debit',
    amount: 19500.00,
    runningBalance: 78500.05,
    status: 'Posted',
  },
  {
    id: 'TX-9008',
    referenceId: 'TX-9008',
    accountId: 'ACC-SAV-9104',
    customerId: 'CUST-1042',
    date: '2026-09-01',
    dateTime: '2026-09-01 07:00',
    description: 'Monthly Interest Credit',
    category: 'Interest',
    type: 'Credit',
    amount: 245.01,
    runningBalance: 119745.01,
    status: 'Posted',
  },
  {
    id: 'TX-9002',
    referenceId: 'TX-9002',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-31',
    dateTime: '2026-08-31 13:01',
    description: 'Account Debit',
    category: 'Account Activity',
    type: 'Debit',
    amount: 750.00,
    runningBalance: 98030.05,
    status: 'Posted',
  },
  {
    id: 'TX-9003',
    referenceId: 'TX-9003',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-24',
    dateTime: '2026-08-24 10:15',
    description: 'Account Credit',
    category: 'Deposit',
    type: 'Credit',
    amount: 9450.00,
    runningBalance: 98780.05,
    status: 'Posted',
  },
  {
    id: 'TX-9005',
    referenceId: 'TX-9005',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-18',
    dateTime: '2026-08-18 16:45',
    description: 'Oakwood Municipal Water',
    category: 'Utilities',
    type: 'Debit',
    amount: 62.15,
    runningBalance: 89330.05,
    status: 'Posted',
  },
  {
    id: 'TX-9004',
    referenceId: 'TX-9004',
    accountId: 'ACC-SAV-9104',
    customerId: 'CUST-1042',
    date: '2026-08-15',
    dateTime: '2026-08-15 11:20',
    description: 'Scheduled Savings Contribution',
    category: 'Transfer',
    type: 'Credit',
    amount: 2500.00,
    runningBalance: 119500.00,
    status: 'Posted',
  },
  {
    id: 'TX-9006',
    referenceId: 'TX-9006',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-12',
    dateTime: '2026-08-12 18:32',
    description: 'Harbor Hardware Supply',
    category: 'Home & Maintenance',
    type: 'Debit',
    amount: 129.50,
    runningBalance: 89392.20,
    status: 'Posted',
  },
  {
    id: 'TX-9007',
    referenceId: 'TX-9007',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-05',
    dateTime: '2026-08-05 08:00',
    description: 'Payroll Direct Credit',
    category: 'Income',
    type: 'Credit',
    amount: 4200.00,
    runningBalance: 89521.70,
    status: 'Posted',
  },
  {
    id: 'TX-9010',
    referenceId: 'TX-9010',
    accountId: 'ACC-CHK-4821',
    customerId: 'CUST-1042',
    date: '2026-08-01',
    dateTime: '2026-08-01 12:05',
    description: 'Westfield Electric Utility',
    category: 'Utilities',
    type: 'Debit',
    amount: 112.80,
    runningBalance: 85321.70,
    status: 'Posted',
  },
];

export const SEED_TRANSFERS: TransferRecord[] = [
  {
    id: 'TRF-501',
    referenceId: 'TRF-814220',
    customerId: 'CUST-1042',
    kind: 'Internal',
    fromAccountId: 'ACC-CHK-4821',
    fromAccountLabel: 'Everyday Checking (•••••423)',
    toAccountId: 'ACC-SAV-9104',
    toAccountLabel: 'Primary Reserve Savings (••••9104)',
    amount: 2500.00,
    memo: 'August reserve contribution',
    date: '2026-08-15',
    status: 'Posted',
  },
  {
    id: 'TRF-502',
    referenceId: 'TRF-773105',
    customerId: 'CUST-1042',
    kind: 'External',
    fromAccountId: 'ACC-CHK-4821',
    fromAccountLabel: 'Everyday Checking (•••••423)',
    toAccountLabel: 'Cedar Valley Credit Union (••••7712)',
    amount: 200.00,
    memo: 'Monthly external transfer',
    date: '2026-08-03',
    status: 'Posted',
  },
];

export const SEED_EXTERNAL_RECIPIENTS: ExternalRecipient[] = [
  {
    id: 'EXT-01',
    displayName: 'Mikhail',
    bankName: 'Cedar Valley Credit Union',
    maskedAccount: '••••7712',
  },
  {
    id: 'EXT-02',
    displayName: 'Taylor Brooks',
    bankName: 'Harbor National Bank',
    maskedAccount: '••••3095',
  },
];

export const SEED_BILL_PAYEES: BillPayee[] = [
  {
    id: 'PAY-101',
    companyName: 'Westfield Electric Utility',
    maskedReference: '••••8841',
    nextDueDate: '2026-12-01',
    status: 'Active',
  },
  {
    id: 'PAY-102',
    companyName: 'Oakwood Municipal Water',
    maskedReference: '••••2190',
    nextDueDate: '2026-12-05',
    status: 'Active',
  },
  {
    id: 'PAY-103',
    companyName: 'Metro Fiber Internet Co.',
    maskedReference: '••••5503',
    nextDueDate: '2026-12-10',
    status: 'Active',
  },
];

export const SEED_CARDS: DemoCard[] = [
  {
    id: 'CARD-101',
    customerId: 'CUST-1042',
    type: 'Debit Card',
    nickname: 'Everyday Checking Debit',
    lastFour: '6412',
    expiryMonthYear: '09/29',
    status: 'Active',
    linkedAccountId: 'ACC-CHK-4821',
    linkedAccountLabel: 'Everyday Checking (•••••423)',
  },
  {
    id: 'CARD-102',
    customerId: 'CUST-1042',
    type: 'Credit Card',
    nickname: 'Wells Fargo Back Card',
    lastFour: '3089',
    expiryMonthYear: '04/28',
    status: 'Active',
    linkedAccountId: 'ACC-CHK-4821',
    linkedAccountLabel: 'Everyday Checking (•••••423)',
  },
];

export const SEED_STATEMENTS: StatementDocument[] = [
  {
    id: 'DOC-2026-10-CHK',
    documentName: 'Monthly Account Statement — September 2026',
    accountId: 'ACC-CHK-4821',
    accountLabel: 'Everyday Checking (•••••423)',
    period: 'Sep 01, 2026 – Sep 30, 2026',
    year: '2026',
    dateAvailable: '2026-10-02',
  },
  {
    id: 'DOC-2026-09-CHK',
    documentName: 'Monthly Account Statement — August 2026',
    accountId: 'ACC-CHK-4821',
    accountLabel: 'Everyday Checking (•••••423)',
    period: 'Aug 01, 2026 – Aug 31, 2026',
    year: '2026',
    dateAvailable: '2026-09-02',
  },
  {
    id: 'DOC-2026-10-SAV',
    documentName: 'Quarterly Savings Summary — Q3 2026',
    accountId: 'ACC-SAV-9104',
    accountLabel: 'Primary Reserve Savings (••••9104)',
    period: 'Jul 01, 2026 – Sep 30, 2026',
    year: '2026',
    dateAvailable: '2026-10-05',
  },
  {
    id: 'DOC-2025-12-CHK',
    documentName: 'Year-End Account Summary — 2025',
    accountId: 'ACC-CHK-4821',
    accountLabel: 'Everyday Checking (•••••423)',
    period: 'Jan 01, 2025 – Dec 31, 2025',
    year: '2025',
    dateAvailable: '2026-01-12',
  },
];

export const SEED_TRUSTED_DEVICES: TrustedDevice[] = [
  {
    id: 'DEV-01',
    deviceName: 'Desktop Browser — Chrome',
    locationLabel: 'Metro Area',
    lastUsed: '2026-11-20 08:45',
  },
  {
    id: 'DEV-02',
    deviceName: 'Mobile Browser — Safari',
    locationLabel: 'Metro Area',
    lastUsed: '2026-11-17 19:10',
  },
];

export const SEED_SECURITY_EVENTS: SecurityEvent[] = [
  {
    id: 'SEC-01',
    timestamp: '2026-11-20 08:45',
    event: 'Account sign-in completed',
    locationLabel: 'Web Session',
    status: 'Success',
  },
  {
    id: 'SEC-02',
    timestamp: '2026-11-14 11:18',
    event: 'Notification preference updated',
    locationLabel: 'Web Session',
    status: 'Notice',
  },
  {
    id: 'SEC-03',
    timestamp: '2026-11-09 17:02',
    event: 'Account sign-in completed',
    locationLabel: 'Mobile Session',
    status: 'Success',
  },
];

export const SEED_NOTIFICATION_PREFS: NotificationPreferences = {
  emailAlerts: true,
  smsAlerts: false,
  pushAlerts: true,
  statementReadyNotice: true,
};

export const SEED_MESSAGES: SupportMessage[] = [
  {
    id: 'MSG-01',
    subject: 'September Statement Available',
    from: 'Wells Fargo Statements',
    date: '2026-10-02',
    unread: true,
    body: 'Your September 2026 statement for Everyday Checking (•••••423) is now available to review in the Statements & Documents section.',
  },
  {
    id: 'MSG-02',
    subject: 'Welcome to Wells Fargo Bank Online Banking',
    from: 'Wells Fargo Support',
    date: '2026-10-15',
    unread: false,
    body: 'Thank you for using Wells Fargo Bank Online Banking. You can review account balances, filter transaction history, download statements, and manage your card and alert preferences.',
  },
];

export const SEED_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-01',
    referenceId: 'SUP-3012',
    topic: 'Statements & Documents',
    subject: 'Question about monthly statement delivery',
    message: 'Checking how monthly account statements are organized by year and account.',
    createdAt: '2026-11-10 14:22',
    status: 'Open',
  },
];

export const SEED_DISPUTES: DisputeCase[] = [
  {
    id: 'DSP-01',
    referenceId: 'DSP-4410',
    customerId: 'CUST-1042',
    transactionId: 'TX-9006',
    transactionDescription: 'Harbor Hardware Supply',
    transactionAmount: 129.50,
    reason: 'Duplicate charge',
    explanation: 'Duplicate point-of-sale authorization observed on account statement.',
    createdAt: '2026-11-12',
    status: 'Under Review',
    internalNote: 'Initial merchant inquiry logged.',
  },
];

export const SEED_APPLICATIONS: DemoApplication[] = [
  {
    id: 'APP-01',
    referenceId: 'APP-701',
    applicantDisplayName: 'Samira Patel',
    product: 'Everyday Checking',
    submittedDate: '2026-11-18',
    demoStatus: 'Pending Review',
    notes: 'Online account enrollment request.',
  },
  {
    id: 'APP-02',
    referenceId: 'APP-702',
    applicantDisplayName: 'David Park',
    product: 'Primary Reserve Savings',
    submittedDate: '2026-11-15',
    demoStatus: 'Reviewed',
    notes: 'Reviewed in applications queue.',
  },
];

export const SEED_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-01',
    timestamp: '2026-11-19 10:15',
    actor: 'damijosh.admin',
    action: 'Application Reviewed',
    recordReference: 'APP-702',
    reason: 'Routine queue inspection',
  },
  {
    id: 'AUD-02',
    timestamp: '2026-11-18 15:40',
    actor: 'damijosh.admin',
    action: 'Dispute Status Updated',
    recordReference: 'DSP-4410',
    reason: 'Assigned to review queue',
  },
];

export const HELP_FAQS = [
  {
    id: 'faq-1',
    topic: 'Accounts & Balances',
    question: 'What is the difference between available and current balance?',
    answer:
      'Your current balance includes posted transactions, while your available balance reflects pending items or holds that affect funds available for withdrawal.',
  },
  {
    id: 'faq-2',
    topic: 'Transfers & Payments',
    question: 'How do I initiate an internal or external transfer?',
    answer:
      'Open Transfer & Pay from the main navigation, choose Between My Accounts or External Transfer, enter the required fields, and submit the form.',
  },
  {
    id: 'faq-3',
    topic: 'Cards & Security',
    question: 'What happens when I lock a card?',
    answer:
      'Locking a card updates its card status immediately in your Cards dashboard so you can review or unlock it at any time.',
  },
  {
    id: 'faq-4',
    topic: 'Statements & Documents',
    question: 'How can I filter and download my account statements?',
    answer:
      'Visit Statements in the navigation bar, filter by account or year, and select Download PDF next to any available statement period.',
  },
  {
    id: 'faq-5',
    topic: 'Profile & Privacy',
    question: 'How is sensitive account information protected in forms?',
    answer:
      'Email addresses, phone numbers, and card numbers are masked in the interface. Never include passwords, PINs, or full card numbers in support messages.',
  },
];

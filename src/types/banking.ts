export type UserRole = 'customer' | 'admin';

export interface SessionUser {
  id: string;
  username: string;
  displayName: string;
  firstName: string;
  role: UserRole;
  maskedEmail: string;
  maskedPhone: string;
  customerId?: string;
}

export type AccountType = 'Checking' | 'Savings';
export type AccountStatus = 'Active' | 'Restricted' | 'Closed';

export interface BankAccount {
  id: string;
  customerId: string;
  nickname: string;
  type: AccountType;
  maskedNumber: string;
  availableBalance: number;
  currentBalance: number;
  status: AccountStatus;
  openedLabel: string;
}

export type TransactionDirection = 'Credit' | 'Debit';
export type TransactionStatus = 'Posted' | 'Pending';

export interface TransactionRecord {
  id: string;
  referenceId: string;
  accountId: string;
  customerId: string;
  date: string;
  dateTime: string;
  description: string;
  category: string;
  type: TransactionDirection;
  amount: number;
  runningBalance: number;
  status: TransactionStatus;
}

export type TransferKind = 'Internal' | 'External';
export type TransferReviewStatus = 'Posted' | 'Reviewed' | 'Flagged' | 'Failed Attempt';

export interface TransferRecord {
  id: string;
  referenceId: string;
  customerId: string;
  kind: TransferKind;
  fromAccountId: string;
  fromAccountLabel: string;
  toAccountId?: string;
  toAccountLabel: string;
  amount: number;
  memo: string;
  date: string;
  status: TransferReviewStatus;
}

export interface ExternalRecipient {
  id: string;
  displayName: string;
  bankName: string;
  maskedAccount: string;
}

export interface BillPayee {
  id: string;
  companyName: string;
  maskedReference: string;
  nextDueDate: string;
  status: 'Active' | 'Paused';
}

export interface BillPayPreviewRecord {
  id: string;
  referenceId: string;
  payeeId: string;
  payeeName: string;
  fromAccountLabel: string;
  amount: number;
  scheduledDate: string;
  memo: string;
}

export type CardType = 'Debit Card' | 'Credit Card';
export type CardStatus = 'Active' | 'Locked';

export interface DemoCard {
  id: string;
  customerId: string;
  type: CardType;
  nickname: string;
  lastFour: string;
  expiryMonthYear: string;
  status: CardStatus;
  linkedAccountId: string;
  linkedAccountLabel: string;
  replacementRequested?: boolean;
}

export interface StatementDocument {
  id: string;
  documentName: string;
  accountId: string;
  accountLabel: string;
  period: string;
  year: string;
  dateAvailable: string;
}

export interface TrustedDevice {
  id: string;
  deviceName: string;
  locationLabel: string;
  lastUsed: string;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  event: string;
  locationLabel: string;
  status: 'Success' | 'Notice';
}

export interface NotificationPreferences {
  emailAlerts: boolean;
  smsAlerts: boolean;
  pushAlerts: boolean;
  statementReadyNotice: boolean;
}

export interface SupportMessage {
  id: string;
  subject: string;
  from: string;
  date: string;
  unread: boolean;
  body: string;
}

export interface SupportTicket {
  id: string;
  referenceId: string;
  topic: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'Open';
}

export type DisputeStatus = 'Submitted' | 'Under Review' | 'Resolved';

export interface DisputeCase {
  id: string;
  referenceId: string;
  customerId: string;
  transactionId: string;
  transactionDescription: string;
  transactionAmount: number;
  reason: string;
  explanation: string;
  createdAt: string;
  status: DisputeStatus;
  internalNote?: string;
}

export interface CustomerRecord {
  id: string;
  displayName: string;
  fullName: string;
  preferredName: string;
  maskedEmail: string;
  maskedPhone: string;
  demoStatus: 'Active' | 'In Review';
  joinedDate: string;
}

export type ApplicationStatus = 'Pending Review' | 'Reviewed' | 'Info Requested' | 'Declined';

export interface DemoApplication {
  id: string;
  referenceId: string;
  applicantDisplayName: string;
  product: string;
  submittedDate: string;
  demoStatus: ApplicationStatus;
  notes: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  recordReference: string;
  reason: string;
}

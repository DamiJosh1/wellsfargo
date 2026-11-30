import { TransactionDirection } from '../types/banking';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatSignedCurrency(amount: number, type: TransactionDirection): string {
  const formatted = formatCurrency(Math.abs(amount));
  return type === 'Credit' ? `+${formatted}` : `-${formatted}`;
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '—';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const [year, month, day] = parts;
  return `${month}/${day}/${year}`;
}

export function generateDemoRef(prefix = 'REF'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${num}`;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return 'u***@example.test';
  const visible = local.slice(0, 2);
  return `${visible}***@${domain}`;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const last4 = digits.slice(-4) || '0000';
  return `(***) ***-${last4}`;
}

/**
 * Generates a single-page PDF summary document for the Statements download action.
 */
export function downloadDemoStatementPdf(params: {
  documentName: string;
  accountLabel: string;
  period: string;
  dateAvailable: string;
}) {
  const lines = [
    'WELLS FARGO BANK — ACCOUNT STATEMENT SUMMARY',
    '------------------------------------------------------------',
    `Document: ${params.documentName}`,
    `Account: ${params.accountLabel}`,
    `Statement Period: ${params.period}`,
    `Date Available: ${params.dateAvailable}`,
    '------------------------------------------------------------',
    'Generated from WELLS FARGO BANK Online Banking.',
  ];

  const escapePdfText = (txt: string) =>
    txt.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  let streamContent = 'BT\n/F1 14 Tf\n50 740 Td\n';
  lines.forEach((line, idx) => {
    if (idx === 1) {
      streamContent += '/F1 11 Tf\n0 -24 Td\n';
    } else if (idx > 1) {
      streamContent += '/F1 10 Tf\n0 -18 Td\n';
    }
    streamContent += `(${escapePdfText(line)}) Tj\n`;
  });
  streamContent += 'ET\n';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${params.documentName.replace(/[^a-zA-Z0-9-_]/g, '_')}.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

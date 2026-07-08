import type { Learner, PaymentTransaction } from '../types';
import { learners } from './learners';

/**
 * Mock payment transactions for the Payments page.
 *
 * Three kinds of rows, mirroring the real ingestion flow:
 *  - csv_upload + learnerSisId   : CSV row that matched a learner
 *  - csv_upload w/o learnerSisId : CSV row that could NOT be matched (matchKey
 *                                  keeps the raw key from the file)
 *  - sales_ops                   : keyed in manually by Sales Ops
 *
 * Rows with `deleted` were removed from the learner's payments page but must
 * remain visible here, flagged as Deleted.
 */

export const getLearnerBySisId = (sisId: string): Learner | undefined =>
  learners.find((l) => l.sisId === sisId);

const norm = (s: string) => s.trim().toLowerCase();

/**
 * Match a raw CSV learner key (SIS id, full name, or email) against the
 * learner roster. Email local parts like "amol.joshi" match "Amol Joshi".
 */
export const matchLearner = (key: string): Learner | undefined => {
  const k = norm(key);
  if (!k) return undefined;
  const asName = k.includes('@')
    ? k.slice(0, k.indexOf('@')).replace(/[._-]+/g, ' ')
    : k;
  return learners.find(
    (l) => norm(l.sisId) === k || norm(l.name) === k || norm(l.name) === asName,
  );
};

/* Upload batches the seed rows below belong to. */
const BATCH_JUN = {
  fileName: 'payments_export_jun2026.csv',
  uploadedBy: 'Priya Raghavan',
  uploadedAt: 'Jun 30, 2026, 11:20 AM',
};
const BATCH_JUL = {
  fileName: 'stripe_settlements_jul2026.csv',
  uploadedBy: 'Karthik Menon',
  uploadedAt: 'Jul 03, 2026, 4:05 PM',
};

interface Seed {
  txn: string;
  date: string;
  amount: number;
  total?: number;
  currency?: 'USD' | 'INR';
  mode?: PaymentTransaction['mode'];
  installment?: string;
  bankRef?: string;
  error?: string;
  status?: PaymentTransaction['status'];
  batch?: typeof BATCH_JUN;
  salesOpsBy?: string;
  salesOpsAt?: string;
  sisId?: string;
  matchKey?: string;
  deleted?: { by: string; at: string };
}

const seeds: Seed[] = [
  /* ---- CSV batch 1 (Jun 30) — mostly matched ---- */
  { txn: '2d829e04c307dde0938a64be', date: 'Jun 30, 2026', amount: 3075, installment: 'One Time Full Payment', mode: 'card', bankRef: 'HDFC0092831', batch: BATCH_JUN, sisId: 'A9HDZ82PGY' },
  { txn: '7f1c2a90b4e8d3f6a1c05d72', date: 'Jun 30, 2026', amount: 1000, installment: 'Admission Fee', mode: 'card', bankRef: 'ICIC0048112', batch: BATCH_JUN, sisId: 'BMZP5HT4JF' },
  { txn: '9a4e6b12c8d0f3a7b2e51c90', date: 'Jun 29, 2026', amount: 1000, installment: '1st Installment', mode: 'bank_transfer', bankRef: 'SBIN0554201', batch: BATCH_JUN, sisId: '7R6Q2ZJFLW' },
  { txn: 'c3b7d1e5f9a2648b0d3e7f14', date: 'Jun 29, 2026', amount: 1450, installment: '2nd Installment', mode: 'card', bankRef: 'AXIS0128834', batch: BATCH_JUN, sisId: 'N30521OACV' },
  { txn: 'e8f2a6c0d4b1795e3a8c2d60', date: 'Jun 28, 2026', amount: 200, installment: 'NA', mode: 'discount', batch: BATCH_JUN, sisId: 'PKN8LUV4CB' },
  { txn: '5d9c3e7a1f4b820c6d0e4a91', date: 'Jun 28, 2026', amount: 3450, installment: 'One Time Full Payment', mode: 'card', error: 'Card declined by issuing bank (insufficient funds)', status: 'failed', batch: BATCH_JUN, sisId: 'RVPTDCSB62' },
  { txn: 'b1e5f9a3c7d2064f8b2d6e05', date: 'Jun 27, 2026', amount: 1450, installment: '2nd Installment', mode: 'bank_transfer', error: 'Bank transfer reversed — reference mismatch', status: 'failed', batch: BATCH_JUN, sisId: 'RW5QABFZYM' },
  { txn: 'f4a8c2e6d0b3175a9c3e7b26', date: 'Jun 27, 2026', amount: 1000, installment: 'Admission Fee', mode: 'card', bankRef: 'HDFC0092990', batch: BATCH_JUN, sisId: 'S40UTXVG2P' },
  { txn: '3c7b1d5f9e2a486c0d4f8a37', date: 'Jun 26, 2026', amount: 2450, installment: '1st + 2nd Installment', mode: 'card', bankRef: 'KKBK0201415', batch: BATCH_JUN, sisId: 'TR2K8XHQWP',
    deleted: { by: 'Priya Raghavan', at: 'Jul 01, 2026, 9:12 AM' } },
  /* unmatched rows from batch 1 */
  { txn: '8e2d6f0a4c9b357d1e5a9c48', date: 'Jun 30, 2026', amount: 1000, installment: 'Admission Fee', mode: 'card', bankRef: 'CITI0871123', batch: BATCH_JUN, matchKey: 'rakesh.venkat@gmail.com' },
  { txn: '0a4f8b2c6e1d573f9a3b7d59', date: 'Jun 29, 2026', amount: 500, installment: 'NA', mode: 'bank_transfer', bankRef: 'PNB0663372', batch: BATCH_JUN, matchKey: 'ZK83A0Q1MM' },
  { txn: '6b0d4e8a2f5c791b3d7e1f60', date: 'Jun 26, 2026', amount: 1450, installment: '2nd Installment', mode: 'card', error: '3DS authentication timed out', status: 'failed', batch: BATCH_JUN, matchKey: 'meghana _r@yahoo.com' },

  /* ---- CSV batch 2 (Jul 03) ---- */
  { txn: 'd5c9e3a7b1f4062d8e2a6c71', date: 'Jul 03, 2026', amount: 1000, installment: '1st Installment', mode: 'card', bankRef: 'HDFC0093412', batch: BATCH_JUL, sisId: 'GFP4TH32V1' },
  { txn: '2f6a0c4e8b3d517f9c3d7e82', date: 'Jul 03, 2026', amount: 175, installment: 'NA', mode: 'discount', batch: BATCH_JUL, sisId: 'A9HDZ82PGY' },
  { txn: '9b3e7d1f5a2c608b4e8f2a93', date: 'Jul 02, 2026', amount: 1450, installment: '2nd Installment', mode: 'bank_transfer', bankRef: 'SBIN0559984', batch: BATCH_JUL, sisId: 'OHNQY9GKE6' },
  { txn: '4d8b2f6c0e5a719d3f7b1c04', date: 'Jul 02, 2026', amount: 3075, installment: 'One Time Full Payment', mode: 'card', bankRef: 'ICIC0049015', batch: BATCH_JUL, sisId: 'BR9X2QF7HP',
    deleted: { by: 'Karthik Menon', at: 'Jul 05, 2026, 6:40 PM' } },
  { txn: 'a7c1e5d9f3b2480a6c0d4e15', date: 'Jul 01, 2026', amount: 1000, installment: 'Admission Fee', mode: 'cash', batch: BATCH_JUL, sisId: '57GNP0ZTXF' },
  /* unmatched rows from batch 2 */
  { txn: '1e5a9d3f7b0c624e8a2c6f26', date: 'Jul 03, 2026', amount: 2000, installment: '1st Installment', mode: 'bank_transfer', bankRef: 'YESB0110276', batch: BATCH_JUL, matchKey: 'harsha.vardhan.k@outlook.com' },
  { txn: '7f3b1c5e9a4d068f2b6e0a37', date: 'Jul 01, 2026', amount: 1450, installment: '2nd Installment', mode: 'card', bankRef: 'AXIS0129661', batch: BATCH_JUL, matchKey: 'Q7PL2XN0RD' },

  /* ---- Sales Ops manual entries ---- */
  { txn: 'c9d3f7a1e5b8204c6f0a4d48', date: 'Jul 06, 2026', amount: 1450, installment: '2nd Installment', mode: 'bank_transfer', bankRef: 'HDFC0094102', salesOpsBy: 'Neha Kapoor', salesOpsAt: 'Jul 06, 2026, 2:35 PM', sisId: 'VEX8037LYT' },
  { txn: '5a9e3d7f1c4b620a8d2f6c59', date: 'Jul 05, 2026', amount: 200, installment: 'NA', mode: 'discount', salesOpsBy: 'Neha Kapoor', salesOpsAt: 'Jul 05, 2026, 12:10 PM', sisId: 'RW5QABFZYM' },
  { txn: 'e1f5b9d3a7c0486e2a6b0d70', date: 'Jul 04, 2026', amount: 1000, installment: 'Admission Fee', mode: 'cash', salesOpsBy: 'Rohit Sharma', salesOpsAt: 'Jul 04, 2026, 5:48 PM', sisId: 'RVPTDCSB62' },
  { txn: '8d2c6f0b4e9a357d1f5c9e81', date: 'Jul 04, 2026', amount: 3450, installment: 'One Time Full Payment', mode: 'card', error: 'Duplicate charge — voided by gateway', status: 'failed', salesOpsBy: 'Rohit Sharma', salesOpsAt: 'Jul 04, 2026, 11:02 AM', sisId: 'N30521OACV' },
  { txn: '3f7a1e5c9d2b648f0a4e8b92', date: 'Jul 02, 2026', amount: 725, installment: '2nd Installment (partial)', mode: 'bank_transfer', bankRef: 'SBIN0561120', salesOpsBy: 'Neha Kapoor', salesOpsAt: 'Jul 02, 2026, 10:26 AM', sisId: 'GFP4TH32V1',
    deleted: { by: 'Neha Kapoor', at: 'Jul 03, 2026, 8:55 AM' } },
  { txn: '0b4e8d2f6a1c573b9e3d7f03', date: 'Jul 01, 2026', amount: 1000, installment: '1st Installment', mode: 'cash', salesOpsBy: 'Rohit Sharma', salesOpsAt: 'Jul 01, 2026, 7:15 PM', sisId: 'BMZP5HT4JF' },
];

export const seedPayments: PaymentTransaction[] = seeds.map((s, i) => ({
  id: `pay-${i + 1}`,
  transactionId: s.txn,
  date: s.date,
  amount: s.amount,
  totalAmount: s.total ?? s.amount,
  currency: s.currency ?? 'USD',
  mode: s.mode ?? 'card',
  installmentOption: s.installment,
  bankReferenceNumber: s.bankRef,
  errorMessage: s.error,
  status: s.status ?? 'success',
  source: s.salesOpsBy ? 'sales_ops' : 'csv_upload',
  uploadedBy: s.salesOpsBy ?? s.batch!.uploadedBy,
  uploadedAt: s.salesOpsAt ?? s.batch!.uploadedAt,
  fileName: s.batch?.fileName,
  learnerSisId: s.sisId,
  matchKey: s.matchKey,
  deleted: s.deleted,
}));

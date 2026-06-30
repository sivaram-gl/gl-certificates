import type { CourseResult, Learner, LetterGrade } from '../types';
import { allCourses } from './categories';
import { pctToLetter } from './grading';

type Tier = 'top' | 'high' | 'mid' | 'low' | 'none';

const tierBase: Record<Tier, number> = { top: 97, high: 90, mid: 82, low: 72, none: 0 };

const computeResult = (courseId: string, max: number, tier: Tier, idx: number): CourseResult => {
  if (tier === 'none') return { courseId, score: 0, letter: 'I' as LetterGrade };
  const base = tierBase[tier];
  const jit = ((idx * 7 + 5) % 11) - 5;
  const pct = Math.max(58, Math.min(100, base + jit));
  const letter = pctToLetter(pct);
  return { courseId, score: Math.round((pct / 100) * max), letter };
};

const buildResults = (tier: Tier, sisId: string): CourseResult[] =>
  allCourses.map((c, i) => computeResult(c.id, c.max, tier, i + sisId.charCodeAt(0)));

interface Seed {
  name: string;
  sisId: string;
  certState: 'ongoing' | 'ready' | 'completed';
  badge?: 'Dropped' | 'Deferred' | 'Transferred';
  changed?: boolean;
  tier: Tier;
  /** Mark this learner's listed courses as carry-forward from a prev batch. */
  transferredCourses?: {
    id: string;
    batch: string;
    completedOn: string;
    originalMax?: number;
    originalLabel?: string;
    originalScore?: number;
  }[];
  /** Force IC for these course ids — used to surface omit-from-cert visuals. */
  forceI?: string[];
  /** Manually flagged as failing the program completion criterion. */
  criterionFailure?: boolean;
  /** Program fee not fully paid — only publishable via the payment-bypass flow. */
  paymentPending?: boolean;
  /** Which program in the combined program this learner is enrolled in. */
  programId?: string;
}

const seeds: Seed[] = [
  { name: 'Abhinay Mittapalli', sisId: 'A9HDZ82PGY', certState: 'completed', changed: true, tier: 'high' },
  { name: 'Ajay Kumar Kushwaha', sisId: 'RVPTDCSB62', certState: 'completed', tier: 'high', paymentPending: true },
  { name: 'Alejandra Ivette Cervantes Ortiz', sisId: 'BMZP5HT4JF', certState: 'completed', changed: true, tier: 'mid', forceI: ['m6'] },
  { name: 'Amarnathreddy Kashireddy', sisId: '7R6Q2ZJFLW', certState: 'completed', tier: 'top' },
  { name: 'Amol Joshi', sisId: 'N30521OACV', certState: 'completed', tier: 'high' },
  { name: 'Andrew Lychy', sisId: 'PKN8LUV4CB', certState: 'completed', changed: true, tier: 'top' },
  { name: 'Andrew Tutia', sisId: '57GNP0ZTXF', certState: 'completed', tier: 'top' },
  { name: 'Anita Kommineni', sisId: 'RW5QABFZYM', certState: 'completed', tier: 'mid', paymentPending: true },
  { name: 'Anju Padma', sisId: 'S40UTXVG2P', certState: 'completed', tier: 'top' },
  // The transferred learner — has 2-3 carry-forward courses (per your direction).
  {
    name: 'Aarav Sharma',
    sisId: 'TR2K8XHQWP',
    certState: 'completed',
    badge: 'Transferred',
    tier: 'mid',
    transferredCourses: [
      // Old course names + the marks/total the learner was actually graded under
      // in the previous batch. The current-batch course may have been renamed
      // and re-weighted, so total marks differ.
      { id: 'm1', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '14 Mar 2025', originalMax: 100, originalLabel: 'Python Foundations', originalScore: 84 },
      { id: 'm4', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '02 May 2025', originalMax: 80, originalLabel: 'Supervised Learning', originalScore: 66 },
      { id: 'm7', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '22 Jun 2025', originalMax: 90, originalLabel: 'Structured Query Language', originalScore: 79 },
    ],
  },
  { name: 'Abdul Jabbar Mohammad', sisId: 'VEX8037LYT', certState: 'ongoing', badge: 'Dropped', tier: 'none' },
  { name: 'Aditya Menon', sisId: 'GFP4TH32V1', certState: 'ongoing', badge: 'Deferred', tier: 'low' },
  { name: 'Alex P Hindman', sisId: 'OHNQY9GKE6', certState: 'ongoing', badge: 'Deferred', tier: 'low' },
  // Failed program completion criterion — attempted everything but missed the bar.
  {
    name: 'Bhavana Reddy',
    sisId: 'BR9X2QF7HP',
    certState: 'completed',
    tier: 'low',
    criterionFailure: true,
    forceI: ['m1', 'm4', 'm5'],
  },
];

export const learners: Learner[] = seeds.map((s, i) => {
  const results = buildResults(s.tier, s.sisId);
  // Spread learners across the two programs for the combined-program demo.
  const programId = s.programId ?? (i % 2 === 1 ? 'dsml' : 'dsba');
  if (s.transferredCourses) {
    s.transferredCourses.forEach((t) => {
      const r = results.find((x) => x.courseId === t.id);
      if (!r) return;
      r.transferred = {
        batchName: t.batch,
        completedOn: t.completedOn,
        originalMax: t.originalMax,
        originalLabel: t.originalLabel,
        originalScore: t.originalScore,
      };
    });
  }
  if (s.forceI) {
    s.forceI.forEach((id) => {
      const r = results.find((x) => x.courseId === id);
      if (r) {
        r.letter = 'I';
        r.score = 0;
      }
    });
  }
  if (s.transferredCourses) {
    // The carried-forward marks were earned against the *previous* batch's total,
    // which may differ from the current course max. Re-express the cell score
    // against the current max so column maths stays consistent, while the popover
    // surfaces the original marks/total.
    s.transferredCourses.forEach((t) => {
      const r = results.find((x) => x.courseId === t.id);
      const co = allCourses.find((c) => c.id === t.id);
      if (r && co && t.originalScore != null && t.originalMax) {
        r.score = Math.round((t.originalScore / t.originalMax) * co.max);
        r.letter = pctToLetter((t.originalScore / t.originalMax) * 100);
      }
    });
  }
  return {
    sisId: s.sisId,
    name: s.name,
    programId,
    certState: s.certState,
    badge: s.badge,
    changed: s.changed,
    criterionFailure: s.criterionFailure,
    paymentPending: s.paymentPending,
    results,
  };
});

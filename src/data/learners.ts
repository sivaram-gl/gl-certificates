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
  transferredCourses?: { id: string; batch: string; completedOn: string; originalMax?: number }[];
  /** Force IC for these course ids — used to surface omit-from-cert visuals. */
  forceI?: string[];
  /** Manually flagged as failing the program completion criterion. */
  criterionFailure?: boolean;
}

const seeds: Seed[] = [
  { name: 'Abhinay Mittapalli', sisId: 'A9HDZ82PGY', certState: 'completed', changed: true, tier: 'high' },
  { name: 'Ajay Kumar Kushwaha', sisId: 'RVPTDCSB62', certState: 'completed', tier: 'high' },
  { name: 'Alejandra Ivette Cervantes Ortiz', sisId: 'BMZP5HT4JF', certState: 'completed', changed: true, tier: 'mid', forceI: ['m6'] },
  { name: 'Amarnathreddy Kashireddy', sisId: '7R6Q2ZJFLW', certState: 'completed', tier: 'top' },
  { name: 'Amol Joshi', sisId: 'N30521OACV', certState: 'completed', tier: 'high' },
  { name: 'Andrew Lychy', sisId: 'PKN8LUV4CB', certState: 'completed', changed: true, tier: 'top' },
  { name: 'Andrew Tutia', sisId: '57GNP0ZTXF', certState: 'completed', tier: 'top' },
  { name: 'Anita Kommineni', sisId: 'RW5QABFZYM', certState: 'completed', tier: 'mid' },
  { name: 'Anju Padma', sisId: 'S40UTXVG2P', certState: 'completed', tier: 'top' },
  // The transferred learner — has 2-3 carry-forward courses (per your direction).
  {
    name: 'Aarav Sharma',
    sisId: 'TR2K8XHQWP',
    certState: 'completed',
    badge: 'Transferred',
    tier: 'mid',
    transferredCourses: [
      { id: 'm1', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '14 Mar 2025', originalMax: 100 },
      { id: 'm4', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '02 May 2025', originalMax: 80 },
      { id: 'm7', batch: 'PGP-AIML-BA-UTA-Aug24-B', completedOn: '22 Jun 2025', originalMax: 90 },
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

export const learners: Learner[] = seeds.map((s) => {
  const results = buildResults(s.tier, s.sisId);
  if (s.transferredCourses) {
    s.transferredCourses.forEach((t) => {
      const r = results.find((x) => x.courseId === t.id);
      if (!r) return;
      r.transferred = {
        batchName: t.batch,
        completedOn: t.completedOn,
        originalMax: t.originalMax,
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
  return {
    sisId: s.sisId,
    name: s.name,
    certState: s.certState,
    badge: s.badge,
    changed: s.changed,
    criterionFailure: s.criterionFailure,
    results,
  };
});

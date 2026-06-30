import type { CategoryRule, CourseCategory } from '../types';
import { categories } from './categories';

/**
 * A "combined program" is several distinct programs administered together on one
 * gradebook. Each learner belongs to EXACTLY ONE program and is certified for
 * that program only. Programs share many courses (resource saving) but differ in
 * a few courses and in their completion criteria.
 *
 * Courses are referenced by the shared `categories` course ids (graded once,
 * reused wherever they appear). A program selects which course ids belong to it
 * and may override a category's completion rule.
 */
export interface Program {
  id: string;
  name: string;
  short: string;
  /** Course ids that belong to this program (subset of the shared catalog). */
  courseIds: string[];
  /** Optional per-category rule overrides; falls back to the category default. */
  ruleOverrides?: Record<string, CategoryRule>;
}

export const programs: Program[] = [
  {
    id: 'dsba',
    name: 'PGP — Data Science & Business Analytics',
    short: 'PGP-DSBA',
    // The full catalog — mandatory m1–m11, all optionals, spec, capstone, hackathon.
    courseIds: [
      'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11',
      'o1', 'o2', 'o3', 'o4', 'o5', 'o6',
      's1', 'cap1', 'h1', 'u1', 'u2',
    ],
    // Uses the default category rules (allow 2 fails, best 2 optionals, …).
  },
  {
    id: 'dsml',
    name: 'PGP — Data Science & Machine Learning',
    short: 'PGP-DSML',
    // Shares m1–m6 with DSBA, drops the BA-specific courses (m7/m9/m10/m11),
    // has no Hackathon, and a stricter mandatory rule + best-1 optional.
    courseIds: [
      'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm8',
      'o1', 'o2', 'o3',
      's1', 'cap1', 'u1',
    ],
    ruleOverrides: {
      mandatory: { kind: 'allow_fails', allowed: 1, copy: 'Fail (IC / I) in no more than 1 course' },
      optional: { kind: 'best_n', n: 1, copy: 'Top 1 highest grade counts toward the certificate' },
    },
  },
];

export const getProgram = (id: string): Program =>
  programs.find((p) => p.id === id) ?? programs[0];

/**
 * Build the {@link CourseCategory}[] view for one program: only its courses, with
 * its rule overrides applied. Categories the program has no courses in are dropped.
 */
export const programCategories = (program: Program): CourseCategory[] =>
  categories
    .map((cat) => {
      const courses = cat.courses.filter((c) => program.courseIds.includes(c.id));
      if (courses.length === 0) return null;
      return { ...cat, courses, rule: program.ruleOverrides?.[cat.key] ?? cat.rule };
    })
    .filter((c): c is CourseCategory => c !== null);

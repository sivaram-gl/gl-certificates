import type { CourseCategory, Learner, LetterGrade } from '../types';
import { gradePoint } from './grading';

/**
 * Returns the set of course ids in a category that are *omitted* from the
 * certificate calculation for a given learner, applying the category rule and
 * any user-pinned overrides.
 *
 * Rules:
 *  - allow_fails: at most `allowed` IC grades may be dropped.
 *  - best_n     : only the top-N grades count; remaining are dropped.
 *  - none       : no omissions.
 */
export const omittedCourseIds = (
  learner: Learner,
  category: CourseCategory,
  pinnedOmit?: Record<string, boolean>,
): Set<string> => {
  if (category.unassigned) return new Set();
  const ids = category.courses.map((c) => c.id);
  const out = new Set<string>();

  // 1. honor manual pins first
  ids.forEach((id) => {
    if (pinnedOmit?.[id]) out.add(id);
  });

  if (category.rule.kind === 'none') return out;

  if (category.rule.kind === 'allow_fails') {
    const cap = category.rule.allowed;
    if (out.size >= cap) return out;
    // automatically drop the worst IC grades to fill remaining slots
    const fails = ids
      .map((id) => learner.results.find((r) => r.courseId === id))
      .filter((r): r is NonNullable<typeof r> => !!r && r.letter === 'I' && !out.has(r.courseId));
    fails
      .slice(0, cap - out.size)
      .forEach((r) => out.add(r.courseId));
    return out;
  }

  // best_n
  const n = category.rule.n;
  const ranked = ids
    .map((id) => learner.results.find((r) => r.courseId === id))
    .filter((r): r is NonNullable<typeof r> => !!r)
    .sort((a, b) => (gradePoint[b.letter as LetterGrade] - gradePoint[a.letter as LetterGrade]) || (b.score - a.score));
  const keep = new Set(ranked.slice(0, n).map((r) => r.courseId));
  ids.forEach((id) => {
    if (!keep.has(id)) out.add(id);
  });
  return out;
};

/** GPA across rule-bound (non-unassigned) categories, respecting omissions. */
export const computeGpa = (
  learner: Learner,
  categories: CourseCategory[],
  pins: Record<string, Record<string, boolean>>,
) => {
  let totalGp = 0;
  let attempted = 0;
  let earned = 0;
  categories.forEach((cat) => {
    if (cat.unassigned) return;
    const omit = omittedCourseIds(learner, cat, pins[cat.key]);
    cat.courses.forEach((c) => {
      if (omit.has(c.id)) return;
      const r = learner.results.find((x) => x.courseId === c.id);
      if (!r) return;
      totalGp += gradePoint[r.letter];
      attempted += 1;
      if (r.letter !== 'I') earned += 1;
    });
  });
  const gpa = attempted ? totalGp / attempted : 0;
  return { totalGp, attempted, earned, gpa };
};

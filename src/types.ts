export type LetterGrade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'I';

export type CourseState = 'in_progress' | 'completed';

export type ProgramState = 'ongoing' | 'ready' | 'completed';

/**
 * Program stage at the page level. Distinguishes the two ongoing sub-conditions
 * needed for the release gate UX:
 *  - ongoing-early    : batch end is more than 30 days away — release locked.
 *  - ongoing-ready    : batch end within 30 days — full warning + Start Publishing.
 *  - released         : Start Publishing was confirmed — cert columns + bulk + per-row publish.
 *  - completed        : certificates published.
 */
export type ProgramStage = 'ongoing-early' | 'ongoing-ready' | 'released' | 'completed';

export type CertCategoryAccent =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'info';

export interface Course {
  id: string;
  label: string;
  max: number;
  state: CourseState;
  /** Credit value (defaults to 1). */
  credit?: number;
}

/**
 * Completion-rule shapes the table understands.
 * - none           -> all courses count
 * - allow_fails    -> up to N IC grades may be dropped from the cert
 * - best_n         -> only the top-N grades count; the rest are dropped
 */
export type CategoryRule =
  | { kind: 'none'; copy: string }
  | { kind: 'allow_fails'; allowed: number; copy: string }
  | { kind: 'best_n'; n: number; copy: string };

export interface CourseCategory {
  key: string;
  title: string;
  accent: CertCategoryAccent;
  rule: CategoryRule;
  /** Courses in this category are not in any rule (the unassigned bucket). */
  unassigned?: boolean;
  courses: Course[];
}

export interface PrevBatchInfo {
  batchName: string;
  completedOn: string;
  /** The course max in the prev batch — only included when it differs from current. */
  originalMax?: number;
  /**
   * The course name as it was in the previous batch. Transferred learners should
   * see the *old* course name (the one they were actually graded under), not the
   * renamed current-batch course.
   */
  originalLabel?: string;
  /** The raw marks scored in the previous batch (against `originalMax`). */
  originalScore?: number;
}

/** Per-learner result for one course. */
export interface CourseResult {
  courseId: string;
  /** Score expressed against the *current* batch's `course.max`. */
  score: number;
  letter: LetterGrade;
  transferred?: PrevBatchInfo;
  /** When true the user has manually pinned this course's omit decision. */
  omitPinned?: boolean;
}

export type LearnerBadge = 'Dropped' | 'Deferred' | 'Transferred';

export interface Learner {
  sisId: string;
  name: string;
  /** The program this learner is enrolled in (combined-program scenario). */
  programId: string;
  certState: ProgramState;
  /** Cohort-level badges (not per-course). */
  badge?: LearnerBadge;
  /** Cert/transcript was published and underlying data has changed since. */
  changed?: boolean;
  /** Manually flagged as failing program completion criterion (different from cohort badge). */
  criterionFailure?: boolean;
  /**
   * Program fee is not fully paid. Payment is *not yet* part of certificate
   * eligibility validation (planned), but it gates the normal publish flow:
   * such a learner can only be published via the role-gated "publish without
   * payment check" bypass.
   */
  paymentPending?: boolean;
  results: CourseResult[];
}

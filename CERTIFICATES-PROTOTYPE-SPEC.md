# Certificates Gradebook — Full Prototype Spec (Claude Code build prompt)

> **How to use this file:** Drop it into a new project and tell Claude Code:
> *"Implement everything in CERTIFICATES-PROTOTYPE-SPEC.md using this project's design system and component library."*
> It is a complete, self-contained requirements document for the Certificates
> Gradebook page — every behavior, rule, dialog, and the demo data needed to
> reproduce the working prototype.

---

## 0. Scope

**Build:** the Certificates page — a program-level gradebook table with
certificate/transcript publishing — plus all its drawers, dialogs, menus,
and a demo stage-switcher FAB.

**Do NOT build:** the top navigation bar, the left sidebar navigation, the
module sub-tabs strip, or the payment-history page. The page should mount
directly into the host app's content area and fill it (flex column,
`height: 100%`, internal scrolling only — the page itself never scrolls the
window).

**Styling:** the reference prototype uses React 18 + TypeScript + MUI with an
Inter-based theme, 4px-radius flat/outlined surfaces, and light/dark modes.
In the new project, **re-skin everything with the local design system** —
keep every behavior, state, and piece of copy in this spec exactly as written.
All data is mocked in-memory (no backend); async actions are simulated with
timeouts as described.

---

## 1. Domain model (TypeScript)

```ts
type LetterGrade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'I';

type CourseState = 'in_progress' | 'completed';

/** Learner-level certificate state derived from the page stage. */
type ProgramState = 'ongoing' | 'ready' | 'completed';

/**
 * Page-level program stage:
 *  - 'ongoing-early' : batch end > 30 days away — publishing locked, no gate banner.
 *  - 'ongoing-ready' : batch end within 30 days — warning banner + "Start Publishing".
 *  - 'released'      : Start Publishing confirmed — cert columns + bulk + per-row publish appear.
 *  - 'completed'     : certificates published.
 */
type ProgramStage = 'ongoing-early' | 'ongoing-ready' | 'released' | 'completed';

interface Course {
  id: string;
  label: string;
  max: number;              // total marks
  state: CourseState;
  credit?: number;          // defaults to 1
}

/** Completion-rule shapes the table understands. */
type CategoryRule =
  | { kind: 'none'; copy: string }                      // all courses count
  | { kind: 'allow_fails'; allowed: number; copy: string } // up to N "I" grades dropped from cert
  | { kind: 'best_n'; n: number; copy: string };        // only top-N grades count

interface CourseCategory {
  key: string;
  title: string;
  accent: 'primary' | 'secondary' | 'success' | 'warning' | 'info';
  rule: CategoryRule;
  unassigned?: boolean;     // courses not in any rule (the unassigned bucket)
  courses: Course[];
}

/** Carry-forward info for a course transferred from a previous batch. */
interface PrevBatchInfo {
  batchName: string;
  completedOn: string;
  originalMax?: number;     // prev batch total, only when it differs
  originalLabel?: string;   // the OLD course name the learner was graded under
  originalScore?: number;   // raw marks scored in the previous batch
}

interface CourseResult {
  courseId: string;
  score: number;            // expressed against the CURRENT batch's course.max
  letter: LetterGrade;
  transferred?: PrevBatchInfo;
}

type LearnerBadge = 'Dropped' | 'Deferred' | 'Transferred';

interface Learner {
  sisId: string;
  name: string;
  programId: string;        // combined-program scenario
  certState: ProgramState;
  badge?: LearnerBadge;     // cohort-level, not per-course
  changed?: boolean;        // published, but data changed since → republish affordance
  criterionFailure?: boolean; // manually flagged as failing program completion criterion
  paymentPending?: boolean; // fee unpaid → publish gated behind role-based bypass
  results: CourseResult[];
}

/** Per-learner → per-category → per-courseId manual omit pins. */
type PinMap = Record<string, Record<string, Record<string, boolean>>>;
```

---

## 2. Grading logic

### 2.1 Grade points

```ts
const gradePoint: Record<LetterGrade, number> = {
  'A+': 4.33, A: 4, 'A-': 3.67, 'B+': 3.33, B: 3, 'B-': 2.67, 'C+': 2.33, C: 2, I: 0,
};
```

### 2.2 Percent → letter

```ts
pct >= 96 → 'A+' | >= 91 → 'A' | >= 86 → 'A-' | >= 81 → 'B+' | >= 76 → 'B'
| >= 71 → 'B-' | >= 66 → 'C+' | >= 60 → 'C' | else → 'I'
```

`'I'` (Incomplete/IC) is the only failing grade.

### 2.3 Omission engine (`omittedCourseIds(learner, category, pinnedOmit?)`)

Returns the Set of course ids in a category **omitted from the certificate**:

1. If `category.unassigned` → empty set (nothing omitted, nothing counted).
2. Honor manual pins first: every pinned id is omitted.
3. `rule: none` → only the pins.
4. `rule: allow_fails (allowed = cap)` → if pins already ≥ cap, stop; otherwise
   auto-drop the learner's remaining `'I'` results in category course order
   until the cap is filled.
5. `rule: best_n (n)` → rank all results by grade point desc, tie-break score
   desc; keep the top-n; omit everything else.

### 2.4 GPA (`computeGpa(learner, categories, pins)`)

Across all **non-unassigned** categories, skipping omitted courses:

- `totalGp = Σ gradePoint[letter]` of counted courses
- `attempted = count` of counted courses
- `earned = count` of counted courses with letter ≠ 'I'
- `gpa = attempted ? totalGp / attempted : 0`

### 2.5 Certificate eligibility

```ts
ineligibilityReason(l):
  badge === 'Dropped'   → 'Learner dropped from the program — not eligible for certification.'
  badge === 'Deferred'  → 'Learner deferred to a later batch — will be certified with that cohort.'
  criterionFailure      → 'Did not meet the program completion criterion — minimum required passes not achieved.'
  every result is 'I'   → 'All courses are Incomplete — minimum grading threshold not met.'
  otherwise             → null (eligible)
```

`paymentPending` is **not** part of eligibility — it only gates the publish
action (see §7.4).

---

## 3. Demo data (reproduce exactly)

### 3.1 Course catalog & categories

```ts
categories = [
  { key: 'mandatory', title: 'Mandatory Courses', accent: 'primary',
    rule: { kind: 'allow_fails', allowed: 2, copy: 'Fail (IC / I) in no more than 2 courses' },
    courses: [
      { id: 'm1',  label: 'Python for Data Science', max: 100, state: 'completed' },
      { id: 'm2',  label: 'Statistical Methods for Decision Making', max: 100, state: 'completed' },
      { id: 'm3',  label: 'Inferential Statistics', max: 90,  state: 'completed' },
      { id: 'm4',  label: 'Machine Learning - 1', max: 100, state: 'completed' },
      { id: 'm5',  label: 'Machine Learning - 2', max: 100, state: 'completed' },
      { id: 'm6',  label: 'Predictive Modeling', max: 100, state: 'completed' },
      { id: 'm7',  label: 'SQL', max: 90, state: 'completed' },
      { id: 'm8',  label: 'Time Series Forecasting', max: 100, state: 'in_progress' },
      { id: 'm9',  label: 'Data Visualization using TABLEAU', max: 90, state: 'completed' },
      { id: 'm10', label: 'Marketing & Retail Analytics', max: 100, state: 'completed' },
      { id: 'm11', label: 'Finance and Risk Analytics', max: 100, state: 'completed' },
    ] },
  { key: 'optional', title: 'Optional Courses', accent: 'secondary',
    rule: { kind: 'best_n', n: 2, copy: 'Top 2 highest grades count toward the certificate' },
    courses: [
      { id: 'o1', label: 'Marketing and CRM', max: 100, state: 'completed' },
      { id: 'o2', label: 'Business Finance', max: 100, state: 'completed' },
      { id: 'o3', label: 'Generative AI', max: 100, state: 'completed' },
      { id: 'o4', label: 'Optimization Techniques', max: 100, state: 'in_progress' },
      { id: 'o5', label: 'Web and Social Media Analytics', max: 100, state: 'completed' },
      { id: 'o6', label: 'Supply Chain and Logistics Analytics', max: 100, state: 'completed' },
    ] },
  { key: 'spec', title: 'Specialization', accent: 'success',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 's1', label: 'Deakins Specialisation', max: 100, state: 'completed' }] },
  { key: 'capstone', title: 'Capstone', accent: 'warning',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 'cap1', label: 'Capstone Project - PGP-DSBA', max: 150, state: 'completed' }] },
  { key: 'hackathon', title: 'Hackathon', accent: 'info',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 'h1', label: 'Hackathon', max: 50, state: 'completed' }] },
  { key: 'unassigned', title: 'Unassigned Courses', accent: 'info', unassigned: true,
    rule: { kind: 'none', copy: 'Not assigned to any completion rule yet' },
    courses: [
      { id: 'u1', label: 'Complementary course 1', max: 100, state: 'completed' },
      { id: 'u2', label: 'Complementary course 2', max: 100, state: 'completed' },
    ] },
];
```

### 3.2 Combined programs

A "combined program" = several distinct programs administered on ONE gradebook.
Each learner belongs to exactly one program and is certified for that program
only. Programs share courses (graded once) but differ in course subsets and
completion rules.

```ts
interface Program {
  id: string; name: string; short: string;
  courseIds: string[];                              // subset of the shared catalog
  ruleOverrides?: Record<string, CategoryRule>;     // per-category-key overrides
}

programs = [
  { id: 'dsba', name: 'PGP — Data Science & Business Analytics', short: 'PGP-DSBA',
    courseIds: ['m1'..'m11','o1'..'o6','s1','cap1','h1','u1','u2'] },   // full catalog, default rules
  { id: 'dsml', name: 'PGP — Data Science & Machine Learning', short: 'PGP-DSML',
    courseIds: ['m1','m2','m3','m4','m5','m6','m8','o1','o2','o3','s1','cap1','u1'],
    ruleOverrides: {
      mandatory: { kind: 'allow_fails', allowed: 1, copy: 'Fail (IC / I) in no more than 1 course' },
      optional:  { kind: 'best_n', n: 1, copy: 'Top 1 highest grade counts toward the certificate' },
    } },
];

// Program view of the catalog: filter each category's courses to the program's
// courseIds, apply ruleOverrides, drop categories left with zero courses.
programCategories(program): CourseCategory[]
```

### 3.3 Learner seeds (15 learners)

Scores are generated per tier — `tierBase = { top: 97, high: 90, mid: 82, low: 72, none: 0 }`,
with deterministic jitter `((idx*7+5) % 11) - 5` (idx = course index + first
char code of sisId), clamped to 58–100 pct; `score = round(pct/100 * max)`,
letter from §2.2. Tier `none` → all results `{score: 0, letter: 'I'}`.

| Name | SIS ID | certState | Extras | Tier |
|---|---|---|---|---|
| Abhinay Mittapalli | A9HDZ82PGY | completed | changed | high |
| Ajay Kumar Kushwaha | RVPTDCSB62 | completed | paymentPending | high |
| Alejandra Ivette Cervantes Ortiz | BMZP5HT4JF | completed | changed, force 'I' on m6 | mid |
| Amarnathreddy Kashireddy | 7R6Q2ZJFLW | completed | | top |
| Amol Joshi | N30521OACV | completed | | high |
| Andrew Lychy | PKN8LUV4CB | completed | changed | top |
| Andrew Tutia | 57GNP0ZTXF | completed | | top |
| Anita Kommineni | RW5QABFZYM | completed | paymentPending | mid |
| Anju Padma | S40UTXVG2P | completed | | top |
| Aarav Sharma | TR2K8XHQWP | completed | badge Transferred + 3 carry-forward courses (below) | mid |
| Abdul Jabbar Mohammad | VEX8037LYT | ongoing | badge Dropped | none |
| Aditya Menon | GFP4TH32V1 | ongoing | badge Deferred | low |
| Alex P Hindman | OHNQY9GKE6 | ongoing | badge Deferred | low |
| Bhavana Reddy | BR9X2QF7HP | completed | criterionFailure, force 'I' on m1, m4, m5 | low |

Program assignment: `programId = index % 2 === 1 ? 'dsml' : 'dsba'`.

Aarav Sharma's carry-forward courses (batch `PGP-AIML-BA-UTA-Aug24-B`):

| courseId | originalLabel | completedOn | originalScore / originalMax |
|---|---|---|---|
| m1 | Python Foundations | 14 Mar 2025 | 84 / 100 |
| m4 | Supervised Learning | 02 May 2025 | 66 / 80 |
| m7 | Structured Query Language | 22 Jun 2025 | 79 / 90 |

For transferred courses, re-express the cell score against the current max:
`score = round(originalScore/originalMax * currentMax)`, letter from that pct.
The popover shows the original marks/total (§6.4).

---

## 4. Page stages & the release gate

The page holds a `stage: ProgramStage` (demo default `'ongoing-ready'`).
Derived flags: `showCerts = stage === 'released' || 'completed'`;
bulk actions show only when `showCerts`.

Each learner's effective `certState` per stage:
- stage `completed` → `'completed'` if eligible else `'ready'`
- stage `released` → `'ready'`
- ongoing stages → `'ongoing'`

### 4.1 Release-gate banner (stage `ongoing-ready` only)

Warning-styled inline banner next to the page title:
- Clock icon + text **"Ready to start publishing — batch ends 30 Sep 2025"**,
  and when N courses are `in_progress`, append **"· N courses in progress"**
  (highlighted).
- **"Learn more"** text button → opens the Publishing-info dialog (§8.5).
- **"Start Publishing"** contained warning button → opens the Confirm-release
  dialog (§8.4). Disabled while any course is in progress, with tooltip:
  *"N course(s) are still in progress. Mark them Completed before publishing —
  otherwise certificates would have to be re-uploaded once they finish."*

On confirm, `stage → 'released'` and toast:
*"Start Publishing confirmed — Certificate & Transcript section is now open"*.

### 4.2 Stage FAB (demo/testing control)

Fixed bottom-right FAB (tune icon, toggles to close icon). When open, shows:
- A **"Combined program"** switch (default ON). Toggling it resets program
  filter to All, clears selection, closes the drawer.
- Four stage options (label + icon), active one highlighted:
  *Stage: Completed* (verified), *Stage: Released (publishing)* (rocket),
  *Stage: Ongoing — within 30 days* (schedule), *Stage: Ongoing — early*
  (hourglass). Picking one sets the stage, clears selection, closes the drawer.

---

## 5. Page layout

Top-to-bottom inside the content area:

1. **Program tabs** (only when combined mode is ON): `All (15)` +
   `PGP-DSBA (n)` + `PGP-DSML (n)` with live learner counts. Switching tabs
   filters rows, clears selection, closes the learner drawer.
   - **All** tab → columns are the union catalog (all categories/courses).
   - Single-program tab → only that program's categories/courses with its
     rule overrides applied.
2. **Header row:** left — title **"Gradebook"** with caption
   `Data last updated: {D MMM, HH:mm}` (mock: 2 days ago); the release-gate
   banner (§4.1) sits beside it. Right — Bulk-actions button (§8.1, only when
   `showCerts`), a 200px learner search input (placeholder "Search learners…",
   cosmetic), and a kebab (⋮) menu:
   - **Transcript CSV** (download, toast "Transcript CSV downloaded")
   - **Editable CSV** (download, toast "Editable CSV downloaded")
   - **Upload Edited CSV** → dialog (§8.2)
   - ― divider ―
   - **Recompute entire gradebook** (disabled while any recompute is running)
   - ― divider ―
   - **How to use Editable CSV** (primary-colored) → dialog (§8.7)
   - **Grading key & logic** (primary-colored) → dialog (§8.6)
3. **The table** (§6) in a bordered, rounded container; scrolls both axes
   internally.
4. **Footer:** right-aligned pagination strip — "Rows per page: 100",
   "1–N of N", prev (disabled) / next chevrons. Cosmetic.
5. **Toasts:** top-right success snackbar (auto-hide ~3.2s) for completed
   actions, plus a persistent info snackbar with spinner ("busy toast") while
   long simulated jobs run.

---

## 6. The gradebook table

### 6.1 Structure & stickiness

A single `<table>` (`width: max-content; min-width: 100%`, nowrap) inside a
scroll container. Two sticky header rows; opaque backgrounds on all sticky
cells so scrolled content never bleeds through.

- **Row 1 (top band):** checkbox column header (select-all, rowSpan 2, sticky
  left 0) · "Student Name" (rowSpan 2, sticky left 52px, min-width 240px) ·
  when `showCerts`: "Certificates & Transcripts" group header (colSpan 4) ·
  one group header per category: title + info icon with tooltip = rule copy
  (colSpan = its course count).
- **Row 2:** when `showCerts`: sub-headers *Year of Passing*, *Date of
  Publication*, *Transcript*, *Certificate* (uppercase, 11px) · one course
  column header per course (§6.2).
- Select-all checkbox shows checked / indeterminate / empty; toggling selects
  all visible learners or clears.

### 6.2 Course column header

Min-width 200px. Line 1: course label (wraps). Line 2: `Total: {max}` +
state chip — **In progress** (warning tint, tooltip *"Course is still in
progress; grades may change."*) or **Completed** (success tint, tooltip
*"Course delivery and grading are complete."*).

Hover reveals a **Recompute marks** icon button (hidden otherwise). Clicking
starts a per-column recompute (~2.5–3.5s simulated): the icon becomes a
spinner, a thin progress bar sits at the header's bottom edge, all cells in
the column dim to 40% opacity, and on finish a toast reads
*"Recomputed marks for {course} across N learners"*.

**Recompute entire gradebook** (kebab): all columns enter the busy state at
once, busy toast *"Recomputing entire gradebook — 22 courses…"* (~3.2s), then
refresh the "Data last updated" timestamp and toast
*"Recomputed marks for all 22 courses across N learners"*.

### 6.3 Learner rows

Entire row is clickable → opens the Learner Gradebook drawer (§7.5). Row hover
tint. Sticky cells (checkbox + name) keep opaque backgrounds; when the row is
selected they use the selection tint.

- **Checkbox cell** (sticky left 0): toggles selection; click must not open
  the drawer (stop propagation).
- **Name cell** (sticky left 52px): initials avatar (deterministic pastel
  background hashed from the name; initials = first + last name initials) ·
  learner name in primary color, underline on hover · optional badge icon
  (22px circle, tinted):
  - **Dropped** (error, block icon) — tooltip *"Dropout — permanently
    discontinued the program."*
  - **Deferred** (warning, auto-mode icon) — tooltip *"Deferred — paused, can
    re-activate in a future batch. Partial progress preserved."*
  - **Transferred** (info, swap icon) — tooltip *"Transferred — carried over
    from a previous batch. Some courses may not be enrolled in the current
    version."*
  - In combined **All** view, also a small program chip (`PGP-DSBA` /
    `PGP-DSML`) with full program name tooltip.
- A learner is **inactive** when badged Dropped or Deferred (Transferred stays
  active).

### 6.4 Grade cells

For each course column, resolve against the **learner's own program**
categories (union view can include courses outside their program):

- Course not in the learner's program → centered **N/A** on a faint fill,
  tooltip *"Not part of this learner's program"*.
- Inactive learner or no result → em-dash **—**.
- Normal: `"{score} ({letter})"`, weight 500. `'I'` renders as just **I** in
  error text (dark-red in light mode, light-red in dark) — no fill.
- Unassigned category + `'I'` → em-dash (no rule binds it).
- **Omitted from certificate** (per §2.3): value at 45% opacity with
  line-through. Hover tooltip: title *"Dropped from certificate"* + rule line
  (*"Up to N IC grades may be dropped per rule."* or *"Only the top N grades
  count toward the certificate."*) and, when swappable, *"Click the edit icon
  to swap which course is dropped."*
- **Swap affordance:** when the category rule allows alternatives (more than
  one candidate; never for `none` rules), hovering an omitted cell reveals a
  small edit icon → opens the **swap menu**:
  - Header block "CURRENTLY DROPPED": course label + marks block
    (`score/max`, letter chip, `{gp} GP`).
  - Section "REPLACE WITH": each candidate row shows label, marks block, and
    a GP delta line vs the current course (↑ green "x.xx GP vs current" when
    swapping improves the certificate, ↓ muted when worse).
  - Candidates: `allow_fails` → the learner's other `'I'` results in the
    category; `best_n` → the currently-kept (non-omitted) courses.
  - Picking a candidate updates the pin map (unpin current, pin new), closes
    the menu, toast *"Updated omitted course for {name}"*. Auto-omission
    recomputes around pins.
- **Carry-forward marker:** transferred results get a swap-horiz icon button
  after the value (tooltip *"Carried forward from a previous batch — click for
  details"*). Click opens a popover: header "CARRIED FORWARD"; detail rows
  *Course (previous batch)* = originalLabel, *Previous batch* = batchName,
  *Completed on*, *Marks (previous batch)* = `originalScore / originalMax`;
  and when the max changed, a dashed callout: *"Total marks changed since the
  previous batch — this course is now out of {currentMax} (was {originalMax}).
  Marks shown in the column are rescaled to the current total."*
- While the column recomputes, the cell content dims (opacity 0.4, 160ms).

### 6.5 Certificates & Transcripts columns (only when `showCerts`)

Four cells per row:

1. **Year of Passing** — `'August, 2025'` unless ongoing (`—`). Muted.
2. **Date of Publication** — `'1 Sep 2025'` when completed, else `—`. Muted.
3. **Transcript** and 4. **Certificate** — same action component:
   - `ongoing` → `—`.
   - `ready` → outlined **Publish** pill:
     - Ineligible learner → disabled, tooltip = the exact ineligibility reason
       (§2.5).
     - Eligible + `paymentPending`:
       - If the current user can bypass (`CAN_BYPASS_PAYMENT = true` mock) →
         warning-outlined button **"Publish (fee pending)"**, tooltip *"Fee
         pending — publish using the payment-check bypass"* → opens the
         publish dialog in bypass mode (§8.3).
       - Else → disabled Publish, tooltip *"Program fee is pending — payment
         required before this certificate can be published."*
     - Eligible otherwise → opens the publish dialog (§8.3).
   - `completed` → link **"View Transcript" / "View Certificate"** → artifact
     preview dialog (§8.8) in `published` mode, with the published date as a
     caption underneath (`2 Sep 2025` transcript / `4 Sep 2025` certificate).
     When `learner.changed`, also a **republish** sync icon (tooltip
     *"Republish — data changed since last publish"*); while republishing it
     becomes a spinner and is disabled.
   - All cert-cell clicks stop propagation (don't open the drawer).

---

## 7. Publish / republish flow

1. Any Publish / Republish (row buttons, bypass, or drawer) opens the
   **Confirm Issue Date dialog** (§8.3).
2. On confirm: dialog closes; busy toast *"Publishing certificate & transcript
   for {name}…"* (or *"Republishing…"*) for ~1.8s; then success toast
   *"Published for {name} · {yearOfPassing} · {issueDate}"* (or
   *"Republished…"*), appending *" · fee-pending override"* when bypassed.
3. Only one republish may run at a time (row spinner state).

---

## 8. Dialogs & drawers

### 8.1 Bulk actions (button + modal)

Button label: `Bulk actions` + summary like `(3 publish · 2 republish)` +
count chip. Disabled with tooltip *"Select one or more learners to enable bulk
actions"* when nothing is selected; tooltip *"None of the selected learners
have an actionable state"* when the selection has no actionable rows. An ✕
icon beside it clears the selection.

Selection buckets (recomputed live): `pubElig` = selected & `ready`;
`repElig` = selected & `completed` & changed; `alreadyPub` = selected &
`completed` & unchanged; `notReady` = selected & `ongoing`.

Modal, three phases:

- **configure** — title *"Bulk actions — N learners selected"*; caption
  *"Choose what to run across your selection. Ineligible learners (dropped,
  deferred, criterion-failed, or all-Incomplete) are not shown — fix their
  state on the row first."* Two checkbox cards with count chips:
  1. **Publish certificate & transcript** — *"N learners ready — no
     certificate published yet"* (disabled at 0).
  2. **Republish (data changed since last publish)** — *"N learners have
     updated marks or omitted-course pins"*; when `alreadyPub > 0`, a nested
     checkbox **"Also force-republish unchanged certificates"** — *"N
     already-published learners with no data changes — useful when the
     certificate template itself was updated."* (chip turns warning when
     checked).
  Then a **Certificate dates** card: *Year of Passing* (default
  `August, 2025`) and *Date of Publication* (default today) — both view-mode
  values with an inline **Edit** link that swaps to a text/date field; future
  dates get a warning (*"Future date — certificates will show {date} even
  before that day."*). Finally a total strip: *"Total actions this run — N
  learners"* (or *"Nothing selected"*). Footer: Cancel / **Run (N)** (disabled
  at 0).
- **running** — spinner + *"Processing N learners…"*, determinate progress bar
  (~2s), per-bucket caption lines. Escape/backdrop close blocked.
- **done** — green check summary: *"Published certificate & transcript for N
  learners"* / *"Republished N learners (M forced)"*. Close button. On
  completion, toast `Published X · Republished Y · {year} · {date}` and clear
  the selection.

### 8.2 Upload Edited CSV dialog

Title *"Edit grades via CSV"*. Info card: *"Download **Editable CSV**, edit
it, and upload it back here."* + link *"How to use Editable CSV"* (opens
§8.7) + contained **Editable CSV** download button. Below: "UPLOAD THE EDITED
CSV HERE" — Choose file (`.csv` only) + filename display, linear progress
while "uploading" (~0.8s; count data rows = non-empty lines − header). Footer:
Cancel / **Upload** (disabled without a file). Success toast:
*"Imported N learners from {filename}"*.

### 8.3 Confirm Issue Date dialog (per-learner publish/republish)

Title **"Publish Certificate"** / **"Reissue Certificate"**. Content:
avatar + learner name; then when bypassing payment:
- warning alert — *"Publishing without payment check. This learner's program
  fee is still pending. Publishing now bypasses the payment check. This action
  is recorded against your account."*
- required multiline field *"Reason for bypassing payment (required)"*
  (placeholder *"e.g. Fee waiver approved by Finance — ticket FIN-4821."*).

Then *Year of Passing* (default `August, 2025`) and *Date of Publication*
(default today) with the same Edit-link inline editing + future-date warning
(*"Future date — the certificate will show {date} even before that day
arrives."*). Confirm button: **Publish** / **Reissue** / warning-colored
**Publish anyway**; disabled until date, year, and (if bypassing) reason are
non-empty. Fields reset every open.

### 8.4 Confirm release dialog ("Start Publishing?")

Body: *"This opens the Certificates & Transcripts section for **{eligible}**
eligible learners. You can publish per learner or in bulk after review.
Students will see a 'Certificate & Transcript' button on their dashboard
immediately."* Summary card: Eligible / Ineligible counts, Batch ends
30 Sep 2025. Caption: *"Ineligible learners (dropped, deferred, did not meet
completion criterion, or all courses Incomplete) will appear with a disabled
Publish button explaining the reason. You can still recompute marks at any
time to resolve grading disputes."* Actions: Cancel / **Yes, Start Publishing**.

### 8.5 Publishing info dialog ("Learn more")

Title *"Ready to start publishing — batch ends 30 Sep 2025"*. Content:
- *"Certificates and transcripts can only be published when the batch end date
  is within the next 30 days."*
- Warning alert when courses are in progress: *"N courses still in progress —
  Mark every course Completed before publishing. Certificates published with
  in-progress courses would have to be re-uploaded once those courses finish."*
- **"Only after clicking Start Publishing you will be able to:"** — Publish
  digital certificate and transcript for students; Recompute marks if there
  are grading disputes.
- **"Important note:"** — Make sure all the graded courses have an End Date
  set in Olympus; Ensure that the student name in Olympus is exactly as they
  want it on the certificate and transcript. Ask students to correct their
  name in the profile section of Olympus.
- *"Clicking Start Publishing will enable the 'Certificate & Transcript'
  button in the student dashboard, informing students that their digital
  certificate and transcript will be available soon if they have successfully
  completed the program."*

Actions: Close / **Start Publishing** (same disabled rule + tooltip as the
banner; on click, closes and opens §8.4).

### 8.6 Grading key & logic dialog

Three-column table (Marks % bracket / Grade Point / Letter Grade) with the
§2.2 brackets (`>= 96 & < 100 → 4.33 → A+`, … `>= 0 & < 60 → 0 → I`). Then
"How to calculate grades" bullets:
- Your marks % falls in a range when it is < max value & >= min value.
- For each course, you will be awarded a Grade Point at the end of the course.
- Each mandatory course carries a credit value. These credits are non-transferrable.
- At the end of the program, your GPA is finalized (Total Grade Points / Total Credits).
- Grade Point Average (GPA) = Total Grade Points / Total Credits
- Total Grade Points = Σ (Course Grade points)
- Total Credits = Σ (Credit value of each mandatory course)
- Course Grade Points = Grade point scored × Credit value of the course

### 8.7 How to use Editable CSV dialog

- Info alert: *"Editable CSV will **only** include students whose certificate
  and transcript are in an **unpublished** state."*
- Error alert: *"**Do not** make changes to the header row of the editable CSV."*
- *"**Student Name & SIS ID** cannot be changed. To change a name, ask the
  student to update it in Olympus."*
- "The following can be changed:" — **Program Name** (e.g. PGPM-Ex has a
  specialization as part of the program which appears on the certificate, but
  the system only shows PGPM-Ex); **Program Code**; **Session and Publication
  dates**; Add / edit / delete courses at student level; Order of courses —
  move courses up and down in the transcript.
- Callout: *"To update only a few students, upload data for **only** those
  students and remove the rest of the rows."*

### 8.8 Artifact preview dialog (Certificate / Transcript)

Large dialog. Header: learner avatar + name; `PREVIEW` warning chip + caption
*"Draft — not yet published"* in preview mode, or *"Published on {date}"*.
Two tabs — **Certificate** / **Transcript** — initial tab = whichever was
clicked, freely switchable after. Body shows a static artifact image
(`certificate.png` / `Transcript.jpg` from the public dir); preview mode adds
an info alert (*"This is a draft preview generated from the current grades.
It is **not visible to the learner** and has no issue date until you
publish."*) and a rotated translucent "PREVIEW" watermark across the image.
Footer: **Download {Certificate|Transcript}** — a real download link when
published; disabled with tooltip *"Downloads are available once the
certificate is published"* in preview mode — and Close.

### 8.9 Learner Gradebook drawer (right, ~880px)

Opens on row click. Header: *"Learner Gradebook"* + caption
`Data last updated: {ts}` (per-learner) · a **Regenerate grades** icon button
(tooltip *"Regenerate grades — fetch latest from LMS"*; spinner while running
~2.2s; result banner: success *"Grades updated — data last updated {ts}"* or
info *"No changes found — grades are already up to date."*; ~55% chance of
"changed" in the mock) · close button.

Identity strip: avatar (44px) + name + chip **LMS Active** (success) /
**LMS Inactive** (warning, when badged); meta items *Year of Passing*,
*Date of Publication* (values only when completed, else `—`), *Data Last
Updated*. Right side: when completed, two clickable artifact cards
(**Certificate** / **Transcript**, "Published 2nd September 2025") opening
§8.8 in published mode; otherwise an outlined **"Preview certificate &
transcript"** button (opens §8.8 in preview mode) with caption *"Draft — not
yet published"*.

Grades Summary: tinted GPA tile (success ≥ 3 "Good"; warning > 0 "At Risk";
info at 0 "—") showing GPA to 2dp + formula caption *"GPA = Total gradepoints
/ Total attempted credits"*; beside it rows for Total gradepoints, Attempted
credits, Credits earned, Possible credits (from §2.4).

Per-category breakdown (scoped to the learner's program in combined mode):
category heading = accent dot + title + (count) + rule-copy chip; one
expandable card per course showing label, chips — **Carried forward** (info,
when transferred), **Dropped from cert** (when omitted), **Incomplete**
(error) / **Completed** (success) — caption `Grade: {letter} ({gp})`, and a
**"Go to course ↗"** external link (tooltip *"Open this course to edit
grades"* — grade edits happen at course level, never here). Expanding reveals:

- Caption *"This course contains {credit} Credit"*.
- Carry-forward info box when transferred (original label, batch, completed
  on, original marks).
- A mock assessment table (No. / Assessment / Marks): Attendance (10% of
  max), Project: Problem Statement (remainder; chip "Tagged on e-portfolio"),
  Introduction: Graded Quiz (25%), Application: Graded Quiz (25%) — scores
  distributed greedily from the course score; Total row. All `—` for 'I'.
- A **Learner vs Batch** mini bar panel: Learner / Median (~81% of max) /
  Max (~110% capped) bars + percentile caption ("Top 25%" / "Top 50%" /
  "Bottom 50%").

### 8.10 Program completion criteria drawer (right, ~560px)

Header: checklist icon + *"Program Completion Criteria"* + outlined
**Add Rule** button (cosmetic) + close. For each rule-bound category: accent
dot + title + count, then a two-column card — Courses list | Rule copy.
Unassigned courses render in a dashed warning card, each with an **Assign**
button (cosmetic), plus caption *"These courses aren't part of any completion
rule yet. Assign them to a category for them to count toward program
completion."* (Keep the drawer reachable/wired even if no visible trigger is
placed yet — the reference exposes it programmatically.)

---

## 9. CSV exports

Header: `SIS ID, Student Name, Program State, Year of Passing, Date of
Publication`, then for every course three columns —
`{Category} :: {Course} (Score|Max|Grade)`. Values quoted/escaped per RFC.
Year/Date fields filled only for completed learners (`August, 2025` /
`2nd September 2025`).

- **Transcript CSV** — all learners; filename `transcript-YYYY-MM-DD.csv`.
- **Editable CSV** — only unpublished learners (`certState !== 'completed'`);
  filename `editable-YYYY-MM-DD.csv`.

Both trigger a browser blob download.

---

## 10. Acceptance checklist

- [ ] Page fills the host content area; only the table and drawers scroll.
- [ ] Sticky: 2 header rows, checkbox + name columns; opaque sticky backgrounds; selection tint preserved on sticky cells.
- [ ] Stage FAB switches all four stages + combined toggle; cert columns/bulk appear only in released/completed.
- [ ] Release gate: banner only in `ongoing-ready`; Start Publishing blocked while any course is in progress (m8, o4 in the seed data ⇒ blocked by default).
- [ ] Combined mode: All-tab union shows N/A cells for out-of-program courses; per-program tabs re-derive columns and rules (DSML: allow 1 fail, best-1 optional).
- [ ] Omission engine: Bhavana (3 forced I, allow-2) shows 2 auto-omitted + 1 counted I; best-2 optionals strike 4 of 6; swap menu pins persist and recompute; GP deltas correct.
- [ ] Transferred learner (Aarav): swap icon + popover with old course names, original marks, rescaled-total callout.
- [ ] Publish: eligibility tooltips exact; fee-pending rows show bypass button (mock role = allowed); bypass requires a reason; issue-date dialog with future-date warning precedes every publish/republish; busy → success toasts.
- [ ] Bulk actions: live bucket counts, force-republish sub-option, dates card, 3-phase modal, selection cleared after run.
- [ ] Recompute: per-column hover affordance with spinner/progress/dimmed cells; recompute-all disables the menu item and updates "Data last updated".
- [ ] Learner drawer: GPA math matches §2.4; regenerate-grades flow; artifact preview (watermark + disabled download in preview mode; real download when published).
- [ ] CSV downloads produce the §9 shape; upload dialog counts rows and toasts.

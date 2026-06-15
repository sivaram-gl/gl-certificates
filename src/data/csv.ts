import { categories } from './categories';
import { learners } from './learners';
import type { Learner } from '../types';

const escape = (v: string | number) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const buildHeader = () => {
  const fixed = ['SIS ID', 'Student Name', 'Program State', 'Year of Passing', 'Date of Publication'];
  const courseCols = categories.flatMap((cat) =>
    cat.courses.flatMap((co) => [
      `${cat.title} :: ${co.label} (Score)`,
      `${cat.title} :: ${co.label} (Max)`,
      `${cat.title} :: ${co.label} (Grade)`,
    ]),
  );
  return [...fixed, ...courseCols];
};

const learnerRow = (l: Learner) => {
  const fixed = [
    l.sisId,
    l.name,
    l.certState,
    l.certState === 'completed' ? 'August, 2025' : '',
    l.certState === 'completed' ? '2nd September 2025' : '',
  ];
  const cells = categories.flatMap((cat) =>
    cat.courses.flatMap((co) => {
      const r = l.results.find((x) => x.courseId === co.id);
      if (!r) return ['', co.max, ''];
      return [r.score, co.max, r.letter];
    }),
  );
  return [...fixed, ...cells];
};

const toCsv = (rows: (string | number)[][]) =>
  rows.map((r) => r.map(escape).join(',')).join('\n') + '\n';

const triggerDownload = (filename: string, csv: string) => {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

/** Full transcript (all learners). */
export const downloadTranscriptCsv = () => {
  const header = buildHeader();
  const rows = [header, ...learners.map(learnerRow)];
  triggerDownload(`transcript-${new Date().toISOString().slice(0, 10)}.csv`, toCsv(rows));
};

/**
 * Editable CSV — only learners whose cert/transcript are unpublished.
 * Modeled here as anyone *not* in 'completed' (i.e. ongoing or ready).
 */
export const downloadEditableCsv = () => {
  const header = buildHeader();
  const eligible = learners.filter((l) => l.certState !== 'completed');
  const rows = [header, ...eligible.map(learnerRow)];
  triggerDownload(`editable-${new Date().toISOString().slice(0, 10)}.csv`, toCsv(rows));
};

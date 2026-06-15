import type { LetterGrade } from '../types';

export const gradePoint: Record<LetterGrade, number> = {
  'A+': 4.33,
  A: 4,
  'A-': 3.67,
  'B+': 3.33,
  B: 3,
  'B-': 2.67,
  'C+': 2.33,
  C: 2,
  I: 0,
};

export const pctToLetter = (pct: number): LetterGrade => {
  if (pct >= 96) return 'A+';
  if (pct >= 91) return 'A';
  if (pct >= 86) return 'A-';
  if (pct >= 81) return 'B+';
  if (pct >= 76) return 'B';
  if (pct >= 71) return 'B-';
  if (pct >= 66) return 'C+';
  if (pct >= 60) return 'C';
  return 'I';
};

export const isFail = (l: LetterGrade) => l === 'I';

export const keyLogic = [
  { bracket: '>= 96 & < 100', point: '4.33', letter: 'A+' },
  { bracket: '>= 91 & < 96', point: '4', letter: 'A' },
  { bracket: '>= 86 & < 91', point: '3.67', letter: 'A-' },
  { bracket: '>= 81 & < 86', point: '3.33', letter: 'B+' },
  { bracket: '>= 76 & < 81', point: '3', letter: 'B' },
  { bracket: '>= 71 & < 76', point: '2.67', letter: 'B-' },
  { bracket: '>= 66 & < 71', point: '2.33', letter: 'C+' },
  { bracket: '>= 60 & < 66', point: '2', letter: 'C' },
  { bracket: '>= 0 & < 60', point: '0', letter: 'I' },
];

export const howToCalculate = [
  'Your marks % falls in a range when it is < max value & >= min value.',
  'For each course, you will be awarded a Grade Point at the end of the course.',
  'Each mandatory course carries a credit value. These credits are non-transferrable.',
  'At the end of the program, your GPA is finalized (Total Grade Points / Total Credits).',
  'Grade Point Average (GPA) = Total Grade Points / Total Credits',
  'Total Grade Points = Σ (Course Grade points)',
  'Total Credits = Σ (Credit value of each mandatory course)',
  'Course Grade Points = Grade point scored × Credit value of the course',
];

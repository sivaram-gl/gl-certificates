import type { CourseCategory } from '../types';

/**
 * Course categories with completion rules. Course state per-category is set
 * here so the column header can show "In progress" or "Completed".
 *
 * Rule shapes:
 *  - allow_fails: up to N "I" grades are dropped from the certificate.
 *  - best_n: only the top-N grades count; remaining courses are dropped.
 */
export const categories: CourseCategory[] = [
  {
    key: 'mandatory',
    title: 'Mandatory Courses',
    accent: 'primary',
    rule: { kind: 'allow_fails', allowed: 2, copy: 'Fail (IC / I) in no more than 2 courses' },
    courses: [
      { id: 'm1', label: 'Python for Data Science', max: 100, state: 'completed' },
      { id: 'm2', label: 'Statistical Methods for Decision Making', max: 100, state: 'completed' },
      { id: 'm3', label: 'Inferential Statistics', max: 90, state: 'completed' },
      { id: 'm4', label: 'Machine Learning - 1', max: 100, state: 'completed' },
      { id: 'm5', label: 'Machine Learning - 2', max: 100, state: 'completed' },
      { id: 'm6', label: 'Predictive Modeling', max: 100, state: 'completed' },
      { id: 'm7', label: 'SQL', max: 90, state: 'completed' },
      { id: 'm8', label: 'Time Series Forecasting', max: 100, state: 'in_progress' },
      { id: 'm9', label: 'Data Visualization using TABLEAU', max: 90, state: 'completed' },
      { id: 'm10', label: 'Marketing & Retail Analytics', max: 100, state: 'completed' },
      { id: 'm11', label: 'Finance and Risk Analytics', max: 100, state: 'completed' },
    ],
  },
  {
    key: 'optional',
    title: 'Optional Courses',
    accent: 'secondary',
    // Models the "best 2 of 6 count" interaction. The non-top 4 cells are dropped.
    rule: { kind: 'best_n', n: 2, copy: 'Top 2 highest grades count toward the certificate' },
    courses: [
      { id: 'o1', label: 'Marketing and CRM', max: 100, state: 'completed' },
      { id: 'o2', label: 'Business Finance', max: 100, state: 'completed' },
      { id: 'o3', label: 'Generative AI', max: 100, state: 'completed' },
      { id: 'o4', label: 'Optimization Techniques', max: 100, state: 'in_progress' },
      { id: 'o5', label: 'Web and Social Media Analytics', max: 100, state: 'completed' },
      { id: 'o6', label: 'Supply Chain and Logistics Analytics', max: 100, state: 'completed' },
    ],
  },
  {
    key: 'spec',
    title: 'Specialization',
    accent: 'success',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 's1', label: 'Deakins Specialisation', max: 100, state: 'completed' }],
  },
  {
    key: 'capstone',
    title: 'Capstone',
    accent: 'warning',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 'cap1', label: 'Capstone Project - PGP-DSBA', max: 150, state: 'completed' }],
  },
  {
    key: 'hackathon',
    title: 'Hackathon',
    accent: 'info',
    rule: { kind: 'none', copy: 'Complete all courses' },
    courses: [{ id: 'h1', label: 'Hackathon', max: 50, state: 'completed' }],
  },
  {
    key: 'unassigned',
    title: 'Unassigned Courses',
    accent: 'info',
    rule: { kind: 'none', copy: 'Not assigned to any completion rule yet' },
    unassigned: true,
    courses: [
      { id: 'u1', label: 'Complementary course 1', max: 100, state: 'completed' },
      { id: 'u2', label: 'Complementary course 2', max: 100, state: 'completed' },
    ],
  },
];

export const allCourses = categories.flatMap((c) => c.courses);

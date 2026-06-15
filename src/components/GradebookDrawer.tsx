import {
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { useState } from 'react';
import { categories } from '../data/categories';
import { computeGpa, omittedCourseIds } from '../data/omission';
import { gradePoint } from '../data/grading';
import { useThemeMode } from '../theme/ThemeContext';
import type { Learner } from '../types';
import { LearnerAvatar } from './LearnerAvatar';

interface Props {
  learner: Learner | null;
  pins: Record<string, Record<string, boolean>>;
  onClose: () => void;
  onViewArtifact: (kind: 'transcript' | 'certificate', learnerName: string) => void;
}

export const GradebookDrawer = ({ learner, pins, onClose, onViewArtifact }: Props) => {
  const { tokens } = useThemeMode();
  const [openCourse, setOpenCourse] = useState<string | null>(null);

  if (!learner) return <Drawer anchor="right" open={false} onClose={onClose} />;

  const { gpa, totalGp, attempted, earned } = computeGpa(learner, categories, pins);
  const gpaPalette = gpa >= 3 ? tokens.success : gpa > 0 ? tokens.warning : tokens.info;
  const gpaLabel = gpa >= 3 ? 'Good' : gpa > 0 ? 'At Risk' : '—';

  return (
    <Drawer
      anchor="right"
      open={!!learner}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: '96vw', md: 'min(880px, 96vw)' } } }}
    >
      <Stack sx={{ height: '100vh' }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={(t) => ({ flexShrink: 0, px: 4, py: 3, borderBottom: `1px solid ${t.palette.divider}` })}
        >
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Learner Gradebook
          </Typography>
          <IconButton onClick={onClose} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </Stack>

        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
          {/* Identity strip */}
          <Box sx={(t) => ({ px: 4, py: 4, borderBottom: `1px solid ${t.palette.divider}` })}>
            <Stack direction="row" alignItems="flex-start" spacing={3} flexWrap="wrap">
              <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ minWidth: 220, flex: 1 }}>
                <LearnerAvatar name={learner.name} size={44} />
                <Stack spacing={1} sx={{ minWidth: 0, flex: 1 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {learner.name}
                    </Typography>
                    <Chip
                      size="small"
                      label={learner.badge ? 'LMS Inactive' : 'LMS Active'}
                      sx={{
                        height: 22,
                        fontSize: 11,
                        fontWeight: 600,
                        bgcolor: learner.badge
                          ? tokens.warning['shades-190-p']
                          : tokens.success['shades-190-p'],
                        color: learner.badge
                          ? tokens.warning['shades-160-p']
                          : tokens.success['shades-160-p'],
                      }}
                    />
                  </Stack>
                  <Stack direction="row" spacing={4} sx={{ mt: 1 }} flexWrap="wrap">
                    <MetaItem
                      label="Year of Passing"
                      value={learner.certState === 'completed' ? 'August, 2025' : '—'}
                    />
                    <MetaItem
                      label="Date of Publication"
                      value={learner.certState === 'completed' ? '2nd September 2025' : '—'}
                    />
                  </Stack>
                </Stack>
              </Stack>

              {/* Artifact links */}
              {learner.certState === 'completed' && (
                <Stack direction="row" spacing={2} sx={{ flexShrink: 0 }}>
                  <ArtifactCard
                    icon={<WorkspacePremiumOutlinedIcon sx={{ fontSize: 20 }} />}
                    label="Certificate"
                    publishedOn="2nd September 2025"
                    onView={() => onViewArtifact('certificate', learner.name)}
                  />
                  <ArtifactCard
                    icon={<DescriptionOutlinedIcon sx={{ fontSize: 20 }} />}
                    label="Transcript"
                    publishedOn="2nd September 2025"
                    onView={() => onViewArtifact('transcript', learner.name)}
                  />
                </Stack>
              )}
            </Stack>
          </Box>

          {/* Grades summary */}
          <Box sx={(t) => ({ p: 4, borderBottom: `1px solid ${t.palette.divider}` })}>
            <Typography variant="subtitle1" sx={{ mb: 3 }}>
              Grades Summary
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <Box
                sx={{
                  flex: 1,
                  minWidth: 220,
                  bgcolor: gpaPalette['shades-190-p'],
                  border: 'none',
                  borderRadius: 1,
                  p: 3,
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography variant="body2" sx={{ color: gpaPalette['shades-160-p'] }}>
                    GPA
                  </Typography>
                  <Typography variant="h3" sx={{ color: gpaPalette['shades-160-p'] }}>
                    {gpa.toFixed(2)}
                  </Typography>
                  <Chip
                    size="small"
                    label={gpaLabel}
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.6)',
                      color: gpaPalette['shades-160-p'],
                      fontWeight: 600,
                    }}
                  />
                </Stack>
                <Typography variant="caption" sx={{ color: gpaPalette['shades-160-p'], display: 'block', mt: 1 }}>
                  GPA = Total gradepoints / Total attempted credits
                </Typography>
              </Box>
              <Stack spacing={1} sx={{ flex: 1, minWidth: 240, justifyContent: 'center' }}>
                <SummaryRow label="Total gradepoints" value={totalGp.toFixed(2)} />
                <SummaryRow label="Attempted credits" value={String(attempted)} />
                <SummaryRow label="Credits earned" value={String(earned)} />
                <SummaryRow label="Possible credits" value={String(attempted)} />
              </Stack>
            </Stack>
          </Box>

          {/* Per-category course breakdown */}
          <Box sx={{ p: 4 }}>
            {categories.map((cat) => {
              const omitted = omittedCourseIds(learner, cat, pins[cat.key]);
              return (
                <Box key={cat.key} sx={{ mb: 4 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Box
                      sx={(t) => ({
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: t.palette[cat.accent].main,
                      })}
                    />
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {cat.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      ({cat.courses.length})
                    </Typography>
                    <Chip
                      size="small"
                      label={cat.rule.copy}
                      sx={{ ml: 'auto', height: 22, fontSize: 11 }}
                    />
                  </Stack>
                  {cat.courses.map((co) => {
                    const r = learner.results.find((x) => x.courseId === co.id);
                    if (!r) return null;
                    const isOpen = openCourse === `${learner.sisId}:${co.id}`;
                    const isOmitted = omitted.has(co.id);
                    const isI = r.letter === 'I';
                    return (
                      <Box
                        key={co.id}
                        sx={(t) => ({
                          border: `1px solid ${t.palette.divider}`,
                          borderRadius: 1,
                          mb: 2,
                          overflow: 'hidden',
                        })}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={2}
                          onClick={() =>
                            setOpenCourse(isOpen ? null : `${learner.sisId}:${co.id}`)
                          }
                          sx={{
                            p: 3,
                            cursor: 'pointer',
                            '&:hover': { bgcolor: 'action.hover' },
                          }}
                        >
                          <Typography variant="body2" sx={{ fontWeight: 600, flex: 1 }}>
                            {co.label}
                          </Typography>
                          {r.transferred && (
                            <Chip
                              size="small"
                              icon={<SwapHorizIcon sx={{ fontSize: 16 }} />}
                              label="Carried forward"
                              sx={{
                                height: 22,
                                fontSize: 11,
                                bgcolor: tokens.info['shades-190-p'],
                                color: tokens.info['shades-160-p'],
                                '.MuiChip-icon': { color: tokens.info['shades-160-p'] },
                              }}
                            />
                          )}
                          {isOmitted && (
                            <Chip
                              size="small"
                              label="Dropped from cert"
                              sx={{
                                height: 22,
                                fontSize: 11,
                                bgcolor: 'action.hover',
                                color: 'text.secondary',
                              }}
                            />
                          )}
                          <Chip
                            size="small"
                            label={isI ? 'Incomplete' : 'Completed'}
                            sx={{
                              height: 22,
                              fontSize: 11,
                              fontWeight: 600,
                              bgcolor: isI ? tokens.error['shades-190-p'] : tokens.success['shades-190-p'],
                              color: isI ? tokens.error['shades-160-p'] : tokens.success['shades-160-p'],
                            }}
                          />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Grade: {r.letter} ({gradePoint[r.letter].toFixed(2)})
                          </Typography>
                          {isOpen ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        </Stack>
                        {isOpen && (
                          <CourseDetail
                            score={r.score}
                            max={co.max}
                            isI={isI}
                            credit={co.credit ?? 1}
                            transferred={r.transferred}
                            tokens={tokens}
                          />
                        )}
                      </Box>
                    );
                  })}
                </Box>
              );
            })}
          </Box>
        </Box>
      </Stack>
    </Drawer>
  );
};

const SummaryRow = ({ label, value }: { label: string; value: string }) => (
  <Stack direction="row" justifyContent="space-between">
    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ fontWeight: 600 }}>
      {value}
    </Typography>
  </Stack>
);

const MetaItem = ({ label, value }: { label: string; value: string }) => (
  <Stack spacing={0.25}>
    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
      {label}
    </Typography>
    <Typography variant="body2" sx={{ fontWeight: 500 }}>
      {value}
    </Typography>
  </Stack>
);

const ArtifactCard = ({
  icon,
  label,
  publishedOn,
  onView,
}: {
  icon: React.ReactNode;
  label: string;
  publishedOn: string;
  onView: () => void;
}) => (
  <Tooltip title={`Open ${label}`}>
    <Box
      component="button"
      type="button"
      onClick={onView}
      sx={(t) => ({
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: 2,
        py: 1.5,
        border: `1px solid ${t.palette.divider}`,
        borderRadius: 1,
        bgcolor: t.palette.background.paper,
        cursor: 'pointer',
        textAlign: 'left',
        font: 'inherit',
        transition: 'border-color 120ms, box-shadow 120ms',
        minWidth: 180,
        '&:hover': {
          borderColor: t.palette.primary.main,
          boxShadow: t.shadows[2],
        },
      })}
    >
      <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
      <Stack spacing={0.25} sx={{ minWidth: 0, flex: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main', lineHeight: 1.2 }}>
          {label}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', lineHeight: 1.2 }}>
          Published {publishedOn}
        </Typography>
      </Stack>
    </Box>
  </Tooltip>
);

/* ----------------------------------------------------------------- */
/* Course detail — assessment breakdown + Learner vs Batch comparison */
/* ----------------------------------------------------------------- */

interface DetailProps {
  score: number;
  max: number;
  isI: boolean;
  credit: number;
  transferred?: import('../types').PrevBatchInfo;
  tokens: ReturnType<typeof useThemeMode>['tokens'];
}

const CourseDetail = ({ score, max, isI, credit, transferred, tokens }: DetailProps) => {
  const rows = breakdownAssessments(isI ? 0 : score, max);
  const total = rows.reduce((s, r) => s + r.score, 0);
  const batch = learnerVsBatch(isI ? 0 : score, max);

  return (
    <Box sx={(t) => ({ p: 3, borderTop: `1px solid ${t.palette.divider}`, bgcolor: 'background.default' })}>
      <Typography
        variant="caption"
        sx={{ color: 'text.secondary', display: 'block', mb: 2, fontStyle: 'italic' }}
      >
        This course contains {credit} Credit
      </Typography>

      {transferred && (
        <Box
          sx={{
            mb: 3,
            p: 2,
            bgcolor: tokens.info['shades-190-p'],
            borderRadius: 1,
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: tokens.info['shades-160-p'], fontWeight: 600, display: 'block' }}
          >
            Carried forward from previous batch
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: tokens.info['shades-160-p'], display: 'block' }}
          >
            Batch: {transferred.batchName} · Completed on: {transferred.completedOn}
            {transferred.originalMax && transferred.originalMax !== max
              ? ` · Original total: ${transferred.originalMax}`
              : ''}
          </Typography>
        </Box>
      )}

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="stretch">
        {/* Left: assessment table */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box
            component="table"
            sx={(t) => ({
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': {
                p: 2,
                borderBottom: `1px solid ${t.palette.divider}`,
                verticalAlign: 'top',
              },
              '& thead th': {
                bgcolor: t.palette.action.hover,
                color: t.palette.text.secondary,
                fontWeight: 600,
                fontSize: 12,
                textAlign: 'left',
              },
              '& tbody td': { fontSize: 13 },
            })}
          >
            <thead>
              <tr>
                <Box component="th" sx={{ width: 56 }}>
                  No.
                </Box>
                <Box component="th">Assessment</Box>
                <Box component="th" sx={{ textAlign: 'right !important', width: 110 }}>
                  Marks
                </Box>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.no}>
                  <Box component="td" sx={{ color: 'text.secondary' }}>
                    {row.no}
                  </Box>
                  <Box component="td">
                    <Typography variant="body2">{row.label}</Typography>
                    {row.tag && (
                      <Chip
                        size="small"
                        label={row.tag}
                        sx={{
                          mt: 1,
                          height: 22,
                          fontSize: 11,
                          color: 'primary.main',
                          bgcolor: 'transparent',
                          border: (t) => `1px solid ${t.palette.primary.main}`,
                        }}
                      />
                    )}
                  </Box>
                  <Box
                    component="td"
                    sx={{
                      textAlign: 'right',
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {isI ? '—' : `${row.score} / ${row.max}`}
                  </Box>
                </tr>
              ))}
              <tr>
                <Box
                  component="td"
                  sx={(t) => ({ bgcolor: t.palette.action.hover, borderBottom: 'none !important' })}
                />
                <Box
                  component="td"
                  sx={(t) => ({
                    bgcolor: t.palette.action.hover,
                    fontWeight: 600,
                    borderBottom: 'none !important',
                  })}
                >
                  Total
                </Box>
                <Box
                  component="td"
                  sx={(t) => ({
                    bgcolor: t.palette.action.hover,
                    textAlign: 'right',
                    fontWeight: 700,
                    fontVariantNumeric: 'tabular-nums',
                    borderBottom: 'none !important',
                  })}
                >
                  {isI ? '—' : `${total} / ${max}`}
                </Box>
              </tr>
            </tbody>
          </Box>
        </Box>

        {/* Right: Learner vs Batch */}
        <Box
          sx={(t) => ({
            width: { xs: '100%', md: 240 },
            flexShrink: 0,
            border: `1px solid ${t.palette.divider}`,
            borderRadius: 1,
            p: 3,
            bgcolor: t.palette.background.paper,
            display: 'flex',
            flexDirection: 'column',
          })}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2 }}>
            Learner vs Batch
          </Typography>
          <Box
            sx={{
              flex: 1,
              minHeight: 160,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-around',
              gap: 2,
              pb: 1,
            }}
          >
            {(
              [
                { label: 'Learner', value: batch.learner, accent: true },
                { label: 'Median', value: batch.median, accent: false },
                { label: 'Max', value: batch.max, accent: false },
              ] as const
            ).map((b) => (
              <Stack key={b.label} alignItems="center" spacing={1} sx={{ flex: 1 }}>
                <Typography
                  variant="caption"
                  sx={{ color: 'primary.main', fontWeight: 700, fontSize: 13 }}
                >
                  {b.value}
                </Typography>
                <Box
                  sx={(t) => ({
                    width: '60%',
                    minHeight: 4,
                    height: `${Math.max(4, (b.value / batch.max) * 120)}px`,
                    bgcolor: b.accent ? t.palette.primary.main : t.palette.primary.dark,
                    borderRadius: '2px 2px 0 0',
                    opacity: b.accent ? 1 : 0.85,
                  })}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {b.label}
                </Typography>
              </Stack>
            ))}
          </Box>
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', textAlign: 'center', mt: 1 }}
          >
            {batch.percentile}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

/** Deterministic 4-row breakdown that always sums to `score` / `max`. */
const breakdownAssessments = (score: number, max: number) => {
  const att = Math.max(1, Math.round(max * 0.1));
  const q1 = Math.max(1, Math.round(max * 0.25));
  const q2 = Math.max(1, Math.round(max * 0.25));
  const proj = Math.max(1, max - att - q1 - q2);
  let remaining = Math.min(score, max);
  const give = (cap: number) => {
    const v = Math.max(0, Math.min(cap, remaining));
    remaining -= v;
    return v;
  };
  const attS = give(att);
  const q1S = give(q1);
  const q2S = give(q2);
  const projS = give(proj);
  return [
    { no: 1, label: 'Attendance', score: attS, max: att },
    {
      no: 2,
      label: 'Project: Problem Statement',
      score: projS,
      max: proj,
      tag: 'Tagged on e-portfolio',
    },
    { no: 3, label: 'Introduction: Graded Quiz', score: q1S, max: q1 },
    { no: 4, label: 'Application: Graded Quiz', score: q2S, max: q2 },
  ];
};

/** Stable mock distribution so the bar chart looks plausible. */
const learnerVsBatch = (score: number, max: number) => {
  const median = Math.max(1, Math.round(max * 0.81));
  const batchMax = Math.min(Math.round(max * 1.1), max + 10);
  const percentile =
    score >= median + Math.round(max * 0.05)
      ? 'Top 25%'
      : score >= median
        ? 'Top 50%'
        : 'Bottom 50%';
  return { learner: score, median, max: batchMax, percentile };
};

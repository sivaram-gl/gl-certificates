import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Popover,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DoNotDisturbOnOutlinedIcon from '@mui/icons-material/DoNotDisturbOnOutlined';
import { useState, type MouseEvent } from 'react';
import { gradePoint } from '../data/grading';
import { useThemeMode } from '../theme/ThemeContext';
import type { Course, CourseCategory, CourseResult, LetterGrade } from '../types';

export interface SwapCandidate {
  id: string;
  label: string;
  score: number;
  max: number;
  letter: LetterGrade;
}

interface Props {
  course: Course;
  result: CourseResult | undefined;
  category: CourseCategory;
  /** Course ids in this category currently omitted from the cert (manual + auto). */
  omitted: Set<string>;
  /** Tier=='none' or otherwise no result -> show em-dash. */
  isInactive: boolean;
  /** Categories where omit toggle is meaningful (more candidates than the cap). */
  canSwapOmit: boolean;
  /** Other course ids in the category that *could* take this slot. */
  swapCandidates: SwapCandidate[];
  onSwapOmit: (newOmittedId: string, currentlyOmittedId: string) => void;
  /** True while a course-level recompute is in-flight for this column. */
  recomputing?: boolean;
}

/**
 * One grade cell. Renders:
 *  - "—" for inactive learners or unassigned categories without scores.
 *  - "score (Letter)" for active learners.
 *  - IC text in error.dark (light) / error.light (dark) — no fill.
 *  - swap_horiz suffix for transferred (carry-forward) courses with a
 *    hover popover (prev batch + completed-on + original total when max differs).
 *  - Faded text + do_not_disturb_on icon when course is omitted from cert;
 *    hover-edit affordance opens a swap menu (when multiple candidates exist).
 */
export const GradeCell = ({
  course,
  result,
  category,
  omitted,
  isInactive,
  canSwapOmit,
  swapCandidates,
  onSwapOmit,
  recomputing,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [xferAnchor, setXferAnchor] = useState<HTMLElement | null>(null);

  const baseSx = (extra?: any) => (t: any) => ({
    p: 3,
    verticalAlign: 'middle',
    borderRight: `1px solid ${t.palette.divider}`,
    borderBottom: `1px solid ${t.palette.divider}`,
    whiteSpace: 'nowrap',
    ...extra,
  });

  if (isInactive || !result) {
    return (
      <Box component="td" sx={baseSx({ color: 'text.disabled' })}>
        —
      </Box>
    );
  }

  const isI = result.letter === 'I';
  const isOmitted = omitted.has(course.id);
  const isUnassigned = !!category.unassigned;

  const openMenu = (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };
  const closeMenu = () => setAnchorEl(null);

  // Color rule (#8): IC -> error.dark text, no fill. All others: text.primary.
  const valueColor = isI
    ? (t: any) => (t.palette.mode === 'light' ? t.palette.error.dark : t.palette.error.light)
    : 'text.primary';

  // Cell text. For unassigned categories with IC -> em-dash (no rule binds it).
  const textNode = isUnassigned && isI ? (
    <Typography variant="body2" sx={{ color: 'text.disabled' }}>—</Typography>
  ) : (
    <Typography
      variant="body2"
      component="span"
      sx={{
        color: valueColor,
        fontWeight: 500,
        opacity: isOmitted ? 0.45 : 1,
        textDecoration: isOmitted ? 'line-through' : 'none',
        textDecorationThickness: isOmitted ? '1.5px' : undefined,
        cursor: isOmitted ? 'help' : 'inherit',
      }}
    >
      {isI ? 'I' : `${result.score} (${result.letter})`}
    </Typography>
  );

  // Wrap the marks in a tooltip when omitted — the whole value becomes the
  // hover target instead of an extra icon next to it.
  const valueWithOmitTooltip = isOmitted ? (
    <Tooltip
      title={
        <Box sx={{ p: 0.5, lineHeight: 1.5 }}>
          <Typography variant="caption" sx={{ color: 'inherit', fontWeight: 600, display: 'block' }}>
            Dropped from certificate
          </Typography>
          <Typography variant="caption" sx={{ color: 'inherit', display: 'block' }}>
            {category.rule.kind === 'allow_fails'
              ? `Up to ${category.rule.allowed} IC grades may be dropped per rule.`
              : category.rule.kind === 'best_n'
                ? `Only the top ${category.rule.n} grades count toward the certificate.`
                : ''}
          </Typography>
          {canSwapOmit && (
            <Typography variant="caption" sx={{ color: 'inherit', display: 'block', mt: 0.5 }}>
              Click the edit icon to swap which course is dropped.
            </Typography>
          )}
        </Box>
      }
    >
      <Box component="span" sx={{ display: 'inline-flex' }}>{textNode}</Box>
    </Tooltip>
  ) : (
    textNode
  );

  return (
    <Box
      component="td"
      sx={baseSx({ position: 'relative' })}
      className="grade-cell"
    >
      <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        sx={{
          opacity: recomputing ? 0.4 : 1,
          transition: 'opacity 160ms',
          '&:hover .omit-edit': { opacity: 1 },
        }}
      >
        {valueWithOmitTooltip}

        {result.transferred && (
          <>
            <Tooltip title="Carried forward from a previous batch — click for details">
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  setXferAnchor(e.currentTarget);
                }}
                aria-label="Carry-forward course details"
                sx={{ p: 0.25, color: 'primary.main' }}
              >
                <SwapHorizIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <TransferredPopover
              anchorEl={xferAnchor}
              onClose={() => setXferAnchor(null)}
              transferred={result.transferred}
              currentMax={course.max}
            />
          </>
        )}

        {isOmitted && canSwapOmit && (
          <Box sx={{ ml: 'auto', display: 'inline-flex' }}>
            <IconButton
              className="omit-edit"
              size="small"
              onClick={openMenu}
              aria-label="Swap which course is dropped"
              sx={{
                opacity: 0,
                transition: 'opacity 120ms',
                p: 0.25,
                color: 'primary.main',
              }}
            >
              <EditOutlinedIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Box>
        )}
      </Stack>

      <SwapMenu
        anchorEl={anchorEl}
        onClose={closeMenu}
        currentCourse={course}
        currentResult={result}
        candidates={swapCandidates.filter((c) => c.id !== course.id)}
        onPick={(newId) => {
          onSwapOmit(newId, course.id);
          closeMenu();
        }}
      />
    </Box>
  );
};

/* ------------------------------------------------------------------ */
/* Transferred (carry-forward) popover — click-triggered.             */
/* Shows the OLD course name + the marks/total from the previous batch */
/* (the course may have been renamed and re-weighted since).           */
/* ------------------------------------------------------------------ */

const TransferredPopover = ({
  anchorEl,
  onClose,
  transferred,
  currentMax,
}: {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  transferred: NonNullable<CourseResult['transferred']>;
  currentMax: number;
}) => {
  const maxChanged =
    transferred.originalMax != null && transferred.originalMax !== currentMax;
  return (
    <Popover
      open={!!anchorEl}
      anchorEl={anchorEl}
      onClose={onClose}
      onClick={(e) => e.stopPropagation()}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      slotProps={{ paper: { sx: { p: 0, minWidth: 260, maxWidth: 320 } } }}
    >
      <Box
        sx={(t) => ({
          px: 3,
          py: 2,
          bgcolor: 'action.hover',
          borderBottom: `1px solid ${t.palette.divider}`,
        })}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <SwapHorizIcon sx={{ fontSize: 16, color: 'primary.main' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '1.25px',
              textTransform: 'uppercase',
              color: 'text.secondary',
            }}
          >
            Carried forward
          </Typography>
        </Stack>
      </Box>

      <Stack spacing={1.5} sx={{ px: 3, py: 2 }}>
        {transferred.originalLabel && (
          <DetailRow label="Course (previous batch)">
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {transferred.originalLabel}
            </Typography>
          </DetailRow>
        )}
        <DetailRow label="Previous batch">
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {transferred.batchName}
          </Typography>
        </DetailRow>
        <DetailRow label="Completed on">
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {transferred.completedOn}
          </Typography>
        </DetailRow>
        {transferred.originalScore != null && transferred.originalMax != null && (
          <DetailRow label="Marks (previous batch)">
            <Typography variant="body2" sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
              {transferred.originalScore} / {transferred.originalMax}
            </Typography>
          </DetailRow>
        )}
        {maxChanged && (
          <Box
            sx={(t) => ({
              mt: 0.5,
              px: 2,
              py: 1.5,
              borderRadius: 1,
              bgcolor: t.palette.action.hover,
              border: `1px dashed ${t.palette.divider}`,
            })}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Total marks changed since the previous batch — this course is now out of{' '}
              <strong>{currentMax}</strong> (was {transferred.originalMax}). Marks shown in the
              column are rescaled to the current total.
            </Typography>
          </Box>
        )}
      </Stack>
    </Popover>
  );
};

const DetailRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Stack spacing={0.25}>
    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
      {label}
    </Typography>
    {children}
  </Stack>
);

/* ------------------------------------------------------------------ */
/* Swap menu — header (currently dropped) + structured candidate list */
/* ------------------------------------------------------------------ */

interface SwapMenuProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  currentCourse: Course;
  currentResult: CourseResult;
  candidates: SwapCandidate[];
  onPick: (id: string) => void;
}

const SwapMenu = ({
  anchorEl,
  onClose,
  currentCourse,
  currentResult,
  candidates,
  onPick,
}: SwapMenuProps) => {
  const { tokens } = useThemeMode();
  const open = !!anchorEl;
  const currentGp = gradePoint[currentResult.letter];

  /** Bold-name + monospace marks marker — used for both header and candidate rows. */
  const MarksBlock = ({
    score,
    max,
    letter,
    emphasized,
  }: {
    score: number;
    max: number;
    letter: LetterGrade;
    emphasized?: boolean;
  }) => (
    <Stack alignItems="flex-end" spacing={0} sx={{ flexShrink: 0, minWidth: 88, lineHeight: 1.2 }}>
      <Typography
        component="span"
        sx={{
          fontSize: emphasized ? 15 : 14,
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          color: 'text.primary',
        }}
      >
        {score}
        <Box component="span" sx={{ color: 'text.disabled', fontWeight: 400, mx: 0.25 }}>
          /
        </Box>
        {max}
      </Typography>
      <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mt: 0.25 }}>
        <Box
          component="span"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 24,
            height: 18,
            px: 0.5,
            borderRadius: 0.5,
            bgcolor: tokens.action.hover,
            color: 'text.primary',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: 0,
          }}
        >
          {letter}
        </Box>
        <Typography
          component="span"
          sx={{ fontSize: 11, color: 'text.secondary', letterSpacing: 0, fontVariantNumeric: 'tabular-nums' }}
        >
          {gradePoint[letter].toFixed(2)} GP
        </Typography>
      </Stack>
    </Stack>
  );

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      onClick={(e) => e.stopPropagation()}
      slotProps={{
        paper: {
          elevation: 8,
          sx: (t) => ({
            minWidth: 380,
            p: 0,
            border: `1px solid ${t.palette.divider}`,
            boxShadow:
              t.palette.mode === 'light'
                ? '0 12px 32px -8px rgba(15, 23, 42, 0.18), 0 4px 12px -2px rgba(15, 23, 42, 0.08)'
                : '0 12px 32px -8px rgba(0, 0, 0, 0.6), 0 4px 12px -2px rgba(0, 0, 0, 0.4)',
          }),
        },
      }}
      MenuListProps={{ sx: { p: 0 } }}
    >
      {/* Header — currently dropped */}
      <Box
        sx={(t) => ({
          px: 3,
          py: 2,
          bgcolor: 'action.hover',
          borderBottom: `1px solid ${t.palette.divider}`,
        })}
      >
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <DoNotDisturbOnOutlinedIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '1.25px',
              textTransform: 'uppercase',
              color: 'text.secondary',
            }}
          >
            Currently dropped
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2}>
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 600,
              color: 'text.primary',
              flex: 1,
              whiteSpace: 'normal',
              lineHeight: 1.35,
            }}
          >
            {currentCourse.label}
          </Typography>
          <MarksBlock
            score={currentResult.score}
            max={currentCourse.max}
            letter={currentResult.letter}
            emphasized
          />
        </Stack>
      </Box>

      {/* Section heading */}
      <Box sx={{ px: 3, pt: 2, pb: 1 }}>
        <Typography
          sx={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '1.25px',
            textTransform: 'uppercase',
            color: 'text.secondary',
          }}
        >
          Replace with
        </Typography>
      </Box>

      {candidates.length === 0 && (
        <Box sx={{ px: 3, pb: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.disabled' }}>
            No other candidates in this category.
          </Typography>
        </Box>
      )}

      {candidates.map((c) => {
        const candGp = gradePoint[c.letter];
        const delta = candGp - currentGp;
        // Delta semantics: dropping the *current* (lower-GP) means swapping in
        // means *current* moves into the cert. So a positive delta = better cert.
        const deltaIsBetter = delta > 0;
        const deltaIsWorse = delta < 0;
        return (
          <MenuItem
            key={c.id}
            onClick={() => onPick(c.id)}
            sx={(t) => ({
              py: 1.5,
              px: 3,
              borderTop: `1px solid ${t.palette.divider}`,
              '&:hover': { bgcolor: 'action.hover' },
            })}
          >
            <Stack direction="row" alignItems="center" spacing={2} sx={{ width: '100%' }}>
              <Stack spacing={0.25} sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: 'text.primary',
                    whiteSpace: 'normal',
                    lineHeight: 1.35,
                  }}
                >
                  {c.label}
                </Typography>
                {(deltaIsBetter || deltaIsWorse) && (
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <Box
                      component="span"
                      sx={{
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: 0,
                        color: deltaIsBetter
                          ? tokens.success['shades-160-p']
                          : 'text.secondary',
                      }}
                    >
                      {deltaIsBetter ? '↑' : '↓'} {Math.abs(delta).toFixed(2)} GP vs current
                    </Box>
                  </Stack>
                )}
              </Stack>
              <MarksBlock score={c.score} max={c.max} letter={c.letter} />
            </Stack>
          </MenuItem>
        );
      })}
    </Menu>
  );
};

import { Box, Chip, CircularProgress, IconButton, LinearProgress, Stack, Tooltip, Typography } from '@mui/material';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import { useThemeMode } from '../theme/ThemeContext';
import type { Course } from '../types';

interface Props {
  course: Course;
  busy?: boolean;
  onRecompute?: () => void;
}

/**
 * Course column header.
 * Shows course name (line 1), then total marks + course-state chip (line 2).
 * Hover reveals a Recompute affordance that recalculates marks for ALL learners
 * in this column; while busy, a LinearProgress sits at the bottom of the header
 * and cells in this column dim (handled by the row).
 */
export const CourseColHeader = ({ course, busy, onRecompute }: Props) => {
  const { tokens } = useThemeMode();
  const isInProgress = course.state === 'in_progress';

  const palette = isInProgress ? tokens.warning : tokens.success;
  const stateLabel = isInProgress ? 'In progress' : 'Completed';

  return (
    <Box
      component="th"
      className="course-col-header"
      sx={(t) => ({
        position: 'sticky',
        top: 44,
        zIndex: 5,
        bgcolor: t.palette.mode === 'light' ? '#F5F5F5' : '#262626',
        height: 56,
        verticalAlign: 'middle',
        borderRight: `1px solid ${t.palette.divider}`,
        borderBottom: `1px solid ${t.palette.divider}`,
        px: 3,
        textAlign: 'left',
        minWidth: 200,
        fontWeight: 600,
        '&:hover .recompute-btn': { opacity: busy ? undefined : 1 },
      })}
    >
      <Stack direction="row" alignItems="flex-start" spacing={1} sx={{ pt: 1, pb: 1 }}>
        <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
              whiteSpace: 'normal',
              lineHeight: 1.3,
            }}
          >
            {course.label}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 0 }}>
              Total: {course.max}
            </Typography>
            <Tooltip
              title={
                isInProgress
                  ? 'Course is still in progress; grades may change.'
                  : 'Course delivery and grading are complete.'
              }
            >
              <Chip
                size="small"
                label={stateLabel}
                sx={{
                  height: 20,
                  fontSize: 11,
                  fontWeight: 600,
                  bgcolor: palette['shades-190-p'],
                  color: palette['shades-160-p'],
                  border: 'none',
                  '.MuiChip-label': { px: 1 },
                }}
              />
            </Tooltip>
          </Stack>
        </Stack>

        {onRecompute && (
          <Tooltip title={busy ? 'Recomputing marks…' : 'Recompute marks'}>
            <span>
              <IconButton
                className="recompute-btn"
                size="small"
                disabled={busy}
                onClick={(e) => {
                  e.stopPropagation();
                  onRecompute();
                }}
                aria-label="Recompute marks"
                sx={{
                  opacity: busy ? 1 : 0,
                  transition: 'opacity 120ms',
                  p: 0.5,
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              >
                {busy ? (
                  <CircularProgress size={14} thickness={5} />
                ) : (
                  <RestartAltOutlinedIcon sx={{ fontSize: 16 }} />
                )}
              </IconButton>
            </span>
          </Tooltip>
        )}
      </Stack>

      {busy && (
        <LinearProgress
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 2,
          }}
        />
      )}
    </Box>
  );
};

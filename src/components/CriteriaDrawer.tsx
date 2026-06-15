import {
  Box,
  Button,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChecklistIcon from '@mui/icons-material/Checklist';
import AddIcon from '@mui/icons-material/Add';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { categories } from '../data/categories';
import { useThemeMode } from '../theme/ThemeContext';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const CriteriaDrawer = ({ open, onClose }: Props) => {
  const { tokens } = useThemeMode();
  const ruleGroups = categories.filter((c) => !c.unassigned);
  const unassigned = categories.find((c) => c.unassigned);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: '96vw', md: 'min(560px, 96vw)' } } }}
    >
      <Stack sx={{ height: '100vh' }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={(t) => ({ flexShrink: 0, px: 4, py: 3, borderBottom: `1px solid ${t.palette.divider}` })}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <ChecklistIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h5">Program Completion Criteria</Typography>
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Button variant="outlined" size="small" startIcon={<AddIcon />}>
              Add Rule
            </Button>
            <IconButton onClick={onClose} aria-label="Close">
              <CloseIcon />
            </IconButton>
          </Stack>
        </Stack>

        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 4 }}>
          {ruleGroups.map((g) => (
            <Box key={g.key} sx={{ mb: 4 }}>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <Box
                  sx={(t) => ({
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: t.palette[g.accent].main,
                  })}
                />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {g.title}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  ({g.courses.length})
                </Typography>
              </Stack>
              <Box
                sx={(t) => ({
                  display: 'flex',
                  border: `1px solid ${t.palette.divider}`,
                  borderRadius: 1,
                  overflow: 'hidden',
                })}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box
                    sx={(t) => ({
                      px: 3,
                      py: 2,
                      bgcolor: 'action.hover',
                      borderBottom: `1px solid ${t.palette.divider}`,
                    })}
                  >
                    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                      Courses
                    </Typography>
                  </Box>
                  {g.courses.map((c) => (
                    <Box
                      key={c.id}
                      sx={(t) => ({
                        px: 3,
                        py: 2,
                        borderBottom: `1px solid ${t.palette.divider}`,
                        '&:last-child': { borderBottom: 'none' },
                      })}
                    >
                      <Typography variant="body2">{c.label}</Typography>
                    </Box>
                  ))}
                </Box>
                <Box
                  sx={(t) => ({
                    width: 200,
                    flexShrink: 0,
                    borderLeft: `1px solid ${t.palette.divider}`,
                    display: 'flex',
                    flexDirection: 'column',
                  })}
                >
                  <Box
                    sx={(t) => ({
                      px: 3,
                      py: 2,
                      bgcolor: 'action.hover',
                      borderBottom: `1px solid ${t.palette.divider}`,
                    })}
                  >
                    <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                      Rule
                    </Typography>
                  </Box>
                  <Box sx={{ flex: 1, p: 3 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {g.rule.copy}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}

          {unassigned && (
            <Box>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <WarningAmberIcon sx={{ fontSize: 18, color: tokens.warning['shades-160-p'] }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Unassigned Courses
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  ({unassigned.courses.length})
                </Typography>
              </Stack>
              <Box
                sx={{
                  border: `1px dashed ${tokens.warning.main}`,
                  bgcolor: tokens.warning['shades-190-p'],
                  borderRadius: 1,
                  overflow: 'hidden',
                }}
              >
                {unassigned.courses.map((c) => (
                  <Stack
                    key={c.id}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={(t) => ({
                      px: 3,
                      py: 2,
                      borderBottom: `1px solid ${t.palette.divider}`,
                      '&:last-child': { borderBottom: 'none' },
                    })}
                  >
                    <Typography variant="body2" sx={{ color: tokens.warning['shades-160-p'] }}>
                      {c.label}
                    </Typography>
                    <Button size="small" sx={{ color: 'primary.main' }}>
                      Assign
                    </Button>
                  </Stack>
                ))}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
                These courses aren't part of any completion rule yet. Assign them to a category for
                them to count toward program completion.
              </Typography>
            </Box>
          )}
        </Box>
      </Stack>
    </Drawer>
  );
};

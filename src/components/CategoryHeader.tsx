import { Box, Stack, Tooltip, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import type { CourseCategory } from '../types';

interface Props {
  category: CourseCategory;
}

/** Group-row header (top sticky band): category title + completion-rule popover. */
export const CategoryHeader = ({ category }: Props) => (
  <Box
    component="th"
    colSpan={category.courses.length}
    sx={(t) => ({
      position: 'sticky',
      top: 0,
      zIndex: 6,
      bgcolor: t.palette.mode === 'light' ? '#ECECEC' : t.palette.background.paper,
      borderRight: `1px solid ${t.palette.divider}`,
      borderBottom: `1px solid ${t.palette.divider}`,
      height: 44,
      px: 3,
      textAlign: 'center',
      fontWeight: 600,
      verticalAlign: 'middle',
    })}
  >
    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{category.title}</Typography>
      <Tooltip title={category.rule.copy}>
        <InfoOutlinedIcon sx={{ fontSize: 17, color: 'text.disabled', cursor: 'help' }} />
      </Tooltip>
    </Stack>
  </Box>
);

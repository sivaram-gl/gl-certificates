import { Box, Tab, Tabs } from '@mui/material';
import { useState } from 'react';

const items = [
  'Engagement',
  'Learners',
  'Groups',
  'Courses',
  'Groups/Cohorts',
  'Feedback',
  'Content Delivery',
  'Certificates',
];

export const SubTabs = () => {
  const [value, setValue] = useState(items.indexOf('Certificates'));
  return (
    <Box
      sx={(t) => ({
        height: 48,
        flexShrink: 0,
        bgcolor: 'action.hover',
        borderBottom: `1px solid ${t.palette.divider}`,
        px: 1,
      })}
    >
      <Tabs
        value={value}
        onChange={(_, v) => setValue(v)}
        variant="scrollable"
        scrollButtons={false}
        sx={{ minHeight: 48 }}
      >
        {items.map((label) => (
          <Tab
            key={label}
            label={label}
            sx={{ minHeight: 48, fontSize: 14, textTransform: 'none', fontWeight: 400, '&.Mui-selected': { fontWeight: 600 } }}
          />
        ))}
      </Tabs>
    </Box>
  );
};

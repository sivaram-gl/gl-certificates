import { Box, Stack, Typography, alpha } from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import CoPresentOutlinedIcon from '@mui/icons-material/CoPresentOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';

interface Item {
  Icon: typeof DashboardOutlinedIcon;
  label: string;
  active?: boolean;
}

const items: Item[] = [
  { Icon: DashboardOutlinedIcon, label: 'Dashboard' },
  { Icon: GroupsOutlinedIcon, label: 'Batches', active: true },
  { Icon: CategoryOutlinedIcon, label: 'Programs' },
  { Icon: BadgeOutlinedIcon, label: 'All Learners' },
  { Icon: CoPresentOutlinedIcon, label: 'Gurus' },
  { Icon: AdminPanelSettingsOutlinedIcon, label: 'Admin' },
  { Icon: PaymentsOutlinedIcon, label: 'Payments' },
  { Icon: SupportAgentOutlinedIcon, label: 'Support' },
  { Icon: ForumOutlinedIcon, label: 'Comms' },
  { Icon: BarChartOutlinedIcon, label: 'Reports' },
  { Icon: DescriptionOutlinedIcon, label: 'Content' },
  { Icon: RocketLaunchOutlinedIcon, label: 'Excelerate' },
];

export const Sidebar = () => (
  <Box
    component="aside"
    sx={(t) => ({
      width: 80,
      flexShrink: 0,
      bgcolor: 'background.paper',
      borderRight: `1px solid ${t.palette.divider}`,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      py: 2,
      px: 1,
      overflowY: 'auto',
      zIndex: 30,
    })}
  >
    <Box sx={{ pb: 2 }}>
      <Box component="img" src={`${import.meta.env.BASE_URL}great-learning-mark.svg`} alt="Great Learning" sx={{ width: 40, height: 40, display: 'block' }} />
    </Box>
    {items.map((it) => (
      <Stack
        key={it.label}
        alignItems="center"
        spacing={0.5}
        sx={{
          width: 64,
          cursor: 'pointer',
          '&:hover .pill': { bgcolor: 'action.hover' },
        }}
      >
        <Box
          className="pill"
          sx={(t) => ({
            width: 56,
            height: 32,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: it.active ? alpha(t.palette.primary.main, 0.1) : 'transparent',
          })}
        >
          <it.Icon sx={{ fontSize: 24, color: it.active ? 'primary.main' : 'text.secondary' }} />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontWeight: it.active ? 700 : 500,
            color: it.active ? 'primary.main' : 'text.secondary',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: 64,
          }}
        >
          {it.label}
        </Typography>
      </Stack>
    ))}
  </Box>
);

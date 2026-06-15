import { Avatar, Badge, Box, IconButton, InputBase, Stack, Typography } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BookmarksOutlinedIcon from '@mui/icons-material/BookmarksOutlined';
import HelpOutlineOutlinedIcon from '@mui/icons-material/HelpOutlineOutlined';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { useThemeMode } from '../theme/ThemeContext';

export const TopBar = () => {
  const { mode, toggleMode } = useThemeMode();
  return (
    <Box
      sx={(t) => ({
        height: 72,
        flexShrink: 0,
        bgcolor: 'background.paper',
        borderBottom: `1px solid ${t.palette.divider}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 4,
        zIndex: 20,
      })}
    >
      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
        PGP-AIML-BA-UTA-Dec24-A
      </Typography>
      <Stack direction="row" alignItems="center" spacing={3}>
        <Box
          sx={(t) => ({
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1,
            border: `1px solid ${t.palette.action.disabled}`,
            borderRadius: 1,
            px: 3,
            py: 2,
            width: 240,
            color: 'text.disabled',
          })}
        >
          <SearchIcon sx={{ fontSize: 20 }} />
          <InputBase placeholder="Search" sx={{ fontSize: 14, color: 'text.primary', flex: 1 }} />
        </Box>
        <IconButton size="small"><BookmarksOutlinedIcon /></IconButton>
        <IconButton size="small"><HelpOutlineOutlinedIcon /></IconButton>
        <IconButton size="small">
          <Badge color="primary" badgeContent={2}>
            <NotificationsOutlinedIcon />
          </Badge>
        </IconButton>
        <IconButton size="small" onClick={toggleMode} aria-label="Toggle color mode">
          {mode === 'light' ? <DarkModeOutlinedIcon /> : <LightModeOutlinedIcon />}
        </IconButton>
        <Avatar sx={{ width: 40, height: 40, bgcolor: 'primary.light', color: 'primary.dark', fontSize: 14, fontWeight: 600 }}>
          SR
        </Avatar>
      </Stack>
    </Box>
  );
};

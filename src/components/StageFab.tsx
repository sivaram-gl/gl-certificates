import { Box, Fab, FormControlLabel, Stack, Switch, Tooltip } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import CloseIcon from '@mui/icons-material/Close';
import VerifiedIcon from '@mui/icons-material/Verified';
import ScheduleIcon from '@mui/icons-material/Schedule';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { useState } from 'react';
import type { ProgramStage } from '../types';

interface Props {
  stage: ProgramStage;
  onChangeStage: (s: ProgramStage) => void;
  combined: boolean;
  onToggleCombined: (v: boolean) => void;
}

export const StageFab = ({ stage, onChangeStage, combined, onToggleCombined }: Props) => {
  const [open, setOpen] = useState(false);

  const stages: { key: ProgramStage; label: string; Icon: typeof VerifiedIcon }[] = [
    { key: 'completed', label: 'Stage: Completed', Icon: VerifiedIcon },
    { key: 'released', label: 'Stage: Released (publishing)', Icon: RocketLaunchIcon },
    { key: 'ongoing-ready', label: 'Stage: Ongoing — within 30 days', Icon: ScheduleIcon },
    { key: 'ongoing-early', label: 'Stage: Ongoing — early', Icon: HourglassEmptyIcon },
  ];

  return (
    <Box
      sx={{
        position: 'fixed',
        right: 4,
        bottom: 4,
        zIndex: 70,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 2,
      }}
    >
      {open && (
        <Stack spacing={1.5} alignItems="flex-end">
          {/* Combined-program scenario toggle */}
          <Box
            sx={(t) => ({
              px: 2,
              py: 1,
              bgcolor: 'background.paper',
              borderRadius: 1,
              border: `1px solid ${t.palette.divider}`,
            })}
          >
            <FormControlLabel
              sx={{ m: 0 }}
              control={
                <Switch
                  size="small"
                  checked={combined}
                  onChange={(e) => onToggleCombined(e.target.checked)}
                />
              }
              label={
                <Box component="span" sx={{ fontSize: 12, fontWeight: 600 }}>
                  Combined program
                </Box>
              }
            />
          </Box>
          {stages.map((s) => {
            const active = stage === s.key;
            return (
              <Stack
                key={s.key}
                direction="row"
                alignItems="center"
                spacing={1}
                onClick={() => {
                  onChangeStage(s.key);
                  setOpen(false);
                }}
                sx={{ cursor: 'pointer' }}
              >
                <Box
                  sx={(t) => ({
                    fontSize: 12,
                    fontWeight: 600,
                    px: 3,
                    py: 1.5,
                    bgcolor: active ? 'primary.main' : 'background.paper',
                    color: active ? 'primary.contrastText' : 'text.secondary',
                    borderRadius: 1,
                    border: `1px solid ${active ? 'transparent' : t.palette.divider}`,
                    whiteSpace: 'nowrap',
                  })}
                >
                  {s.label}
                </Box>
                <Fab
                  size="medium"
                  sx={{
                    bgcolor: active ? 'primary.main' : 'background.paper',
                    color: active ? 'primary.contrastText' : 'primary.main',
                  }}
                >
                  <s.Icon />
                </Fab>
              </Stack>
            );
          })}
        </Stack>
      )}

      <Tooltip title="Program stage" placement="left">
        <Fab color="primary" onClick={() => setOpen((v) => !v)}>
          {open ? <CloseIcon /> : <TuneIcon />}
        </Fab>
      </Tooltip>
    </Box>
  );
};

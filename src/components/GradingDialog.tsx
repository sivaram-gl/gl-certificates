import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { howToCalculate, keyLogic } from '../data/grading';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const GradingDialog = ({ open, onClose }: Props) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      Grading key &amp; logic
      <IconButton onClick={onClose} aria-label="Close" size="small">
        <CloseIcon />
      </IconButton>
    </DialogTitle>
    <DialogContent dividers>
      <Box
        sx={(t) => ({
          border: `1px solid ${t.palette.divider}`,
          borderRadius: 1,
          overflow: 'hidden',
          mb: 4,
        })}
      >
        <Box
          sx={(t) => ({
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 1fr',
            bgcolor: 'action.hover',
            px: 3,
            py: 2,
            borderBottom: `1px solid ${t.palette.divider}`,
          })}
        >
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            Marks % bracket
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            Grade Point
          </Typography>
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            Letter Grade
          </Typography>
        </Box>
        {keyLogic.map((k) => (
          <Box
            key={k.letter}
            sx={(t) => ({
              display: 'grid',
              gridTemplateColumns: '1.6fr 1fr 1fr',
              px: 3,
              py: 2,
              borderBottom: `1px solid ${t.palette.divider}`,
              '&:last-child': { borderBottom: 'none' },
            })}
          >
            <Typography variant="body2">{k.bracket}</Typography>
            <Typography variant="body2">{k.point}</Typography>
            <Typography variant="body2">{k.letter}</Typography>
          </Box>
        ))}
      </Box>
      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        How to calculate grades
      </Typography>
      <Box component="ul" sx={{ pl: 3, m: 0 }}>
        {howToCalculate.map((t) => (
          <li key={t}>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
              {t}
            </Typography>
          </li>
        ))}
      </Box>
    </DialogContent>
    <DialogActions>
      <Button variant="contained" onClick={onClose}>
        Got it
      </Button>
    </DialogActions>
  </Dialog>
);

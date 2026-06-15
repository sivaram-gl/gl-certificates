import {
  Alert,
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

interface Props {
  open: boolean;
  onClose: () => void;
}

export const HelpDialog = ({ open, onClose }: Props) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      How to use Editable CSV
      <IconButton onClick={onClose} aria-label="Close" size="small">
        <CloseIcon />
      </IconButton>
    </DialogTitle>
    <DialogContent dividers>
      <Stack spacing={2}>
        <Alert severity="info">
          Editable CSV will <strong>only</strong> include students whose certificate and transcript
          are in an <strong>unpublished</strong> state.
        </Alert>
        <Alert severity="error">
          <strong>Do not</strong> make changes to the header row of the editable CSV.
        </Alert>
        <Typography variant="body2">
          <strong>Student Name &amp; SIS ID</strong> cannot be changed. To change a name, ask the
          student to update it in Olympus.
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          The following can be changed:
        </Typography>
        <Box component="ul" sx={{ pl: 3, m: 0 }}>
          <li>
            <Typography variant="body2">
              <strong>Program Name</strong> — e.g. PGPM-Ex has a specialization as part of the
              program which appears on the certificate, but the system only shows PGPM-Ex.
            </Typography>
          </li>
          <li>
            <Typography variant="body2">
              <strong>Program Code</strong>
            </Typography>
          </li>
          <li>
            <Typography variant="body2">
              <strong>Session and Publication dates</strong>
            </Typography>
          </li>
          <li>
            <Typography variant="body2">Add / edit / delete courses at student level</Typography>
          </li>
          <li>
            <Typography variant="body2">
              Order of courses — move courses up and down in the transcript
            </Typography>
          </li>
        </Box>
        <Box sx={(t) => ({ p: 2, bgcolor: t.palette.action.hover, borderRadius: 1 })}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            To update only a few students, upload data for <strong>only</strong> those students and
            remove the rest of the rows.
          </Typography>
        </Box>
      </Stack>
    </DialogContent>
    <DialogActions>
      <Button variant="contained" onClick={onClose}>
        Got it
      </Button>
    </DialogActions>
  </Dialog>
);

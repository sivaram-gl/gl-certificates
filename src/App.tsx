import { Box, Stack } from '@mui/material';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { SubTabs } from './components/SubTabs';
import { CertificatesPage } from './components/CertificatesPage';

export default function App() {
  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100%', overflow: 'hidden', bgcolor: 'background.paper' }}>
      <Sidebar />
      <Stack sx={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
        <TopBar />
        <SubTabs />
        <CertificatesPage />
      </Stack>
    </Box>
  );
}

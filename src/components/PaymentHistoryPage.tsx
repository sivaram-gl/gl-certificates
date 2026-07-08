import { useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Drawer,
  IconButton,
  InputBase,
  LinearProgress,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import UploadIcon from '@mui/icons-material/Upload';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import type { PaymentMode, PaymentTransaction } from '../types';
import { getLearnerBySisId, matchLearner, seedPayments } from '../data/payments';
import { getProgram } from '../data/programs';
import { LearnerAvatar } from './LearnerAvatar';
import { useThemeMode } from '../theme/ThemeContext';

const CURRENT_USER = 'Sivaram Ireddy';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

const MODE_LABEL: Record<PaymentMode, string> = {
  card: 'Card',
  bank_transfer: 'Bank Transfer',
  discount: 'Discount',
  cash: 'Cash',
};

const fmtMoney = (n: number, currency: PaymentTransaction['currency']) =>
  `${currency === 'INR' ? '₹' : '$'} ${n.toLocaleString('en-US')}`;

const fmtNow = () =>
  new Date().toLocaleString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

const fmtToday = () =>
  new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });

type SourceTab = 'all' | 'matched' | 'unmatched' | 'sales_ops' | 'deleted';

/* ----------------------------------------------------------------- */
/* Page                                                                */
/* ----------------------------------------------------------------- */

export const PaymentHistoryPage = () => {
  const [payments, setPayments] = useState<PaymentTransaction[]>(seedPayments);
  const [tab, setTab] = useState<SourceTab>('all');
  const [query, setQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [toast, setToast] = useState('');

  const counts = useMemo(
    () => ({
      all: payments.length,
      matched: payments.filter((p) => !p.deleted && p.learnerSisId).length,
      unmatched: payments.filter((p) => !p.deleted && !p.learnerSisId).length,
      sales_ops: payments.filter((p) => !p.deleted && p.source === 'sales_ops').length,
      deleted: payments.filter((p) => p.deleted).length,
    }),
    [payments],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return payments.filter((p) => {
      // "All" includes deleted rows inline; the other tabs exclude them.
      if (tab === 'deleted' && !p.deleted) return false;
      if (tab !== 'all' && tab !== 'deleted' && p.deleted) return false;
      if (tab === 'matched' && !p.learnerSisId) return false;
      if (tab === 'unmatched' && p.learnerSisId) return false;
      if (tab === 'sales_ops' && p.source !== 'sales_ops') return false;
      if (q) {
        const learner = p.learnerSisId ? getLearnerBySisId(p.learnerSisId) : undefined;
        const hay = [
          p.transactionId,
          learner?.name ?? '',
          learner?.sisId ?? '',
          p.matchKey ?? '',
          p.uploadedBy,
          p.fileName ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [payments, tab, query]);

  const openPayment = payments.find((p) => p.id === openId) ?? null;

  const handleUploaded = (rows: PaymentTransaction[], fileName: string) => {
    setPayments((prev) => [...rows, ...prev]);
    setTab('all');
    const matched = rows.filter((r) => r.learnerSisId).length;
    setToast(
      `${fileName} — ${rows.length} transaction${rows.length === 1 ? '' : 's'} uploaded (${matched} matched, ${rows.length - matched} unmatched)`,
    );
  };

  const columns = useMemo<GridColDef<PaymentTransaction>[]>(
    () => {
      const base: GridColDef<PaymentTransaction>[] = [
        { field: 'date', headerName: 'Date', width: 130 },
        {
          field: 'transactionId',
          headerName: 'Transaction ID',
          width: 190,
          renderCell: (params) => (
            <Typography
              component="span"
              title={params.row.transactionId}
              sx={{ fontFamily: MONO, fontSize: 12.5 }}
            >
              {params.row.transactionId.slice(0, 14)}…
            </Typography>
          ),
        },
        {
          field: 'learner',
          headerName: 'Learner',
          flex: 1,
          minWidth: 220,
          valueGetter: (_, row) =>
            row.learnerSisId ? getLearnerBySisId(row.learnerSisId)?.name ?? '' : '',
          renderCell: (params) => {
            const learner = params.row.learnerSisId
              ? getLearnerBySisId(params.row.learnerSisId)
              : undefined;
            if (!learner)
              return (
                <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                  —
                </Typography>
              );
            return (
              <Stack direction="row" alignItems="center" spacing={2} sx={{ minWidth: 0 }}>
                <LearnerAvatar name={learner.name} />
                <Typography variant="body2" sx={{ fontWeight: 500, color: 'primary.main' }} noWrap>
                  {learner.name}
                </Typography>
              </Stack>
            );
          },
        },
        {
          field: 'amount',
          headerName: 'Amount',
          width: 140,
          align: 'right',
          headerAlign: 'right',
          renderCell: (params) => (
            <Typography
              component="span"
              variant="body2"
              sx={{
                fontWeight: 600,
                textDecoration: params.row.deleted ? 'line-through' : 'none',
              }}
            >
              {fmtMoney(params.row.amount, params.row.currency)}
            </Typography>
          ),
        },
        {
          field: 'status',
          headerName: 'Status',
          width: 140,
          valueGetter: (_, row) => (row.deleted ? 'Deleted' : row.learnerSisId ? 'Matched' : 'Not Matched'),
          renderCell: (params) => <StatusChip payment={params.row} />,
        },
        {
          field: 'source',
          headerName: 'Source',
          width: 150,
          valueGetter: (_, row) => (row.source === 'csv_upload' ? 'CSV Upload' : 'Sales Ops'),
          renderCell: (params) => <SourceChip source={params.row.source} />,
        },
        {
          field: 'uploadedBy',
          headerName: 'Uploaded / Entered by',
          width: 230,
          renderCell: (params) => (
            <Stack spacing={0} sx={{ minWidth: 0 }}>
              <Typography variant="body2" noWrap>
                {params.row.uploadedBy}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
                {params.row.uploadedAt}
              </Typography>
            </Stack>
          ),
        },
      ];

      /* When viewing the Deleted tab, append Deleted-by and Deleted-at columns. */
      if (tab === 'deleted') {
        base.push(
          {
            field: 'deletedBy',
            headerName: 'Deleted by',
            width: 160,
            valueGetter: (_, row) => row.deleted?.by ?? '',
            renderCell: (params) => (
              <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 500 }} noWrap>
                {params.row.deleted?.by ?? '—'}
              </Typography>
            ),
          },
          {
            field: 'deletedAt',
            headerName: 'Deleted at',
            width: 200,
            valueGetter: (_, row) => row.deleted?.at ?? '',
            renderCell: (params) => (
              <Typography variant="caption" sx={{ color: 'text.secondary' }} noWrap>
                {params.row.deleted?.at ?? '—'}
              </Typography>
            ),
          },
        );
      }

      return base;
    },
    [tab],
  );

  return (
    <Stack sx={{ flex: 1, minHeight: 0, overflow: 'hidden', bgcolor: 'background.default' }}>
      {/* Header row — title left, search + filters + upload right */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={3}
        sx={{ px: 4, pt: 4, pb: 3, flexShrink: 0 }}
      >
        <Stack spacing={0.25} sx={{ flexShrink: 0 }}>
          <Typography variant="h5">Payments</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 0 }}>
            Data last updated: {fmtNow()}
          </Typography>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Box
            sx={(t) => ({
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              border: `1px solid ${t.palette.action.disabled}`,
              borderRadius: 1,
              px: 2,
              height: 32,
              width: 240,
            })}
          >
            <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <InputBase
              placeholder="Search txn ID, learner, uploader…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ fontSize: 13, flex: 1 }}
            />
            {query && (
              <IconButton size="small" onClick={() => setQuery('')} aria-label="Clear search">
                <CloseIcon sx={{ fontSize: 14 }} />
              </IconButton>
            )}
          </Box>
          <Button variant="contained" startIcon={<UploadIcon />} onClick={() => setUploadOpen(true)}>
            Upload CSV
          </Button>
        </Stack>
      </Stack>

      {/* Table */}
      <Box
        sx={(t) => ({
          flex: 1,
          minHeight: 0,
          mx: 4,
          my: 3,
          border: `1px solid ${t.palette.divider}`,
          borderRadius: 1,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
        })}
      >
        {/* Toolbar — compact pill tabs + learner-match filter */}
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
          sx={(t) => ({
            px: 3,
            py: 2,
            borderBottom: `1px solid ${t.palette.divider}`,
            flexShrink: 0,
          })}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <TabPill label="All" count={counts.all} active={tab === 'all'} onClick={() => setTab('all')} />
            <TabPill
              label="Matched"
              count={counts.matched}
              active={tab === 'matched'}
              onClick={() => setTab('matched')}
            />
            <TabPill
              label="Not Matched"
              count={counts.unmatched}
              active={tab === 'unmatched'}
              onClick={() => setTab('unmatched')}
            />
            <TabPill
              label="Sales Ops"
              count={counts.sales_ops}
              active={tab === 'sales_ops'}
              onClick={() => setTab('sales_ops')}
            />
            <TabPill
              label="Deleted"
              count={counts.deleted}
              active={tab === 'deleted'}
              danger
              onClick={() => setTab('deleted')}
            />
          </Stack>
        </Stack>
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <DataGrid
            rows={visible}
            columns={columns}
            rowHeight={56}
            columnHeaderHeight={44}
            disableColumnMenu
            disableRowSelectionOnClick
            hideFooter
            onRowClick={(params) => setOpenId(String(params.id))}
            getRowClassName={(params) => (params.row.deleted ? 'row-deleted' : '')}
            localeText={{
              noRowsLabel:
                tab === 'deleted'
                  ? 'No deleted payments.'
                  : 'No transactions match the current filter.',
            }}
            sx={(t) => ({
              border: 'none',
              height: '100%',
              '--DataGrid-containerBackground':
                t.palette.mode === 'light' ? t.palette.action.hover : t.palette.background.default,
              '& .MuiDataGrid-columnHeaderTitle': {
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 0.4,
                textTransform: 'uppercase',
                color: 'text.secondary',
              },
              '& .MuiDataGrid-row': { cursor: 'pointer' },
              '& .MuiDataGrid-cell': { display: 'flex', alignItems: 'center' },
              '& .MuiDataGrid-cell--textRight': { justifyContent: 'flex-end' },
              '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': { outline: 'none' },
              '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within': {
                outline: 'none',
              },
              '& .row-deleted': { opacity: 0.6 },
            })}
          />
        </Box>
      </Box>

      {/* Transaction detail drawer */}
      <TransactionDrawer
        payment={openPayment}
        onClose={() => setOpenId(null)}
      />

      {/* Upload CSV drawer */}
      <UploadPaymentsDrawer
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={handleUploaded}
      />

      <Snackbar
        open={!!toast}
        autoHideDuration={4000}
        onClose={() => setToast('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ top: '100px !important', right: 24 }}
      >
        <Alert
          onClose={() => setToast('')}
          severity="success"
          variant="filled"
          sx={{ minWidth: 280, alignItems: 'center' }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </Stack>
  );
};

/* ----------------------------------------------------------------- */
/* Table pieces                                                        */
/* ----------------------------------------------------------------- */

/** Compact pill-style tab — the space-saving replacement for a full tab bar. */
const TabPill = ({
  label,
  count,
  active,
  danger,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  danger?: boolean;
  onClick: () => void;
}) => {
  const { tokens } = useThemeMode();
  const palette = danger ? tokens.error : tokens.primary;
  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={(t) => ({
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        height: 30,
        px: 3,
        borderRadius: '999px',
        cursor: 'pointer',
        font: 'inherit',
        fontSize: 13,
        fontWeight: active ? 600 : 400,
        border: `1px solid ${active ? 'transparent' : t.palette.divider}`,
        bgcolor: active
          ? danger
            ? tokens.error['shades-190-p']
            : tokens.primary['shades-select']
          : 'transparent',
        color: active
          ? danger
            ? tokens.error['shades-160-p']
            : 'primary.main'
          : 'text.secondary',
        '&:hover': active ? {} : { bgcolor: 'action.hover' },
      })}
    >
      {label}
      <Box
        component="span"
        sx={{
          fontSize: 11,
          fontWeight: 600,
          lineHeight: 1,
          px: '6px',
          py: '3px',
          borderRadius: '999px',
          bgcolor: active ? palette['shades-12-p'] : 'action.hover',
        }}
      >
        {count}
      </Box>
    </Box>
  );
};

const StatusChip = ({ payment: p }: { payment: PaymentTransaction }) => {
  const { tokens } = useThemeMode();
  const kind = p.deleted ? 'deleted' : p.learnerSisId ? 'matched' : 'unmatched';
  const palette =
    kind === 'matched' ? tokens.success : kind === 'unmatched' ? tokens.warning : tokens.error;
  const label = kind === 'matched' ? 'Matched' : kind === 'unmatched' ? 'Not Matched' : 'Deleted';
  const chip = (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 22,
        px: 2,
        borderRadius: 11,
        bgcolor: palette['shades-190-p'],
        color: palette['shades-160-p'],
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1,
      }}
    >
      {label}
    </Box>
  );
  if (kind === 'unmatched' && p.matchKey)
    return <Tooltip title={`No learner found for "${p.matchKey}"`}>{chip}</Tooltip>;
  if (kind === 'deleted' && p.deleted)
    return <Tooltip title={`Deleted by ${p.deleted.by} on ${p.deleted.at}`}>{chip}</Tooltip>;
  return chip;
};

/** Source identifier — distinct icon + tint per origin so rows scan at a glance. */
const SourceChip = ({ source }: { source: PaymentTransaction['source'] }) => {
  const { tokens } = useThemeMode();
  const csv = source === 'csv_upload';
  const Icon = csv ? UploadFileOutlinedIcon : PersonOutlineIcon;
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        height: 22,
        px: 2,
        borderRadius: 11,
        bgcolor: csv ? tokens.info['shades-190-p'] : tokens.secondary['shades-12-p'],
        color: csv ? tokens.info['shades-160-p'] : tokens.secondary.dark,
        fontSize: 11,
        fontWeight: 600,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      <Icon sx={{ fontSize: 13 }} />
      {csv ? 'CSV Upload' : 'Sales Ops'}
    </Box>
  );
};

const SummaryLine = ({ label, value, mono }: { label: string; value: string; mono?: boolean }) => (
  <Stack direction="row" justifyContent="space-between" spacing={3}>
    <Typography variant="body2" sx={{ color: 'text.secondary', flexShrink: 0 }}>
      {label}
    </Typography>
    <Typography
      variant="body2"
      sx={{ fontWeight: 500, fontFamily: mono ? MONO : undefined, fontSize: mono ? 12.5 : undefined }}
      noWrap
      title={value}
    >
      {value}
    </Typography>
  </Stack>
);

/* ----------------------------------------------------------------- */
/* Transaction detail drawer                                           */
/* ----------------------------------------------------------------- */

const TransactionDrawer = ({
  payment: p,
  onClose,
}: {
  payment: PaymentTransaction | null;
  onClose: () => void;
}) => {
  const learner = p?.learnerSisId ? getLearnerBySisId(p.learnerSisId) : undefined;

  return (
    <Drawer
      anchor="right"
      open={!!p}
      onClose={onClose}
      PaperProps={{ sx: { width: { xs: '96vw', md: 'min(560px, 96vw)' } } }}
    >
      {p && (
        <Stack sx={{ height: '100vh' }}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={(t) => ({
              flexShrink: 0,
              px: 4,
              py: 3,
              borderBottom: `1px solid ${t.palette.divider}`,
            })}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <ReceiptLongOutlinedIcon sx={{ color: 'primary.main' }} />
              <Stack spacing={0}>
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Transaction Details
                  </Typography>
                  <StatusChip payment={p} />
                </Stack>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {p.date} · {fmtMoney(p.amount, p.currency)}
                </Typography>
              </Stack>
            </Stack>
            <IconButton onClick={onClose} aria-label="Close">
              <CloseIcon />
            </IconButton>
          </Stack>

          <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 4 }}>
            <Stack spacing={4}>
              {p.deleted && (
                <Alert severity="error" icon={<DeleteOutlineIcon />}>
                  This payment was deleted by <strong>{p.deleted.by}</strong> on {p.deleted.at}. It
                  no longer appears on the learner's payment schedule.
                </Alert>
              )}

              {/* Learner match */}
              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                  Learner
                </Typography>
                {learner ? (
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={3}
                    sx={(t) => ({
                      p: 3,
                      border: `1px solid ${t.palette.divider}`,
                      borderRadius: 1,
                    })}
                  >
                    <LearnerAvatar name={learner.name} size={40} />
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        {learner.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        SIS ID: {learner.sisId} · {getProgram(learner.programId).short}
                      </Typography>
                    </Box>
                    <CheckCircleOutlineIcon sx={{ color: 'success.main', fontSize: 20 }} />
                  </Stack>
                ) : (
                  <Alert severity="warning" icon={<WarningAmberIcon />}>
                    No learner matched for this transaction.
                    {p.matchKey && (
                      <>
                        {' '}
                        Key from CSV:{' '}
                        <Box component="span" sx={{ fontFamily: MONO, fontSize: 12.5 }}>
                          {p.matchKey}
                        </Box>
                      </>
                    )}
                  </Alert>
                )}
              </Box>

              {/* Field / value table — mirrors the learner payments page */}
              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                  Transaction details
                </Typography>
                <Box
                  sx={(t) => ({
                    border: `1px solid ${t.palette.divider}`,
                    borderRadius: 1,
                    overflow: 'hidden',
                  })}
                >
                  <FieldRow field="Transaction ID" value={p.transactionId} mono head />
                  <FieldRow field="Amount" value={fmtMoney(p.amount, p.currency)} />
                  <FieldRow field="Total Amount" value={fmtMoney(p.totalAmount, p.currency)} />
                  <FieldRow field="Currency code" value={p.currency} />
                  <FieldRow field="Error Message" value={p.errorMessage} error={!!p.errorMessage} />
                  <FieldRow field="Installment Options" value={p.installmentOption} />
                  <FieldRow field="Mode" value={MODE_LABEL[p.mode]} />
                  <FieldRow field="Bank Reference Number" value={p.bankReferenceNumber} />
                </Box>
              </Box>

              {/* Provenance */}
              <Box>
                <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                  Record source
                </Typography>
                <Box
                  sx={(t) => ({
                    border: `1px solid ${t.palette.divider}`,
                    borderRadius: 1,
                    overflow: 'hidden',
                  })}
                >
                  <FieldRow
                    field="Source"
                    value={p.source === 'csv_upload' ? 'CSV Upload' : 'Sales Ops (manual entry)'}
                    head
                  />
                  <FieldRow
                    field={p.source === 'csv_upload' ? 'Uploaded by' : 'Entered by'}
                    value={p.uploadedBy}
                  />
                  <FieldRow
                    field={p.source === 'csv_upload' ? 'Uploaded at' : 'Entered at'}
                    value={p.uploadedAt}
                  />
                  {p.source === 'csv_upload' && <FieldRow field="File name" value={p.fileName} mono />}
                </Box>
              </Box>
            </Stack>
          </Box>

        </Stack>
      )}
    </Drawer>
  );
};

const FieldRow = ({
  field,
  value,
  mono,
  error,
  head,
}: {
  field: string;
  value?: string;
  mono?: boolean;
  error?: boolean;
  head?: boolean;
}) => (
  <Stack
    direction="row"
    sx={(t) => ({
      borderTop: head ? 'none' : `1px solid ${t.palette.divider}`,
    })}
  >
    <Box
      sx={(t) => ({
        width: 200,
        flexShrink: 0,
        px: 3,
        py: 2,
        bgcolor: 'action.hover',
        borderRight: `1px solid ${t.palette.divider}`,
      })}
    >
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {field}
      </Typography>
    </Box>
    <Box sx={{ px: 3, py: 2, minWidth: 0, flex: 1 }}>
      <Typography
        variant="body2"
        sx={{
          fontFamily: mono ? MONO : undefined,
          fontSize: mono ? 12.5 : undefined,
          color: error ? 'error.main' : value ? 'text.primary' : 'text.disabled',
          wordBreak: 'break-all',
        }}
      >
        {value || '—'}
      </Typography>
    </Box>
  </Stack>
);

/* ----------------------------------------------------------------- */
/* Upload payments CSV — file picker → staged loader → match summary   */
/* ----------------------------------------------------------------- */

type UploadPhase = 'pick' | 'processing' | 'summary';

const PROCESS_STEPS = [
  'Parsing file…',
  'Fetching transaction details…',
  'Matching learners…',
];

const findCol = (headers: string[], candidates: string[]) =>
  headers.findIndex((h) => candidates.includes(h));

const normMode = (raw: string): PaymentMode => {
  const v = raw.toLowerCase();
  if (v.includes('bank') || v.includes('transfer') || v.includes('neft')) return 'bank_transfer';
  if (v.includes('disc')) return 'discount';
  if (v.includes('cash')) return 'cash';
  return 'card';
};

const randHex = (len: number) => {
  let s = '';
  while (s.length < len) s += Math.random().toString(16).slice(2);
  return s.slice(0, len);
};

/** Parse an uploaded payments CSV into transactions, matching learners per row. */
const parsePaymentsCsv = (text: string, fileName: string): PaymentTransaction[] => {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const split = (line: string) =>
    line.split(',').map((c) => c.trim().replace(/^"(.*)"$/, '$1'));
  const headers = split(lines[0]).map((h) => h.toLowerCase().replace(/[\s-]+/g, '_'));

  const col = {
    txn: findCol(headers, ['transaction_id', 'txn_id', 'txn', 'transactionid']),
    amount: findCol(headers, ['amount', 'amount_paid', 'paid']),
    total: findCol(headers, ['total_amount', 'total']),
    currency: findCol(headers, ['currency', 'currency_code']),
    date: findCol(headers, ['date', 'payment_date', 'processed_on']),
    mode: findCol(headers, ['mode', 'payment_mode', 'method']),
    installment: findCol(headers, ['installment', 'installment_option', 'installment_options']),
    bankRef: findCol(headers, ['bank_reference_number', 'bank_ref', 'reference', 'bank_reference']),
    learner: findCol(headers, ['learner', 'sis_id', 'email', 'student', 'learner_key', 'name']),
    error: findCol(headers, ['error', 'error_message']),
  };
  if (col.amount === -1) return [];

  const now = fmtNow();
  return lines.slice(1).map((line, i) => {
    const cells = split(line);
    const at = (idx: number) => (idx >= 0 ? cells[idx] ?? '' : '');
    const key = at(col.learner);
    const learner = key ? matchLearner(key) : undefined;
    const amount = Number(at(col.amount).replace(/[^0-9.]/g, '')) || 0;
    const total = Number(at(col.total).replace(/[^0-9.]/g, '')) || amount;
    const currencyRaw = at(col.currency).toUpperCase();
    const error = at(col.error);
    return {
      id: `pay-up-${Date.now()}-${i}`,
      transactionId: at(col.txn) || randHex(24),
      date: at(col.date) || fmtToday(),
      amount,
      totalAmount: total,
      currency: currencyRaw === 'INR' ? 'INR' : 'USD',
      mode: normMode(at(col.mode)),
      installmentOption: at(col.installment) || undefined,
      bankReferenceNumber: at(col.bankRef) || undefined,
      errorMessage: error || undefined,
      status: error ? 'failed' : 'success',
      source: 'csv_upload',
      uploadedBy: CURRENT_USER,
      uploadedAt: now,
      fileName,
      learnerSisId: learner?.sisId,
      matchKey: learner ? undefined : key || undefined,
    } satisfies PaymentTransaction;
  });
};

/** Demo batch used when the picked file isn't a parseable payments CSV. */
const demoBatch = (fileName: string): PaymentTransaction[] => {
  const now = fmtNow();
  const today = fmtToday();
  const rows: Array<Partial<PaymentTransaction> & { key?: string }> = [
    { learnerSisId: 'A9HDZ82PGY', amount: 1450, installmentOption: '2nd Installment', mode: 'card' },
    { learnerSisId: 'S40UTXVG2P', amount: 1000, installmentOption: '1st Installment', mode: 'bank_transfer' },
    { learnerSisId: '7R6Q2ZJFLW', amount: 200, installmentOption: 'NA', mode: 'discount' },
    { learnerSisId: 'OHNQY9GKE6', amount: 3075, installmentOption: 'One Time Full Payment', mode: 'card' },
    { key: 'deepak.rao@gmail.com', amount: 1000, installmentOption: 'Admission Fee', mode: 'card' },
    { key: 'XW51QK9ANC', amount: 1450, installmentOption: '2nd Installment', mode: 'bank_transfer' },
  ];
  return rows.map((r, i) => ({
    id: `pay-up-${Date.now()}-${i}`,
    transactionId: randHex(24),
    date: today,
    amount: r.amount!,
    totalAmount: r.amount!,
    currency: 'USD',
    mode: r.mode as PaymentMode,
    installmentOption: r.installmentOption,
    bankReferenceNumber: r.mode === 'discount' ? undefined : `HDFC00${94500 + i}`,
    status: 'success',
    source: 'csv_upload',
    uploadedBy: CURRENT_USER,
    uploadedAt: now,
    fileName,
    learnerSisId: r.learnerSisId,
    matchKey: r.key,
  }));
};

const UploadPaymentsDrawer = ({
  open,
  onClose,
  onUploaded,
}: {
  open: boolean;
  onClose: () => void;
  onUploaded: (rows: PaymentTransaction[], fileName: string) => void;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [phase, setPhase] = useState<UploadPhase>('pick');
  const [step, setStep] = useState(0);
  const [rows, setRows] = useState<PaymentTransaction[]>([]);

  const busy = phase === 'processing';

  const reset = () => {
    setFile(null);
    setPhase('pick');
    setStep(0);
    setRows([]);
  };

  const handleClose = () => {
    if (busy) return;
    reset();
    onClose();
  };

  const handleUpload = async () => {
    if (!file) return;
    setPhase('processing');
    setStep(0);
    let parsed: PaymentTransaction[] = [];
    try {
      parsed = parsePaymentsCsv(await file.text(), file.name);
    } catch {
      parsed = [];
    }
    if (parsed.length === 0) parsed = demoBatch(file.name);
    // Staged loader — parse → fetch → match, ~700ms per step.
    setTimeout(() => setStep(1), 700);
    setTimeout(() => setStep(2), 1400);
    setTimeout(() => {
      setRows(parsed);
      setPhase('summary');
    }, 2100);
  };

  const handleConfirm = () => {
    onUploaded(rows, file?.name ?? 'payments.csv');
    reset();
    onClose();
  };

  const matched = rows.filter((r) => r.learnerSisId).length;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      PaperProps={{ sx: { width: { xs: '96vw', md: 'min(480px, 96vw)' } } }}
    >
      <Stack sx={{ height: '100vh' }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={(t) => ({
            flexShrink: 0,
            px: 4,
            py: 3,
            borderBottom: `1px solid ${t.palette.divider}`,
          })}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <UploadIcon sx={{ color: 'primary.main' }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Upload payments CSV
            </Typography>
          </Stack>
          <IconButton onClick={handleClose} disabled={busy} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </Stack>

        <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', p: 4 }}>
        {phase !== 'summary' && (
          <Stack spacing={3}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Upload the payments export CSV. Each transaction is matched to a learner by SIS ID,
              email, or name — rows that can't be matched are kept and flagged as unmatched.
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button variant="outlined" onClick={() => inputRef.current?.click()} disabled={busy}>
                Choose file
              </Button>
              <Typography
                variant="body2"
                sx={{ color: file ? 'text.primary' : 'text.secondary', flex: 1, minWidth: 0 }}
                noWrap
                title={file?.name}
              >
                {file?.name ?? 'No file chosen'}
              </Typography>
              <input
                ref={inputRef}
                type="file"
                accept=".csv,text/csv"
                hidden
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </Stack>
            {busy && (
              <Box>
                <LinearProgress sx={{ borderRadius: 1 }} />
                <Stack direction="row" alignItems="center" spacing={2} sx={{ mt: 2 }}>
                  <CircularProgress size={14} thickness={5} />
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {PROCESS_STEPS[step]}
                  </Typography>
                </Stack>
              </Box>
            )}
          </Stack>
        )}

        {phase === 'summary' && (
          <Stack spacing={3}>
            <Alert severity="success">
              <strong>{file?.name}</strong> processed — {rows.length} transaction
              {rows.length === 1 ? '' : 's'} found.
            </Alert>
            <Stack spacing={1} sx={{ p: 3, borderRadius: 1, bgcolor: 'action.hover' }}>
              <SummaryLine label="Total transactions" value={String(rows.length)} />
              <SummaryLine label="Matched to a learner" value={String(matched)} />
              <SummaryLine label="Unmatched" value={String(rows.length - matched)} />
              <SummaryLine label="Uploaded by" value={CURRENT_USER} />
            </Stack>
            {rows.length - matched > 0 && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Unmatched transactions are listed without a learner — open one to see the raw key
                from the CSV.
              </Typography>
            )}
          </Stack>
        )}
        </Box>

        <Stack
          direction="row"
          justifyContent="flex-end"
          spacing={2}
          sx={(t) => ({
            flexShrink: 0,
            px: 4,
            py: 3,
            borderTop: `1px solid ${t.palette.divider}`,
          })}
        >
          {phase !== 'summary' ? (
            <>
              <Button onClick={handleClose} disabled={busy}>
                Cancel
              </Button>
              <Button
                variant="contained"
                startIcon={<UploadIcon />}
                onClick={handleUpload}
                disabled={!file || busy}
              >
                {busy ? 'Processing…' : 'Upload'}
              </Button>
            </>
          ) : (
            <Button variant="contained" onClick={handleConfirm}>
              View transactions
            </Button>
          )}
        </Stack>
      </Stack>
    </Drawer>
  );
};

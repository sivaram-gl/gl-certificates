import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputBase,
  LinearProgress,
  Link,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Snackbar,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import IndeterminateCheckBoxIcon from '@mui/icons-material/IndeterminateCheckBox';
import PublishIcon from '@mui/icons-material/Publish';
import SyncIcon from '@mui/icons-material/Sync';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/DownloadOutlined';
import UploadIcon from '@mui/icons-material/UploadFileOutlined';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CalculateIcon from '@mui/icons-material/CalculateOutlined';
import KeyboardArrowLeftIcon from '@mui/icons-material/ChevronLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/ChevronRight';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined';
import AutoModeOutlinedIcon from '@mui/icons-material/AutoModeOutlined';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { allCourses, categories } from '../data/categories';
import { programs, getProgram, programCategories } from '../data/programs';
import { learners } from '../data/learners';
import { downloadEditableCsv, downloadTranscriptCsv } from '../data/csv';
import { computeGpa, omittedCourseIds } from '../data/omission';
import { useThemeMode } from '../theme/ThemeContext';
import type { Learner, LetterGrade, ProgramStage, ProgramState } from '../types';
import { CategoryHeader } from './CategoryHeader';
import { CourseColHeader } from './CourseColHeader';
import { GradeCell } from './GradeCell';
import { GradebookDrawer } from './GradebookDrawer';
import { CriteriaDrawer } from './CriteriaDrawer';
import { HelpDialog } from './HelpDialog';
import { GradingDialog } from './GradingDialog';
import { StageFab } from './StageFab';
import { LearnerAvatar } from './LearnerAvatar';

/** Per-learner per-category, per-course id, omit pin override. */
type PinMap = Record<string /* sisId */, Record<string /* catKey */, Record<string /* courseId */, boolean>>>;

const fmtTs = (d: Date) => {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${months[d.getMonth()]}, ${h}:${m}`;
};

const todayIso = () => new Date().toISOString().split('T')[0];

const fmtDateLabel = (iso: string) => {
  const [y, m, d] = iso.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${parseInt(d)} ${months[parseInt(m) - 1]} ${y}`;
};

/**
 * Eligibility for a certificate.
 * A learner is ineligible when their cohort badge is Dropped or Deferred,
 * when they were flagged as failing the program completion criterion,
 * or when every course result is Incomplete.
 */
const ineligibilityReason = (l: Learner): string | null => {
  if (l.badge === 'Dropped') return 'Learner dropped from the program — not eligible for certification.';
  if (l.badge === 'Deferred') return 'Learner deferred to a later batch — will be certified with that cohort.';
  if (l.criterionFailure)
    return 'Did not meet the program completion criterion — minimum required passes not achieved.';
  if (l.results.length > 0 && l.results.every((r) => r.letter === 'I'))
    return 'All courses are Incomplete — minimum grading threshold not met.';
  return null;
};
const isEligible = (l: Learner) => ineligibilityReason(l) === null;

/**
 * Whether the current user may publish a certificate while the program fee is
 * still pending. In production this is derived from the signed-in user's roles
 * (a small set of internal/ops roles); mocked here for the prototype.
 *
 * Note: payment is NOT yet part of {@link ineligibilityReason} — it only gates
 * the publish action, and only for fee-pending learners.
 */
const CAN_BYPASS_PAYMENT = true;

export const CertificatesPage = () => {
  const { tokens } = useThemeMode();
  const [stage, setStage] = useState<ProgramStage>('ongoing-ready');
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [openLearnerIdx, setOpenLearnerIdx] = useState<number | null>(null);
  const [criteriaOpen, setCriteriaOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [gradingOpen, setGradingOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [confirmReleaseOpen, setConfirmReleaseOpen] = useState(false);
  const [publishInfoOpen, setPublishInfoOpen] = useState(false);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [preview, setPreview] = useState<{
    kind: 'transcript' | 'certificate';
    learnerName: string;
    publishedOn: string;
    /** 'preview' = draft, not yet published; 'published' = live artifact. */
    mode: 'preview' | 'published';
  } | null>(null);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [toast, setToast] = useState('');
  const [busyToast, setBusyToast] = useState<string | null>(null);
  const [pins, setPins] = useState<PinMap>({});
  const [recomputingCourseIds, setRecomputingCourseIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [republishingRowId, setRepublishingRowId] = useState<string | null>(null);
  const [learnerLastUpdated, setLearnerLastUpdated] = useState<Record<string, Date>>(
    () => {
      const base = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
      const seed: Record<string, Date> = {};
      learners.forEach((l) => { seed[l.sisId] = base; });
      return seed;
    },
  );
  const [gradebookLastUpdated, setGradebookLastUpdated] = useState<Date>(
    () => new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // mock: last updated 2 days ago
  );
  const [issueDateOpen, setIssueDateOpen] = useState(false);
  const [pendingPublish, setPendingPublish] = useState<{ learner: Learner; isRepublish: boolean; bypassPayment: boolean } | null>(null);
  /** Combined-program scenario toggle (driven from the stage FAB). */
  const [combined, setCombined] = useState(true);
  /** 'all' = combined view (every program); otherwise a single program id. */
  const [programFilter, setProgramFilter] = useState<string>('all');

  const showCerts = stage === 'released' || stage === 'completed';
  const showBulkActions = showCerts;

  const stageToCertState = (l: Learner): ProgramState => {
    if (stage === 'completed') return isEligible(l) ? 'completed' : 'ready';
    if (stage === 'released') return 'ready';
    return 'ongoing';
  };

  // Columns shown in the table. Combined view shows the union (the shared
  // catalog); a single-program view shows only that program's courses + rules.
  // When the combined scenario is off, it's a single normal program (full catalog).
  const displayCategories = useMemo(
    () =>
      !combined || programFilter === 'all'
        ? categories
        : programCategories(getProgram(programFilter)),
    [combined, programFilter],
  );

  const visibleLearners: Learner[] = useMemo(
    () =>
      learners
        .filter((l) => !combined || programFilter === 'all' || l.programId === programFilter)
        .map((l) => ({ ...l, certState: stageToCertState(l) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stage, combined, programFilter],
  );

  const inProgressCourseCount = useMemo(
    () => allCourses.filter((c) => c.state === 'in_progress').length,
    [],
  );
  const eligibleCount = useMemo(
    () => learners.filter((l) => isEligible(l)).length,
    [],
  );
  const ineligibleCount = learners.length - eligibleCount;

  const handleSwapOmit = useCallback(
    (learner: Learner, catKey: string, newOmitId: string, currentOmitId: string) => {
      setPins((prev) => {
        const learnerPins = { ...(prev[learner.sisId] ?? {}) };
        const catPins = { ...(learnerPins[catKey] ?? {}) };
        delete catPins[currentOmitId];
        catPins[newOmitId] = true;
        learnerPins[catKey] = catPins;
        return { ...prev, [learner.sisId]: learnerPins };
      });
      setToast(`Updated omitted course for ${learner.name}`);
    },
    [],
  );

  const handleRecomputeCourse = useCallback(
    (courseId: string, courseLabel: string, learnerCount: number) => {
      setRecomputingCourseIds((prev) => {
        if (prev.has(courseId)) return prev;
        const next = new Set(prev);
        next.add(courseId);
        return next;
      });
      const delay = 2500 + Math.random() * 1000;
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setRecomputingCourseIds((prev) => {
            if (!prev.has(courseId)) return prev;
            const next = new Set(prev);
            next.delete(courseId);
            return next;
          });
          setToast(
            `Recomputed marks for ${courseLabel} across ${learnerCount} learner${learnerCount === 1 ? '' : 's'}`,
          );
          resolve();
        }, delay);
      });
    },
    [],
  );

  const handleRecomputeAll = useCallback(() => {
    const allIds = categories.flatMap((c) => c.courses.map((co) => co.id));
    setRecomputingCourseIds(new Set(allIds));
    setBusyToast(`Recomputing entire gradebook — ${allIds.length} courses…`);
    setTimeout(() => {
      setRecomputingCourseIds(new Set());
      setBusyToast(null);
      setGradebookLastUpdated(new Date());
      setToast(
        `Recomputed marks for all ${allIds.length} courses across ${visibleLearners.length} learners`,
      );
    }, 3200);
  }, [visibleLearners.length]);

  const handleRegenerateGrades = useCallback(
    async (sisId: string, name: string): Promise<{ changed: boolean }> => {
      await new Promise<void>((r) => setTimeout(r, 2200));
      const changed = Math.random() > 0.45;
      const now = new Date();
      setLearnerLastUpdated((prev) => ({ ...prev, [sisId]: now }));
      if (changed) setToast(`Grades refreshed for ${name}`);
      return { changed };
    },
    [],
  );

  const handleOpenPublishDialog = useCallback(
    (learner: Learner, isRepublish: boolean, bypassPayment = false) => {
      setPendingPublish({ learner, isRepublish, bypassPayment });
      setIssueDateOpen(true);
    },
    [],
  );

  const handleConfirmPublish = useCallback(
    (issueDate: string, yearOfPassing: string, bypassReason: string | null) => {
      if (!pendingPublish) return;
      const { learner, isRepublish } = pendingPublish;
      setIssueDateOpen(false);
      setPendingPublish(null);
      const bypassNote = bypassReason ? ' · fee-pending override' : '';
      if (isRepublish) {
        if (republishingRowId) return;
        setRepublishingRowId(learner.sisId);
        setBusyToast(`Republishing certificate & transcript for ${learner.name}…`);
        setTimeout(() => {
          setRepublishingRowId(null);
          setBusyToast(null);
          setToast(`Republished for ${learner.name} · ${yearOfPassing} · ${issueDate}${bypassNote}`);
        }, 1800);
      } else {
        setBusyToast(`Publishing certificate & transcript for ${learner.name}…`);
        setTimeout(() => {
          setBusyToast(null);
          setToast(`Published for ${learner.name} · ${yearOfPassing} · ${issueDate}${bypassNote}`);
        }, 1800);
      }
    },
    [pendingPublish, republishingRowId],
  );

  // Selection summary
  const selSt = visibleLearners.filter((l) => selected[l.sisId]);
  const selectedCount = selSt.length;
  const pubElig = selSt.filter((l) => l.certState === 'ready').length;
  const repElig = selSt.filter((l) => l.certState === 'completed' && l.changed).length;
  const alreadyPub = selSt.filter((l) => l.certState === 'completed' && !l.changed).length;
  const notReady = selSt.filter((l) => l.certState === 'ongoing').length;

  const allSel = visibleLearners.length > 0 && visibleLearners.every((l) => selected[l.sisId]);
  const someSel = visibleLearners.some((l) => selected[l.sisId]);

  const toggleSel = (id: string) => setSelected((s) => ({ ...s, [id]: !s[id] }));
  const toggleAll = () => {
    const all = visibleLearners.every((l) => selected[l.sisId]);
    const next: Record<string, boolean> = {};
    if (!all) visibleLearners.forEach((l) => (next[l.sisId] = true));
    setSelected(next);
  };
  const clearSel = () => setSelected({});

  return (
    <Box sx={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Program tabs — page-level nav at the very top (combined scenario). */}
      {combined && (
        <Box sx={(t) => ({ px: 4, pt: 1, borderBottom: `1px solid ${t.palette.divider}`, flexShrink: 0 })}>
          <ProgramTabs
            value={programFilter}
            onChange={(v) => {
              setProgramFilter(v);
              setSelected({});
              setOpenLearnerIdx(null);
            }}
          />
        </Box>
      )}

      {/* Header row — title left, search + more right */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        spacing={3}
        sx={{ px: 4, pt: 4, pb: 3, flexShrink: 0 }}
      >
        <Stack direction="row" alignItems="center" spacing={3} sx={{ flex: 1, minWidth: 0 }}>
          <Stack spacing={0.25} sx={{ flexShrink: 0 }}>
            <Typography variant="h5">Gradebook</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: 0 }}>
              Data last updated: {fmtTs(gradebookLastUpdated)}
            </Typography>
          </Stack>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <ReleaseGate
              stage={stage}
              eligibleCount={eligibleCount}
              ineligibleCount={ineligibleCount}
              inProgressCourseCount={inProgressCourseCount}
              onStartRelease={() => setConfirmReleaseOpen(true)}
              onLearnMore={() => setPublishInfoOpen(true)}
            />
          </Box>
        </Stack>
        <Stack direction="row" alignItems="center" spacing={2}>
          {showBulkActions && (
            <BulkActionsButton
              selectedCount={selectedCount}
              pubElig={pubElig}
              repElig={repElig}
              alreadyPub={alreadyPub}
              onOpen={() => setBulkOpen(true)}
              onClear={clearSel}
            />
          )}
          <Box
            sx={(t) => ({
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              border: `1px solid ${t.palette.action.disabled}`,
              borderRadius: 1,
              px: 2,
              height: 32,
              width: 200,
            })}
          >
            <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
            <InputBase placeholder="Search learners…" sx={{ fontSize: 13, flex: 1 }} />
          </Box>
          <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)} aria-label="More actions">
            <MoreVertIcon />
          </IconButton>
          <Menu anchorEl={menuAnchor} open={!!menuAnchor} onClose={() => setMenuAnchor(null)}>
            <MenuItem
              onClick={() => {
                downloadTranscriptCsv();
                setMenuAnchor(null);
                setToast('Transcript CSV downloaded');
              }}
            >
              <DownloadIcon sx={{ fontSize: 20, mr: 3, color: 'action.active' }} />
              Transcript CSV
            </MenuItem>
            <MenuItem
              onClick={() => {
                downloadEditableCsv();
                setMenuAnchor(null);
                setToast('Editable CSV downloaded');
              }}
            >
              <DownloadIcon sx={{ fontSize: 20, mr: 3, color: 'action.active' }} />
              Editable CSV
            </MenuItem>
            <MenuItem
              onClick={() => {
                setUploadOpen(true);
                setMenuAnchor(null);
              }}
            >
              <UploadIcon sx={{ fontSize: 20, mr: 3, color: 'action.active' }} />
              Upload Edited CSV
            </MenuItem>
            <Divider sx={{ my: 1 }} />
            <MenuItem
              disabled={recomputingCourseIds.size > 0}
              onClick={() => {
                setMenuAnchor(null);
                handleRecomputeAll();
              }}
            >
              <RestartAltOutlinedIcon sx={{ fontSize: 20, mr: 3, color: 'action.active' }} />
              Recompute entire gradebook
            </MenuItem>
            <Divider sx={{ my: 1 }} />
            <MenuItem onClick={() => { setHelpOpen(true); setMenuAnchor(null); }}>
              <HelpOutlineIcon sx={{ fontSize: 20, mr: 3, color: 'primary.main' }} />
              <Typography sx={{ color: 'primary.main' }}>How to use Editable CSV</Typography>
            </MenuItem>
            <MenuItem onClick={() => { setGradingOpen(true); setMenuAnchor(null); }}>
              <CalculateIcon sx={{ fontSize: 20, mr: 3, color: 'primary.main' }} />
              <Typography sx={{ color: 'primary.main' }}>Grading key &amp; logic</Typography>
            </MenuItem>
          </Menu>
        </Stack>
      </Stack>

      {/* Table */}
      <Box
        sx={(t) => ({
          flex: 1,
          minHeight: 0,
          mx: 4,
          mt: 3,
          border: `1px solid ${t.palette.divider}`,
          borderRadius: 1,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
        })}
      >
        <Box sx={{ flex: 1, minHeight: 0, overflow: 'auto' }}>
          <Box
            component="table"
            sx={(t) => ({
              borderCollapse: 'separate',
              borderSpacing: 0,
              width: 'max-content',
              minWidth: '100%',
              fontSize: 14,
              whiteSpace: 'nowrap',
              color: t.palette.text.primary,
            })}
          >
            <thead>
              <tr>
                <Box
                  component="th"
                  rowSpan={2}
                  sx={(t) => ({
                    position: 'sticky',
                    top: 0,
                    left: 0,
                    zIndex: 8,
                    bgcolor: t.palette.mode === 'light' ? '#ECECEC' : '#1E1E1E',
                    borderRight: `1px solid ${t.palette.divider}`,
                    borderBottom: `1px solid ${t.palette.divider}`,
                    width: 52,
                    textAlign: 'center',
                    verticalAlign: 'middle',
                  })}
                >
                  <IconButton size="small" onClick={toggleAll}>
                    {allSel ? (
                      <CheckBoxIcon sx={{ color: 'primary.main' }} />
                    ) : someSel ? (
                      <IndeterminateCheckBoxIcon sx={{ color: 'primary.main' }} />
                    ) : (
                      <CheckBoxOutlineBlankIcon />
                    )}
                  </IconButton>
                </Box>
                <Box
                  component="th"
                  rowSpan={2}
                  sx={(t) => ({
                    position: 'sticky',
                    top: 0,
                    left: 52,
                    zIndex: 8,
                    bgcolor: t.palette.mode === 'light' ? '#ECECEC' : '#1E1E1E',
                    borderRight: `1px solid ${t.palette.divider}`,
                    borderBottom: `1px solid ${t.palette.divider}`,
                    px: 3,
                    textAlign: 'left',
                    fontWeight: 600,
                    minWidth: 240,
                    height: 100,
                    verticalAlign: 'middle',
                  })}
                >
                  Student Name
                </Box>
                {showCerts && (
                  <Box
                    component="th"
                    colSpan={4}
                    sx={(t) => ({
                      position: 'sticky',
                      top: 0,
                      zIndex: 6,
                      bgcolor: t.palette.mode === 'light' ? '#ECECEC' : '#1E1E1E',
                      borderRight: `1px solid ${t.palette.divider}`,
                      borderBottom: `1px solid ${t.palette.divider}`,
                      height: 44,
                      px: 3,
                      textAlign: 'center',
                      fontWeight: 600,
                      verticalAlign: 'middle',
                    })}
                  >
                    Certificates &amp; Transcripts
                  </Box>
                )}
                {displayCategories.map((cat) => (
                  <CategoryHeader key={cat.key} category={cat} />
                ))}
              </tr>
              <tr>
                {showCerts && (
                  <>
                    <SubHead>Year of Passing</SubHead>
                    <SubHead>Date of Publication</SubHead>
                    <SubHead>Transcript</SubHead>
                    <SubHead last>Certificate</SubHead>
                  </>
                )}
                {displayCategories.map((cat) =>
                  cat.courses.map((co) => (
                    <CourseColHeader
                      key={co.id}
                      course={co}
                      busy={recomputingCourseIds.has(co.id)}
                      onRecompute={() =>
                        handleRecomputeCourse(co.id, co.label, visibleLearners.length)
                      }
                    />
                  )),
                )}
              </tr>
            </thead>
            <tbody>
              {visibleLearners.map((learner, i) => (
                <LearnerRow
                  key={learner.sisId}
                  learner={learner}
                  index={i}
                  selected={!!selected[learner.sisId]}
                  showCerts={showCerts}
                  columns={displayCategories}
                  combined={combined}
                  showProgram={combined && programFilter === 'all'}
                  pinsForLearner={pins[learner.sisId] ?? {}}
                  onToggleSel={() => toggleSel(learner.sisId)}
                  onOpen={() => setOpenLearnerIdx(i)}
                  onSwapOmit={(catKey, newId, curId) => handleSwapOmit(learner, catKey, newId, curId)}
                  recomputingCourseIds={recomputingCourseIds}
                  republishing={republishingRowId === learner.sisId}
                  onPublishRow={() => handleOpenPublishDialog(learner, false)}
                  onBypassPublishRow={() => handleOpenPublishDialog(learner, false, true)}
                  canBypassPayment={CAN_BYPASS_PAYMENT}
                  onRepublishRow={() => {
                    if (republishingRowId) return;
                    handleOpenPublishDialog(learner, true);
                  }}
                  onViewArtifact={(kind, mode) =>
                    setPreview({
                      kind,
                      learnerName: learner.name,
                      publishedOn: '2nd September 2025',
                      mode,
                    })
                  }
                />
              ))}
            </tbody>
          </Box>
        </Box>
      </Box>

      {/* Footer */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        spacing={4}
        sx={(t) => ({ flexShrink: 0, p: 3, borderTop: `1px solid ${t.palette.divider}`, fontSize: 13, color: 'text.secondary' })}
      >
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="caption" sx={{ letterSpacing: 0 }}>Rows per page:</Typography>
          <Typography variant="body2">100</Typography>
        </Stack>
        <Typography variant="caption" sx={{ letterSpacing: 0 }}>1–{visibleLearners.length} of {visibleLearners.length}</Typography>
        <Stack direction="row" alignItems="center">
          <IconButton size="small" disabled><KeyboardArrowLeftIcon /></IconButton>
          <IconButton size="small"><KeyboardArrowRightIcon /></IconButton>
        </Stack>
      </Stack>

      {/* Drawers + dialogs + fab */}
      <GradebookDrawer
        learner={openLearnerIdx != null ? visibleLearners[openLearnerIdx] : null}
        combined={combined}
        pins={openLearnerIdx != null ? pins[visibleLearners[openLearnerIdx].sisId] ?? {} : {}}
        lastUpdated={
          openLearnerIdx != null
            ? learnerLastUpdated[visibleLearners[openLearnerIdx].sisId] ?? gradebookLastUpdated
            : gradebookLastUpdated
        }
        onClose={() => setOpenLearnerIdx(null)}
        onViewArtifact={(kind, learnerName, mode) =>
          setPreview({ kind, learnerName, publishedOn: '2nd September 2025', mode })
        }
        onRegenerateGrades={async () => {
          if (openLearnerIdx == null) return { changed: false };
          const l = visibleLearners[openLearnerIdx];
          return handleRegenerateGrades(l.sisId, l.name);
        }}
      />
      <CriteriaDrawer open={criteriaOpen} onClose={() => setCriteriaOpen(false)} />
      <HelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
      <GradingDialog open={gradingOpen} onClose={() => setGradingOpen(false)} />
      <UploadEditableCsvDialog
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onDownload={() => {
          downloadEditableCsv();
          setToast('Editable CSV downloaded');
        }}
        onHelp={() => {
          setUploadOpen(false);
          setHelpOpen(true);
        }}
        onUploaded={(filename, rowCount) => {
          setUploadOpen(false);
          setToast(`Imported ${rowCount} learner${rowCount === 1 ? '' : 's'} from ${filename}`);
        }}
      />
      <ArtifactPreviewDialog
        preview={preview}
        onClose={() => setPreview(null)}
      />
      <ConfirmReleaseDialog
        open={confirmReleaseOpen}
        onClose={() => setConfirmReleaseOpen(false)}
        eligibleCount={eligibleCount}
        ineligibleCount={ineligibleCount}
        onConfirm={() => {
          setConfirmReleaseOpen(false);
          setStage('released');
          setToast('Start Publishing confirmed — Certificate & Transcript section is now open');
        }}
      />
      <PublishingInfoDialog
        open={publishInfoOpen}
        inProgressCourseCount={inProgressCourseCount}
        onClose={() => setPublishInfoOpen(false)}
        onStartRelease={() => setConfirmReleaseOpen(true)}
      />
      <BulkActionsDialog
        open={bulkOpen}
        selectedCount={selectedCount}
        pubElig={pubElig}
        repElig={repElig}
        alreadyPub={alreadyPub}
        onClose={() => setBulkOpen(false)}
        onRun={(opts) => {
          const willPublish = opts.publish ? pubElig : 0;
          const willRepublish =
            (opts.republish ? repElig : 0) + (opts.forceRepublish ? alreadyPub : 0);
          const parts: string[] = [];
          if (willPublish) parts.push(`Published ${willPublish}`);
          if (willRepublish) parts.push(`Republished ${willRepublish}`);
          if (parts.length > 0) {
            setToast(`${parts.join(' · ')} · ${opts.yearOfPassing} · ${opts.issueDate}`);
            clearSel();
          }
        }}
      />
      <ConfirmIssueDateDialog
        open={issueDateOpen}
        learner={pendingPublish?.learner ?? null}
        isRepublish={pendingPublish?.isRepublish ?? false}
        bypassPayment={pendingPublish?.bypassPayment ?? false}
        onClose={() => { setIssueDateOpen(false); setPendingPublish(null); }}
        onConfirm={handleConfirmPublish}
      />

      <StageFab
        stage={stage}
        onChangeStage={(s: ProgramStage) => {
          setStage(s);
          setSelected({});
          setOpenLearnerIdx(null);
        }}
        combined={combined}
        onToggleCombined={(v) => {
          setCombined(v);
          setProgramFilter('all');
          setSelected({});
          setOpenLearnerIdx(null);
        }}
      />

      <Snackbar
        open={!!toast}
        autoHideDuration={3200}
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

      <Snackbar
        open={!!busyToast}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ top: '100px !important', right: 24 }}
      >
        <Alert
          severity="info"
          variant="filled"
          icon={false}
          sx={{ minWidth: 280, alignItems: 'center' }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <CircularProgress size={16} thickness={5} sx={{ color: 'inherit' }} />
            <Typography variant="body2">{busyToast}</Typography>
          </Stack>
        </Alert>
      </Snackbar>
    </Box>
  );
};

const SubHead = ({ children, last }: { children: React.ReactNode; last?: boolean }) => (
  <Box
    component="th"
    sx={(t) => ({
      position: 'sticky',
      top: 44,
      zIndex: 5,
      bgcolor: t.palette.mode === 'light' ? '#F5F5F5' : '#262626',
      height: 44,
      verticalAlign: 'middle',
      borderRight: `1px solid ${t.palette.divider}`,
      borderBottom: `1px solid ${t.palette.divider}`,
      px: 3,
      fontWeight: 600,
      color: 'text.secondary',
      minWidth: 130,
      textAlign: 'left',
      fontSize: 11,
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      ...(last && { borderRight: `1px solid ${t.palette.divider}` }),
    })}
  >
    {children}
  </Box>
);

/* ----------------------------------------------------------------- */
/* Program tabs — switch between the combined view and a single        */
/* constituent program.                                                */
/* ----------------------------------------------------------------- */

const ProgramTabs = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) => {
  const countFor = (id: string) => learners.filter((l) => l.programId === id).length;
  return (
    <Tabs
      value={value}
      onChange={(_, v) => onChange(v)}
      variant="scrollable"
      scrollButtons="auto"
      sx={{
        minHeight: 36,
        flexShrink: 0,
        '& .MuiTab-root': {
          minHeight: 36,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: 13,
          py: 0,
        },
      }}
    >
      <Tab value="all" label={`All (${learners.length})`} />
      {programs.map((p) => (
        <Tab key={p.id} value={p.id} label={`${p.short} (${countFor(p.id)})`} />
      ))}
    </Tabs>
  );
};

interface RowProps {
  learner: Learner;
  index: number;
  selected: boolean;
  showCerts: boolean;
  /** Column layout (union in combined view, program subset otherwise). */
  columns: typeof categories;
  /** Combined-program scenario active. When off, behaves as one normal program. */
  combined: boolean;
  /** Whether to show the program chip on the name cell (combined view). */
  showProgram: boolean;
  pinsForLearner: Record<string, Record<string, boolean>>;
  onToggleSel: () => void;
  onOpen: () => void;
  onSwapOmit: (catKey: string, newOmitId: string, currentOmitId: string) => void;
  recomputingCourseIds: Set<string>;
  republishing: boolean;
  onPublishRow: () => void;
  onBypassPublishRow: () => void;
  canBypassPayment: boolean;
  onRepublishRow: () => void;
  onViewArtifact: (kind: 'transcript' | 'certificate', mode: 'preview' | 'published') => void;
}

const LearnerRow = ({
  learner,
  selected,
  showCerts,
  columns,
  combined,
  showProgram,
  pinsForLearner,
  onToggleSel,
  onOpen,
  onSwapOmit,
  recomputingCourseIds,
  republishing,
  onPublishRow,
  onBypassPublishRow,
  canBypassPayment,
  onRepublishRow,
  onViewArtifact,
}: RowProps) => {
  const { tokens } = useThemeMode();
  const isOngoing = learner.certState === 'ongoing';
  const isReady = learner.certState === 'ready';
  const isCompleted = learner.certState === 'completed';
  const isInactive = !!learner.badge && learner.badge !== 'Transferred';

  // This learner's own program defines which courses apply and which rules
  // govern omission — even when the table shows the union of all programs.
  // When the combined scenario is off, it's one normal program (full catalog).
  const learnerProgram = getProgram(learner.programId);
  const learnerCats = combined ? programCategories(learnerProgram) : categories;
  const catByKey = new Map(learnerCats.map((c) => [c.key, c]));

  // Sticky cells need a fully opaque background so horizontally-scrolled
  // content does not bleed through.
  const stickyBg = selected ? tokens.primary['shades-select'] : '#FFFFFF';
  const stickyHoverBg = selected ? tokens.primary['shades-select'] : '#F5F5F5';

  return (
    <Box
      component="tr"
      onClick={onOpen}
      sx={{
        cursor: 'pointer',
        '&:hover td': { bgcolor: 'action.hover' },
        '&:hover td.sticky-cell': { bgcolor: stickyHoverBg },
      }}
    >
      <Box
        component="td"
        className="sticky-cell"
        onClick={(e) => {
          e.stopPropagation();
          onToggleSel();
        }}
        sx={(t) => ({
          position: 'sticky',
          left: 0,
          zIndex: 3,
          bgcolor: stickyBg,
          borderRight: `1px solid ${t.palette.divider}`,
          borderBottom: `1px solid ${t.palette.divider}`,
          textAlign: 'center',
          verticalAlign: 'middle',
        })}
      >
        <IconButton size="small">
          {selected ? (
            <CheckBoxIcon sx={{ color: 'primary.main' }} />
          ) : (
            <CheckBoxOutlineBlankIcon sx={{ color: 'action.active' }} />
          )}
        </IconButton>
      </Box>
      <Box
        component="td"
        className="sticky-cell"
        sx={(t) => ({
          position: 'sticky',
          left: 52,
          zIndex: 3,
          bgcolor: stickyBg,
          borderRight: `1px solid ${t.palette.divider}`,
          borderBottom: `1px solid ${t.palette.divider}`,
          p: 3,
          verticalAlign: 'middle',
        })}
      >
        <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
          <LearnerAvatar name={learner.name} size={28} />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 500,
              color: 'primary.main',
              cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            {learner.name}
          </Typography>
          {learner.badge && <BadgeChip kind={learner.badge} />}
          {showProgram && (
            <Tooltip title={learnerProgram.name}>
              <Chip
                size="small"
                label={learnerProgram.short}
                sx={(t) => ({
                  height: 20,
                  fontSize: 10,
                  fontWeight: 600,
                  bgcolor: t.palette.action.hover,
                  color: 'text.secondary',
                })}
              />
            </Tooltip>
          )}
        </Stack>
      </Box>

      {showCerts && (
        <>
          <Cell mute>{isOngoing ? '—' : 'August, 2025'}</Cell>
          <Cell mute>{isCompleted ? '1 Sep 2025' : '—'}</Cell>
          <Cell>
            <CertActionLink
              kind="transcript"
              state={learner.certState}
              changed={!!learner.changed}
              eligibilityReason={ineligibilityReason(learner)}
              paymentPending={!!learner.paymentPending}
              canBypassPayment={canBypassPayment}
              publishedOn={isCompleted ? '2 Sep 2025' : null}
              republishing={republishing}
              onPublish={() => onPublishRow()}
              onBypassPublish={() => onBypassPublishRow()}
              onRepublish={() => onRepublishRow()}
              onView={(mode) => onViewArtifact('transcript', mode)}
            />
          </Cell>
          <Cell last>
            <CertActionLink
              kind="certificate"
              state={learner.certState}
              changed={!!learner.changed}
              eligibilityReason={ineligibilityReason(learner)}
              paymentPending={!!learner.paymentPending}
              canBypassPayment={canBypassPayment}
              publishedOn={isCompleted ? '4 Sep 2025' : null}
              republishing={republishing}
              onPublish={() => onPublishRow()}
              onBypassPublish={() => onBypassPublishRow()}
              onRepublish={() => onRepublishRow()}
              onView={(mode) => onViewArtifact('certificate', mode)}
            />
          </Cell>
        </>
      )}

      {columns.map((col) => {
        // The learner's own version of this category (subset of courses + the
        // program's rule). May be undefined if their program lacks the category.
        const lcat = catByKey.get(col.key);
        const omitted = lcat
          ? omittedCourseIds(learner, lcat, pinsForLearner[lcat.key])
          : new Set<string>();
        // Swap candidates differ per rule:
        //  - allow_fails: candidates are other IC grades in the category.
        //  - best_n     : candidates are non-omitted (currently kept) courses.
        const enrich = (id: string) => {
          const co = lcat!.courses.find((c) => c.id === id)!;
          const r = learner.results.find((x) => x.courseId === id);
          return {
            id: co.id,
            label: co.label,
            score: r?.score ?? 0,
            max: co.max,
            letter: r?.letter ?? ('I' as const),
          };
        };
        let swapCandidates: ReturnType<typeof enrich>[] = [];
        if (lcat?.rule.kind === 'allow_fails') {
          swapCandidates = lcat.courses
            .filter((c) => {
              const r = learner.results.find((x) => x.courseId === c.id);
              return r?.letter === 'I';
            })
            .map((c) => enrich(c.id));
        } else if (lcat?.rule.kind === 'best_n') {
          swapCandidates = lcat.courses
            .filter((c) => !omitted.has(c.id))
            .map((c) => enrich(c.id));
        }
        const canSwap = swapCandidates.length > 1 && lcat?.rule.kind !== 'none';
        return col.courses.map((co) => {
          // Course not part of this learner's program → not applicable.
          const applicable = !!lcat?.courses.some((c) => c.id === co.id);
          if (!applicable) {
            return (
              <Box
                key={co.id}
                component="td"
                sx={(t) => ({
                  p: 3,
                  verticalAlign: 'middle',
                  textAlign: 'center',
                  color: 'text.disabled',
                  fontSize: 12,
                  borderRight: `1px solid ${t.palette.divider}`,
                  borderBottom: `1px solid ${t.palette.divider}`,
                  bgcolor: t.palette.action.hover,
                })}
              >
                <Tooltip title="Not part of this learner's program">
                  <span>N/A</span>
                </Tooltip>
              </Box>
            );
          }
          const r = learner.results.find((x) => x.courseId === co.id);
          return (
            <GradeCell
              key={co.id}
              course={co}
              result={r}
              category={lcat!}
              omitted={omitted}
              isInactive={isInactive}
              canSwapOmit={canSwap}
              swapCandidates={swapCandidates}
              onSwapOmit={(newId, curId) => onSwapOmit(lcat!.key, newId, curId)}
              recomputing={recomputingCourseIds.has(co.id)}
            />
          );
        });
      })}
    </Box>
  );
};

const Cell = ({
  children,
  mute,
  last,
}: {
  children: React.ReactNode;
  mute?: boolean;
  last?: boolean;
}) => (
  <Box
    component="td"
    sx={(t) => ({
      borderRight: `1px solid ${t.palette.divider}`,
      borderBottom: `1px solid ${t.palette.divider}`,
      px: 3,
      py: 2,
      verticalAlign: 'middle',
      color: mute ? 'text.secondary' : 'text.primary',
      fontSize: mute ? 12 : undefined,
      ...(last && { borderRight: `1px solid ${t.palette.divider}` }),
    })}
  >
    {children}
  </Box>
);


const BadgeChip = ({ kind }: { kind: 'Dropped' | 'Deferred' | 'Transferred' }) => {
  const { tokens } = useThemeMode();
  const palette =
    kind === 'Dropped' ? tokens.error : kind === 'Deferred' ? tokens.warning : tokens.info;
  const Icon =
    kind === 'Dropped'
      ? BlockOutlinedIcon
      : kind === 'Deferred'
        ? AutoModeOutlinedIcon
        : SwapHorizOutlinedIcon;
  const tip =
    kind === 'Dropped'
      ? 'Dropout — permanently discontinued the program.'
      : kind === 'Deferred'
        ? 'Deferred — paused, can re-activate in a future batch. Partial progress preserved.'
        : 'Transferred — carried over from a previous batch. Some courses may not be enrolled in the current version.';
  return (
    <Tooltip title={tip}>
      <Box
        component="span"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 22,
          height: 22,
          borderRadius: '50%',
          bgcolor: palette['shades-190-p'],
          color: palette['shades-160-p'],
          flexShrink: 0,
        }}
        aria-label={kind}
      >
        <Icon sx={{ fontSize: 14 }} />
      </Box>
    </Tooltip>
  );
};

/**
 * Transcript / Certificate cell action.
 * - Completed: "View" + Refresh on the same line (refresh visible only when changed).
 * - Ready: "Publish" inline pill button (disabled with tooltip when ineligible).
 * - Ongoing: em-dash.
 */
const CertActionLink = ({
  kind,
  state,
  changed,
  publishedOn,
  eligibilityReason,
  paymentPending,
  canBypassPayment,
  republishing,
  onPublish,
  onBypassPublish,
  onRepublish,
  onView,
}: {
  kind: 'transcript' | 'certificate';
  state: ProgramState;
  changed: boolean;
  publishedOn: string | null;
  eligibilityReason: string | null;
  paymentPending: boolean;
  canBypassPayment: boolean;
  republishing: boolean;
  onPublish: () => void;
  onBypassPublish: () => void;
  onRepublish: () => void;
  onView: (mode: 'preview' | 'published') => void;
}) => {
  if (state === 'ongoing') return <Typography sx={{ color: 'text.disabled' }}>—</Typography>;
  if (state === 'ready') {
    const ineligible = !!eligibilityReason;
    // Fee-pending learners can't be published through the normal flow. Only
    // privileged roles get a small bypass button (confirmation + reason).
    const blockedByPayment = !ineligible && paymentPending;
    const publishButton = blockedByPayment ? (
      canBypassPayment ? (
        <Tooltip title="Fee pending — publish using the payment-check bypass">
          <Button
            size="small"
            variant="outlined"
            color="warning"
            sx={{ minWidth: 0, px: 2, py: 1, whiteSpace: 'nowrap' }}
            onClick={(e) => {
              e.stopPropagation();
              onBypassPublish();
            }}
          >
            Publish (fee pending)
          </Button>
        </Tooltip>
      ) : (
        <Tooltip title="Program fee is pending — payment required before this certificate can be published.">
          <span>
            <Button
              size="small"
              variant="outlined"
              disabled
              sx={{ minWidth: 0, px: 3, py: 1 }}
            >
              Publish
            </Button>
          </span>
        </Tooltip>
      )
    ) : (
      <Tooltip title={eligibilityReason ?? ''} disableHoverListener={!ineligible}>
        <span>
          <Button
            size="small"
            variant="outlined"
            disabled={ineligible}
            sx={{ minWidth: 0, px: 3, py: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              onPublish();
            }}
          >
            Publish
          </Button>
        </span>
      </Tooltip>
    );
    return publishButton;
  }
  return (
    <Stack spacing={0.25}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <Typography
          variant="body2"
          component="button"
          onClick={(e) => {
            e.stopPropagation();
            onView('published');
          }}
          sx={{
            color: 'primary.main',
            fontWeight: 500,
            cursor: 'pointer',
            textDecoration: 'none',
            background: 'none',
            border: 'none',
            padding: 0,
            font: 'inherit',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          View {kind === 'transcript' ? 'Transcript' : 'Certificate'}
        </Typography>
        {changed && (
          <Tooltip title={republishing ? 'Republishing…' : 'Republish — data changed since last publish'}>
            <span>
              <IconButton
                size="small"
                disabled={republishing}
                onClick={(e) => {
                  e.stopPropagation();
                  onRepublish();
                }}
                sx={{ p: 0.5, color: 'primary.main' }}
                aria-label={`Republish ${kind}`}
              >
                {republishing ? (
                  <CircularProgress size={16} thickness={5} />
                ) : (
                  <SyncIcon sx={{ fontSize: 18 }} />
                )}
              </IconButton>
            </span>
          </Tooltip>
        )}
      </Stack>
      {publishedOn && (
        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', lineHeight: 1.2, fontSize: 11 }}
        >
          {publishedOn}
        </Typography>
      )}
    </Stack>
  );
};

/* ----------------------------------------------------------------- */
/* Upload Edited CSV — MUI Dialog with file picker + simulated upload */
/* ----------------------------------------------------------------- */

interface UploadDialogProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  onHelp: () => void;
  onUploaded: (filename: string, rowCount: number) => void;
}

const UploadEditableCsvDialog = ({
  open,
  onClose,
  onDownload,
  onHelp,
  onUploaded,
}: UploadDialogProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const handleClose = () => {
    if (busy) return;
    setFile(null);
    onClose();
  };

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setBusy(true);
    // Read + naive parse to count rows (excluding header) — purely cosmetic.
    let rowCount = 0;
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
      rowCount = Math.max(0, lines.length - 1);
    } catch {
      rowCount = 0;
    }
    setTimeout(() => {
      setBusy(false);
      setFile(null);
      onUploaded(file.name, rowCount);
    }, 800);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <UploadIcon sx={{ color: 'primary.main' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
            Edit grades via CSV
          </Typography>
          <Box sx={{ flex: 1 }} />
          <IconButton size="small" onClick={handleClose} disabled={busy} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent dividers sx={{ pt: 3 }}>
        <Stack spacing={3}>
          <Stack
            direction="row"
            spacing={3}
            alignItems="center"
            sx={(t) => ({
              p: 3,
              border: `1px solid ${t.palette.divider}`,
              borderRadius: 1,
              bgcolor: t.palette.action.hover,
            })}
          >
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.primary' }}>
                Download <strong>Editable CSV</strong>, edit it, and upload it back here.
              </Typography>
              <Link
                component="button"
                type="button"
                variant="caption"
                onClick={onHelp}
                sx={{ mt: 1, display: 'inline-block' }}
              >
                How to use Editable CSV
              </Link>
            </Box>
            <Button
              variant="contained"
              startIcon={<DownloadIcon />}
              onClick={onDownload}
              disabled={busy}
            >
              Editable CSV
            </Button>
          </Stack>

          <Box>
            <Typography variant="overline" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
              Upload the edited CSV here
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Button
                variant="outlined"
                onClick={() => inputRef.current?.click()}
                disabled={busy}
              >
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
                onChange={handlePick}
              />
            </Stack>
            {busy && <LinearProgress sx={{ mt: 3, borderRadius: 1 }} />}
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} disabled={busy}>
          Cancel
        </Button>
        <Button
          variant="contained"
          startIcon={<UploadIcon />}
          onClick={handleUpload}
          disabled={!file || busy}
        >
          {busy ? 'Uploading…' : 'Upload'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

/* ----------------------------------------------------------------- */
/* Bulk actions — single button + breakdown modal.                    */
/* ----------------------------------------------------------------- */

interface BulkActionsButtonProps {
  selectedCount: number;
  pubElig: number;
  repElig: number;
  alreadyPub: number;
  onOpen: () => void;
  onClear: () => void;
}

const BulkActionsButton = ({
  selectedCount,
  pubElig,
  repElig,
  alreadyPub,
  onOpen,
  onClear,
}: BulkActionsButtonProps) => {
  const hasSelection = selectedCount > 0;
  const actionable = pubElig + repElig + alreadyPub > 0;

  const summaryBits: string[] = [];
  if (pubElig > 0) summaryBits.push(`${pubElig} publish`);
  if (repElig > 0) summaryBits.push(`${repElig} republish`);
  const summary = summaryBits.length ? ` (${summaryBits.join(' · ')})` : '';

  const button = (
    <Button
      variant="outlined"
      size="small"
      disabled={!hasSelection}
      onClick={onOpen}
      sx={{ minWidth: 130, height: 32, whiteSpace: 'nowrap' }}
    >
      Bulk actions{hasSelection ? summary : ''}
      {hasSelection && (
        <Chip
          size="small"
          label={selectedCount}
          sx={{
            ml: 1,
            height: 18,
            fontSize: 11,
            fontWeight: 700,
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          }}
        />
      )}
    </Button>
  );

  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      {hasSelection ? (
        actionable ? (
          button
        ) : (
          <Tooltip title="None of the selected learners have an actionable state">
            <span>{button}</span>
          </Tooltip>
        )
      ) : (
        <Tooltip title="Select one or more learners to enable bulk actions">
          <span>{button}</span>
        </Tooltip>
      )}
      {hasSelection && (
        <Tooltip title="Clear selection">
          <IconButton size="small" onClick={onClear}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </Stack>
  );
};

interface BulkActionsDialogProps {
  open: boolean;
  selectedCount: number;
  pubElig: number;
  repElig: number;
  alreadyPub: number;
  onClose: () => void;
  onRun: (opts: { publish: boolean; republish: boolean; forceRepublish: boolean; yearOfPassing: string; issueDate: string }) => void;
}

const BulkActionsDialog = ({
  open,
  selectedCount,
  pubElig,
  repElig,
  alreadyPub,
  onClose,
  onRun,
}: BulkActionsDialogProps) => {
  const [publish, setPublish] = useState(true);
  const [republish, setRepublish] = useState(true);
  const [forceRepublish, setForceRepublish] = useState(false);
  const [phase, setPhase] = useState<'configure' | 'running' | 'done'>('configure');
  const [progress, setProgress] = useState(0);
  const [yearOfPassing, setYearOfPassing] = useState(DEFAULT_YEAR_OF_PASSING);
  const [issueDate, setIssueDate] = useState(todayIso());
  const [editingYear, setEditingYear] = useState(false);
  const [editingDate, setEditingDate] = useState(false);

  // Reset everything whenever the dialog reopens.
  useEffect(() => {
    if (open) {
      setPublish(pubElig > 0);
      setRepublish(repElig > 0);
      setForceRepublish(false);
      setPhase('configure');
      setProgress(0);
      setYearOfPassing(DEFAULT_YEAR_OF_PASSING);
      setIssueDate(todayIso());
      setEditingYear(false);
      setEditingDate(false);
    }
  }, [open, pubElig, repElig]);

  const willPublish = publish ? pubElig : 0;
  const willRepublish = (republish ? repElig : 0) + (forceRepublish ? alreadyPub : 0);
  const total = willPublish + willRepublish;

  // Drive a fake progress bar while running, then settle to 'done'.
  useEffect(() => {
    if (phase !== 'running') return;
    const start = Date.now();
    const duration = 2000;
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed >= duration) {
        window.clearInterval(tick);
        setPhase('done');
        onRun({ publish, republish, forceRepublish, yearOfPassing, issueDate: fmtDateLabel(issueDate) });
      }
    }, 80);
    return () => window.clearInterval(tick);
  }, [phase, onRun, publish, republish, forceRepublish]);

  const handleRun = () => {
    if (total === 0) return;
    setProgress(0);
    setPhase('running');
  };

  const handleCloseRequest = (_e: unknown, reason?: string) => {
    // Block escape/backdrop close while running.
    if (phase === 'running') return;
    if (reason === 'backdropClick' && phase === 'configure') return;
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCloseRequest} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        {phase === 'configure' && (
          <>Bulk actions — {selectedCount} learner{selectedCount === 1 ? '' : 's'} selected</>
        )}
        {phase === 'running' && <>Running bulk action…</>}
        {phase === 'done' && <>Done</>}
      </DialogTitle>
      <DialogContent dividers>
        {phase === 'configure' && (
          <Stack spacing={3}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Choose what to run across your selection. Ineligible learners (dropped, deferred,
              criterion-failed, or all-Incomplete) are not shown — fix their state on the row
              first.
            </Typography>

            <Stack spacing={2}>
              {/* Publish bucket */}
              <Box
                sx={(t) => ({
                  border: `1px solid ${t.palette.divider}`,
                  borderRadius: 1,
                  p: 2,
                  opacity: pubElig === 0 ? 0.55 : 1,
                })}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Checkbox
                    size="small"
                    checked={publish && pubElig > 0}
                    disabled={pubElig === 0}
                    onChange={(e) => setPublish(e.target.checked)}
                    sx={{ p: 0.5 }}
                  />
                  <Stack sx={{ flex: 1, minWidth: 0 }} spacing={0.25}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Publish certificate &amp; transcript
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {pubElig > 0
                        ? `${pubElig} learner${pubElig === 1 ? '' : 's'} ready — no certificate published yet`
                        : 'No ready-to-publish learners in selection'}
                    </Typography>
                  </Stack>
                  <Chip
                    size="small"
                    label={pubElig}
                    sx={{
                      fontWeight: 700,
                      bgcolor: pubElig > 0 ? 'primary.main' : 'action.disabledBackground',
                      color: pubElig > 0 ? 'primary.contrastText' : 'text.disabled',
                    }}
                  />
                </Stack>
              </Box>

              {/* Republish bucket */}
              <Box
                sx={(t) => ({
                  border: `1px solid ${t.palette.divider}`,
                  borderRadius: 1,
                  p: 2,
                  opacity: repElig === 0 && alreadyPub === 0 ? 0.55 : 1,
                })}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Checkbox
                    size="small"
                    checked={republish && repElig > 0}
                    disabled={repElig === 0}
                    onChange={(e) => setRepublish(e.target.checked)}
                    sx={{ p: 0.5 }}
                  />
                  <Stack sx={{ flex: 1, minWidth: 0 }} spacing={0.25}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Republish (data changed since last publish)
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {repElig > 0
                        ? `${repElig} learner${repElig === 1 ? '' : 's'} have updated marks or omitted-course pins`
                        : 'No learners need a republish'}
                    </Typography>
                  </Stack>
                  <Chip
                    size="small"
                    label={repElig}
                    sx={{
                      fontWeight: 700,
                      bgcolor: repElig > 0 ? 'primary.main' : 'action.disabledBackground',
                      color: repElig > 0 ? 'primary.contrastText' : 'text.disabled',
                    }}
                  />
                </Stack>
                {alreadyPub > 0 && (
                  <Stack
                    direction="row"
                    alignItems="flex-start"
                    spacing={2}
                    sx={(t) => ({
                      mt: 2,
                      pt: 2,
                      borderTop: `1px dashed ${t.palette.divider}`,
                    })}
                  >
                    <Checkbox
                      size="small"
                      checked={forceRepublish}
                      onChange={(e) => setForceRepublish(e.target.checked)}
                      sx={{ p: 0.5 }}
                    />
                    <Stack sx={{ flex: 1, minWidth: 0 }} spacing={0.25}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Also force-republish unchanged certificates
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {alreadyPub} already-published learner{alreadyPub === 1 ? '' : 's'} with
                        no data changes — useful when the certificate template itself was
                        updated.
                      </Typography>
                    </Stack>
                    <Chip
                      size="small"
                      label={alreadyPub}
                      sx={{
                        fontWeight: 700,
                        bgcolor: forceRepublish ? 'warning.main' : 'action.disabledBackground',
                        color: forceRepublish ? 'warning.contrastText' : 'text.disabled',
                      }}
                    />
                  </Stack>
                )}
              </Box>
            </Stack>

            {/* Issue date fields */}
            <Box
              sx={(t) => ({
                border: `1px solid ${t.palette.divider}`,
                borderRadius: 1,
                p: 2,
              })}
            >
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 2, textTransform: 'uppercase', letterSpacing: 0.4 }}>
                Certificate dates
              </Typography>
              <Stack spacing={2}>
                {/* Year of Passing */}
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    Year of Passing
                  </Typography>
                  {editingYear ? (
                    <TextField
                      value={yearOfPassing}
                      onChange={(e) => setYearOfPassing(e.target.value)}
                      size="small"
                      fullWidth
                      autoFocus
                      onBlur={() => setEditingYear(false)}
                    />
                  ) : (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {yearOfPassing}
                      </Typography>
                      <Link component="button" type="button" variant="caption" onClick={() => setEditingYear(true)}>
                        Edit
                      </Link>
                    </Stack>
                  )}
                </Box>

                {/* Date of Publication */}
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    Date of Publication
                  </Typography>
                  {editingDate ? (
                    <>
                      <TextField
                        type="date"
                        value={issueDate}
                        onChange={(e) => setIssueDate(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        size="small"
                        fullWidth
                        autoFocus
                        onBlur={() => setEditingDate(false)}
                      />
                      {issueDate > todayIso() && (
                        <Alert severity="warning" sx={{ mt: 1, py: 0.5 }}>
                          <Typography variant="caption">
                            Future date — certificates will show <strong>{fmtDateLabel(issueDate)}</strong> even before that day.
                          </Typography>
                        </Alert>
                      )}
                    </>
                  ) : (
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {fmtDateLabel(issueDate)}
                        {issueDate > todayIso() && (
                          <Box component="span" sx={{ ml: 1, fontSize: 11, color: 'warning.main', fontWeight: 600 }}>
                            (future date)
                          </Box>
                        )}
                      </Typography>
                      <Link component="button" type="button" variant="caption" onClick={() => setEditingDate(true)}>
                        Edit
                      </Link>
                    </Stack>
                  )}
                </Box>
              </Stack>
            </Box>

            <Box
              sx={(t) => ({
                border: `1px solid ${t.palette.divider}`,
                borderRadius: 1,
                p: 2,
                bgcolor: 'action.hover',
              })}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Total actions this run
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {total === 0 ? 'Nothing selected' : `${total} learner${total === 1 ? '' : 's'}`}
                </Typography>
              </Stack>
            </Box>
          </Stack>
        )}

        {phase === 'running' && (
          <Stack spacing={3} sx={{ py: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <CircularProgress size={20} thickness={5} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Processing {total} learner{total === 1 ? '' : 's'}…
              </Typography>
            </Stack>
            <LinearProgress variant="determinate" value={progress} />
            <Stack spacing={1}>
              {willPublish > 0 && (
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Publishing certificate &amp; transcript for {willPublish} learner
                  {willPublish === 1 ? '' : 's'}…
                </Typography>
              )}
              {willRepublish > 0 && (
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Republishing {willRepublish} learner{willRepublish === 1 ? '' : 's'}
                  {forceRepublish && alreadyPub > 0
                    ? ` (including ${alreadyPub} forced)`
                    : ''}
                  …
                </Typography>
              )}
            </Stack>
          </Stack>
        )}

        {phase === 'done' && (
          <Stack spacing={3} sx={{ py: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Box
                sx={(t) => ({
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  bgcolor: t.palette.success.main,
                  color: t.palette.success.contrastText,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                })}
              >
                <CheckBoxIcon sx={{ fontSize: 20 }} />
              </Box>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                Bulk action completed
              </Typography>
            </Stack>
            <Stack spacing={1}>
              {willPublish > 0 && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckBoxIcon sx={{ fontSize: 16, color: 'success.main' }} />
                  <Typography variant="body2">
                    Published certificate &amp; transcript for {willPublish} learner
                    {willPublish === 1 ? '' : 's'}
                  </Typography>
                </Stack>
              )}
              {willRepublish > 0 && (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CheckBoxIcon sx={{ fontSize: 16, color: 'success.main' }} />
                  <Typography variant="body2">
                    Republished {willRepublish} learner{willRepublish === 1 ? '' : 's'}
                    {forceRepublish && alreadyPub > 0
                      ? ` (${alreadyPub} forced)`
                      : ''}
                  </Typography>
                </Stack>
              )}
              {total === 0 && (
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Nothing was eligible to run.
                </Typography>
              )}
            </Stack>
          </Stack>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        {phase === 'configure' && (
          <>
            <Button onClick={onClose}>Cancel</Button>
            <Button variant="contained" disabled={total === 0} onClick={handleRun}>
              Run {total > 0 ? `(${total})` : ''}
            </Button>
          </>
        )}
        {phase === 'running' && (
          <Button disabled>Running…</Button>
        )}
        {phase === 'done' && (
          <Button variant="contained" onClick={onClose}>
            Close
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

/* ----------------------------------------------------------------- */
/* Artifact preview — in-page MUI Dialog for Certificate / Transcript */
/* ----------------------------------------------------------------- */

interface PreviewProps {
  preview: {
    kind: 'transcript' | 'certificate';
    learnerName: string;
    publishedOn: string;
    mode: 'preview' | 'published';
  } | null;
  onClose: () => void;
}

// Prefix with Vite's base URL — the app is served from /olympus-certificates/,
// so root-absolute paths like /certificate.png would 404.
const ARTIFACT_SRC: Record<'certificate' | 'transcript', string> = {
  certificate: `${import.meta.env.BASE_URL}certificate.png`,
  transcript: `${import.meta.env.BASE_URL}Transcript.jpg`,
};

const ArtifactPreviewDialog = ({ preview, onClose }: PreviewProps) => {
  const [tab, setTab] = useState<'certificate' | 'transcript'>('certificate');

  // Sync tab whenever a new preview is opened, then leave user free to switch.
  const previewKey = preview ? `${preview.learnerName}:${preview.kind}` : null;
  const lastKeyRef = useRef<string | null>(null);
  if (previewKey && previewKey !== lastKeyRef.current) {
    lastKeyRef.current = previewKey;
    if (tab !== preview!.kind) setTab(preview!.kind);
  }
  if (!preview && lastKeyRef.current !== null) lastKeyRef.current = null;

  const src = ARTIFACT_SRC[tab];
  const isPreview = preview?.mode === 'preview';

  return (
    <Dialog
      open={!!preview}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ sx: { bgcolor: 'background.default' } }}
    >
      <DialogTitle sx={{ pb: 0, pt: 2 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          {preview && <LearnerAvatar name={preview.learnerName} size={32} />}
          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {preview?.learnerName ?? ''}
              </Typography>
              {isPreview && (
                <Chip
                  size="small"
                  label="PREVIEW"
                  color="warning"
                  sx={{ height: 20, fontSize: 10, fontWeight: 700, letterSpacing: 0.5 }}
                />
              )}
            </Stack>
            {preview && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {isPreview
                  ? 'Draft — not yet published'
                  : `Published on ${preview.publishedOn}`}
              </Typography>
            )}
          </Stack>
          <Box sx={{ flex: 1 }} />
          <IconButton size="small" onClick={onClose} aria-label="Close">
            <CloseIcon />
          </IconButton>
        </Stack>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ mt: 2, minHeight: 40, '& .MuiTab-root': { minHeight: 40, textTransform: 'none', fontWeight: 600 } }}
        >
          <Tab
            value="certificate"
            label="Certificate"
            icon={<WorkspacePremiumOutlinedIcon sx={{ fontSize: 18 }} />}
            iconPosition="start"
          />
          <Tab
            value="transcript"
            label="Transcript"
            icon={<DescriptionOutlinedIcon sx={{ fontSize: 18 }} />}
            iconPosition="start"
          />
        </Tabs>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 0, bgcolor: 'background.default' }}>
        {isPreview && (
          <Alert severity="info" variant="outlined" sx={{ mx: 4, mt: 3, py: 0.5 }}>
            <Typography variant="caption">
              This is a draft preview generated from the current grades. It is{' '}
              <strong>not visible to the learner</strong> and has no issue date until you publish.
            </Typography>
          </Alert>
        )}
        <Stack
          sx={{
            p: 4,
            alignItems: 'center',
          }}
        >
          <Box sx={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
            <Box
              component="img"
              src={src}
              alt={tab === 'certificate' ? 'Certificate' : 'Transcript'}
              sx={(t) => ({
                display: 'block',
                maxWidth: '100%',
                width: 'auto',
                maxHeight: tab === 'transcript' ? 'none' : '78vh',
                objectFit: 'contain',
                border: `1px solid ${t.palette.divider}`,
                bgcolor: '#fff',
                boxShadow: t.shadows[3],
              })}
            />
            {isPreview && (
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  overflow: 'hidden',
                }}
              >
                <Typography
                  sx={{
                    transform: 'rotate(-30deg)',
                    fontSize: { xs: 48, md: 88 },
                    fontWeight: 800,
                    letterSpacing: 8,
                    color: 'rgba(120, 120, 120, 0.18)',
                    textTransform: 'uppercase',
                    userSelect: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Preview
                </Typography>
              </Box>
            )}
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        {isPreview ? (
          <Tooltip title="Downloads are available once the certificate is published">
            <span>
              <Button variant="outlined" startIcon={<DownloadIcon />} disabled>
                Download {tab === 'certificate' ? 'Certificate' : 'Transcript'}
              </Button>
            </span>
          </Tooltip>
        ) : (
          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            component="a"
            href={src}
            download
          >
            Download {tab === 'certificate' ? 'Certificate' : 'Transcript'}
          </Button>
        )}
        <Button variant="contained" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

/* ----------------------------------------------------------------- */
/* Release gate — explains the 30-day window and starts the release  */
/* ----------------------------------------------------------------- */

const BATCH_END_DATE = '30 Sep 2025';

interface ReleaseGateProps {
  stage: ProgramStage;
  eligibleCount: number;
  ineligibleCount: number;
  inProgressCourseCount: number;
  onStartRelease: () => void;
  onLearnMore: () => void;
}

const ReleaseGate = ({
  stage,
  inProgressCourseCount,
  onStartRelease,
  onLearnMore,
}: ReleaseGateProps) => {
  if (stage !== 'ongoing-ready') return null;

  const blocked = inProgressCourseCount > 0;
  const blockedTooltip =
    inProgressCourseCount === 1
      ? '1 course is still in progress. Mark it Completed before publishing — otherwise certificates would have to be re-uploaded once it finishes.'
      : `${inProgressCourseCount} courses are still in progress. Mark them Completed before publishing — otherwise certificates would have to be re-uploaded once they finish.`;

  return (
    <Box
      sx={(t) => ({
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        height: 40,
        px: 2,
        borderRadius: 1,
        border: `1px solid ${t.palette.warning.main}`,
        bgcolor:
          t.palette.mode === 'light'
            ? 'rgba(237, 108, 2, 0.08)'
            : 'rgba(255, 167, 38, 0.12)',
        color: t.palette.text.primary,
      })}
    >
      <ScheduleIcon sx={{ fontSize: 20, color: 'warning.main', flexShrink: 0 }} />
      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          color: 'text.primary',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          flex: 1,
          minWidth: 0,
        }}
      >
        Ready to start publishing — batch ends {BATCH_END_DATE}
        {inProgressCourseCount > 0 && (
          <Box
            component="span"
            sx={{ ml: 1, color: 'warning.main', fontWeight: 600 }}
          >
            · {inProgressCourseCount} course{inProgressCourseCount === 1 ? '' : 's'} in progress
          </Box>
        )}
      </Typography>
      <Button
        size="small"
        variant="text"
        onClick={onLearnMore}
        sx={{ flexShrink: 0, fontSize: 12 }}
      >
        Learn more
      </Button>
      <Tooltip title={blocked ? blockedTooltip : ''} disableHoverListener={!blocked}>
        <span style={{ flexShrink: 0 }}>
          <Button
            size="small"
            variant="contained"
            color="warning"
            disabled={blocked}
            onClick={onStartRelease}
            sx={{ whiteSpace: 'nowrap', fontSize: 12 }}
          >
            Start Publishing
          </Button>
        </span>
      </Tooltip>
    </Box>
  );
};

/* ----------------------------------------------------------------- */
/* Publishing info modal — full message shown via "Learn more"        */
/* ----------------------------------------------------------------- */

interface PublishingInfoDialogProps {
  open: boolean;
  inProgressCourseCount: number;
  onClose: () => void;
  onStartRelease: () => void;
}

const PublishingInfoDialog = ({
  open,
  inProgressCourseCount,
  onClose,
  onStartRelease,
}: PublishingInfoDialogProps) => {
  const blocked = inProgressCourseCount > 0;
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        Ready to start publishing — batch ends {BATCH_END_DATE}
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Certificates and transcripts can only be published when the batch end date is within
            the next 30 days.
          </Typography>

          {blocked && (
            <Alert severity="warning" variant="outlined" sx={{ py: 0.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {inProgressCourseCount} course{inProgressCourseCount === 1 ? '' : 's'} still in progress
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Mark every course Completed before publishing. Certificates published with
                in-progress courses would have to be re-uploaded once those courses finish.
              </Typography>
            </Alert>
          )}

          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
              Only after clicking Start Publishing you will be able to:
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 3 }}>
              <Typography component="li" variant="body2" sx={{ color: 'text.secondary' }}>
                Publish digital certificate and transcript for students
              </Typography>
              <Typography component="li" variant="body2" sx={{ color: 'text.secondary' }}>
                Recompute marks if there are grading disputes
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
              Important note:
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 3 }}>
              <Typography component="li" variant="body2" sx={{ color: 'text.secondary' }}>
                Make sure all the graded courses have an End Date set in Olympus.
              </Typography>
              <Typography component="li" variant="body2" sx={{ color: 'text.secondary' }}>
                Ensure that the student name in Olympus is exactly as they want it on the
                certificate and transcript. Ask students to correct their name in the profile
                section of Olympus.
              </Typography>
            </Box>
          </Box>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Clicking Start Publishing will enable the “Certificate &amp; Transcript” button in the
            student dashboard, informing students that their digital certificate and transcript
            will be available soon if they have successfully completed the program.
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Close</Button>
        <Tooltip
          title={blocked ? 'Mark all in-progress courses Completed first' : ''}
          disableHoverListener={!blocked}
        >
          <span>
            <Button
              variant="contained"
              disabled={blocked}
              onClick={() => {
                onClose();
                onStartRelease();
              }}
            >
              Start Publishing
            </Button>
          </span>
        </Tooltip>
      </DialogActions>
    </Dialog>
  );
};

/* ----------------------------------------------------------------- */
/* Confirmation dialog — explains the implications before opening    */
/* the cert section for the whole batch.                              */
/* ----------------------------------------------------------------- */

interface ConfirmReleaseProps {
  open: boolean;
  eligibleCount: number;
  ineligibleCount: number;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmReleaseDialog = ({
  open,
  eligibleCount,
  ineligibleCount,
  onClose,
  onConfirm,
}: ConfirmReleaseProps) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ fontWeight: 700 }}>Start Publishing?</DialogTitle>
    <DialogContent dividers>
      <Stack spacing={3}>
        <Typography variant="body2">
          This opens the Certificates &amp; Transcripts section for{' '}
          <strong>{eligibleCount}</strong> eligible learner{eligibleCount === 1 ? '' : 's'}. You
          can publish per learner or in bulk after review. Students will see a “Certificate &amp;
          Transcript” button on their dashboard immediately.
        </Typography>
        <Box
          sx={(t) => ({
            border: `1px solid ${t.palette.divider}`,
            borderRadius: 1,
            p: 3,
            bgcolor: 'action.hover',
          })}
        >
          <Stack spacing={1.5}>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>Eligible</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{eligibleCount}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>Ineligible</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{ineligibleCount}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>Batch ends</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{BATCH_END_DATE}</Typography>
            </Stack>
          </Stack>
        </Box>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Ineligible learners (dropped, deferred, did not meet completion criterion, or all
          courses Incomplete) will appear with a disabled Publish button explaining the reason.
          You can still recompute marks at any time to resolve grading disputes.
        </Typography>
      </Stack>
    </DialogContent>
    <DialogActions sx={{ px: 3, py: 2 }}>
      <Button onClick={onClose}>Cancel</Button>
      <Button variant="contained" onClick={onConfirm}>
        Yes, Start Publishing
      </Button>
    </DialogActions>
  </Dialog>
);

/* ----------------------------------------------------------------- */
/* Confirm Issue Date — shown before every Publish / Republish action */
/* ----------------------------------------------------------------- */

interface ConfirmIssueDateProps {
  open: boolean;
  learner: Learner | null;
  isRepublish: boolean;
  bypassPayment: boolean;
  onClose: () => void;
  onConfirm: (issueDate: string, yearOfPassing: string, bypassReason: string | null) => void;
}

const DEFAULT_YEAR_OF_PASSING = 'August, 2025';

const ConfirmIssueDateDialog = ({
  open,
  learner,
  isRepublish,
  bypassPayment,
  onClose,
  onConfirm,
}: ConfirmIssueDateProps) => {
  const [issueDate, setIssueDate] = useState(todayIso());
  const [yearOfPassing, setYearOfPassing] = useState(DEFAULT_YEAR_OF_PASSING);
  const [editingDate, setEditingDate] = useState(false);
  const [editingYear, setEditingYear] = useState(false);
  const [bypassReason, setBypassReason] = useState('');

  useEffect(() => {
    if (open) {
      setIssueDate(todayIso());
      setYearOfPassing(DEFAULT_YEAR_OF_PASSING);
      setEditingDate(false);
      setEditingYear(false);
      setBypassReason('');
    }
  }, [open]);

  const today = todayIso();
  const isFuture = issueDate > today;
  const bypassReasonValid = !bypassPayment || bypassReason.trim().length > 0;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        {isRepublish ? 'Reissue Certificate' : 'Publish Certificate'}
      </DialogTitle>
      <DialogContent dividers>
        <Stack spacing={3}>
          {learner && (
            <Stack direction="row" alignItems="center" spacing={2}>
              <LearnerAvatar name={learner.name} size={32} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>{learner.name}</Typography>
            </Stack>
          )}

          {bypassPayment && (
            <Alert severity="warning" variant="outlined">
              <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
                Publishing without payment check
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                This learner&apos;s program fee is still pending. Publishing now bypasses the
                payment check. This action is recorded against your account.
              </Typography>
            </Alert>
          )}

          {bypassPayment && (
            <TextField
              size="small"
              label="Reason for bypassing payment (required)"
              multiline
              minRows={2}
              value={bypassReason}
              onChange={(e) => setBypassReason(e.target.value)}
              placeholder="e.g. Fee waiver approved by Finance — ticket FIN-4821."
              fullWidth
            />
          )}

          {/* Year of Passing */}
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 0.5 }}>
              Year of Passing
            </Typography>
            {editingYear ? (
              <TextField
                value={yearOfPassing}
                onChange={(e) => setYearOfPassing(e.target.value)}
                size="small"
                fullWidth
                placeholder="e.g. August, 2025"
                autoFocus
                onBlur={() => setEditingYear(false)}
              />
            ) : (
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {yearOfPassing}
                </Typography>
                <Link component="button" type="button" variant="caption" onClick={() => setEditingYear(true)}>
                  Edit
                </Link>
              </Stack>
            )}
          </Box>

          {/* Date of Publication */}
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 0.5 }}>
              Date of Publication
            </Typography>
            {editingDate ? (
              <>
                <TextField
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  size="small"
                  fullWidth
                  autoFocus
                  onBlur={() => setEditingDate(false)}
                />
                {isFuture && (
                  <Alert severity="warning" sx={{ mt: 1.5, py: 0.5 }}>
                    <Typography variant="caption">
                      Future date — the certificate will show{' '}
                      <strong>{fmtDateLabel(issueDate)}</strong> even before that day arrives.
                    </Typography>
                  </Alert>
                )}
              </>
            ) : (
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {fmtDateLabel(issueDate)}
                  {isFuture && (
                    <Box component="span" sx={{ ml: 1, fontSize: 11, color: 'warning.main', fontWeight: 600 }}>
                      (future date)
                    </Box>
                  )}
                </Typography>
                <Link component="button" type="button" variant="caption" onClick={() => setEditingDate(true)}>
                  Edit
                </Link>
              </Stack>
            )}
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          color={bypassPayment ? 'warning' : 'primary'}
          disabled={!issueDate || !yearOfPassing.trim() || !bypassReasonValid}
          onClick={() =>
            onConfirm(
              fmtDateLabel(issueDate),
              yearOfPassing.trim(),
              bypassPayment ? bypassReason.trim() : null,
            )
          }
        >
          {bypassPayment ? 'Publish anyway' : isRepublish ? 'Reissue' : 'Publish'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

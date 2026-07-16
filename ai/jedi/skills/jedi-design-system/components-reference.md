# jedi — Component Reference (canonical values)

> **For AI agents: these values are canonical.** When generating jedi UI, use the exact tokens and metrics below — never invent colors, heights, radii or padding. Prefer the token name where given; the hex is the resolved light-mode value. All metrics in px.

## Inputs

### Autocomplete

A text input that suggests matching options as you type. **Use when:** Long lists (users, courses) where typing narrows faster than scrolling. **Don't:** Short lists → Select.

`import { Autocomplete } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Line | — | bg #FFFFFF | h 270 · minW 320 · gap 2 |
| Outlined | — | bg #FFFFFF | h 286 · minW 320 · gap 2 |
| Filled | — | bg #FFFFFF | h 286 · minW 320 · gap 2 |

**A11y:** min target 44 · keys: Enter=opens / selects focused option, ArrowUp/ArrowDown=moves through options, Escape=closes

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Line* = the 'Line' variant; *Outlined* = the 'Outlined' variant; *Filled* = the 'Filled' variant

### Button

A clickable control that triggers an action in an internal tool. **Use when:** The staff user needs to act — save, apply, run, confirm. **Don't:** For navigation use Link.

`import { Button } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Contained | Large | bg #196AE5 (getColors(mode).primary.main) | h 40 · minW 99 · r 4 |
| Contained | Medium* | bg #196AE5 (getColors(mode).primary.main) | h 36 · minW 92 · r 4 |
| Contained | Small | bg #196AE5 (getColors(mode).primary.main) | h 24 · minW 63 · r 4 |
| Outlined | Large | border #196AE5 | h 40 · minW 99 · r 4 · bw 1 |
| Outlined | Medium* | border #196AE5 | h 36 · minW 92 · r 4 · bw 1 |
| Outlined | Small | border #196AE5 | h 24 · minW 63 · r 4 · bw 1 |
| Text | Medium* | — | h 36 · minW 76 · r 4 |
| Text | Large | — | h 40 · minW 77 · r 4 |
| Text | Small | — | h 24 · minW 53 · r 4 |
| DualTone | Large | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 40 · minW 99 · r 4 · bw 1 |
| DualTone | Medium* | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 36 · minW 92 · r 4 · bw 1 |
| DualTone | Small | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 24 · minW 63 · r 4 · bw 1 |

**States:** Contained:hovered → bg #0F4089 (getColors(mode).primary.dark); Contained:disabled → bg #212121 (getColors(mode).text.primary); Outlined:hovered → bg #196AE5 (getColors(mode).primary.main) · border #196AE5; Outlined:disabled → border #212121; Text:hovered → bg #196AE5 (getColors(mode).primary.main); Text:disabled → border #212121; DualTone:hovered → bg #196AE5 (getColors(mode).primary.main) · border #196AE5; DualTone:disabled → border #212121

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Contained* = the main action; *Outlined* = a secondary action; *Text* = a low-emphasis action, e.g. Cancel; *DualTone* = a tinted secondary action

### ButtonGroup

Several related buttons joined as one control. **Use when:** A small set of related actions or exclusive modes belongs together. **Don't:** Unrelated actions should be separate buttons.

`import { ButtonGroup } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Contained | Large | bg #196AE5 (getColors(mode).primary.main) · border #0F4089 · accent #0F4089 | h 40 · minW 297 · r 4 · bw 1 |
| Contained | Small | bg #196AE5 (getColors(mode).primary.main) · border #0F4089 · accent #0F4089 | h 24 · minW 189 · r 4 · bw 1 |
| Contained | Medium* | bg #196AE5 (getColors(mode).primary.main) · border #0F4089 · accent #0F4089 | h 36 · minW 276 · r 4 · bw 1 |
| Outlined | Small | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 24 · minW 189 · r 4 · bw 1 |
| Outlined | Medium* | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 36 · minW 276 · r 4 · bw 1 |
| Outlined | Large | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 40 · minW 297 · r 4 · bw 1 |
| Text | Small | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 24 · minW 159 · r 4 · bw 1 |
| Text | Medium* | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 36 · minW 228 · r 4 · bw 1 |
| Text | Large | bg #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 40 · minW 231 · r 4 · bw 1 |

**A11y:** min target 44

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Contained* = the 'Contained' variant; *Outlined* = the 'Outlined' variant; *Text* = the 'Text' variant

### Checkbox

Turns one or several options on or off. **Use when:** Multi-select or a single yes/no in a form. **Don't:** One-of-many → Radio; instant setting → Switch.

`import { Checkbox } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Small | text #212121 (getColors(mode).text.primary) | h 38 · minW 80 · gap 10 · fs 16 · fw 400 |
| default | Medium* | text #212121 (getColors(mode).text.primary) | h 42 · minW 84 · gap 10 · fs 16 · fw 400 |

**States:** disabled → —; hovered → bg #22BB34 (getColors(mode).success.main) · text #212121 (getColors(mode).text.primary); focused → bg #22BB34 (getColors(mode).success.main) · text #212121 (getColors(mode).text.primary)

**A11y:** min target 44 · keys: Space=toggles

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Fab

A floating circular button for the screen's single most important action. **Use when:** One dominant creation action floats above content. **Don't:** Jedi tools rarely need it — prefer a normal Button in the toolbar.

`import { Fab } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Extended | Large* | bg #196AE5 (getColors(mode).primary.main) | h 48 · minW 95 · r 64 · gap 10 |
| Extended | Medium | bg #196AE5 (getColors(mode).primary.main) | h 40 · minW 91 · r 64 · gap 10 |
| Extended | Small | bg #196AE5 (getColors(mode).primary.main) | h 34 · minW 75 · r 64 · gap 10 |
| Round* | Large* | bg #196AE5 (getColors(mode).primary.main) | h 56 · minW 56 · r 64 · gap 10 |
| Round* | Medium | bg #196AE5 (getColors(mode).primary.main) | h 48 · minW 48 · r 64 · gap 10 |
| Round* | Small | bg #196AE5 (getColors(mode).primary.main) | h 40 · minW 40 · r 64 · gap 10 |

**States:** Extended:hovered → bg #0F4089 (getColors(mode).primary.dark); Extended:disabled → bg #212121 (getColors(mode).text.primary); Extended:focused → bg #196AE5 (getColors(mode).primary.main) · accent #FFFFFF; Round*:hovered → bg #0F4089 (getColors(mode).primary.dark); Round*:disabled → bg #212121 (getColors(mode).text.primary); Round*:focused → bg #196AE5 (getColors(mode).primary.main) · accent #FFFFFF

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Extended* = the 'Extended' variant; *Round** = the 'Round*' variant

### IconButton

A button showing only an icon. **Use when:** Space is tight and the icon is unmistakable (edit, delete, more). **Don't:** If the meaning isn't obvious, use a labelled Button.

`import { IconButton } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | — | h 48 · minW 48 |
| default | Small | — | h 24 · minW 24 · gap 10 |
| Outline | Medium* | border #196AE5 | h 48 · minW 48 · bw 1 |
| Outline | Small | border #196AE5 | h 24 · minW 24 · gap 10 · bw 1 |

**States:** default:hovered → bg #212121 (getColors(mode).text.primary); default:disabled → —; default:focused → bg #212121 (getColors(mode).text.primary); Outline:hovered → bg #22BB34 (getColors(mode).success.main) · border #22BB34; Outline:focused → bg #22BB34 (getColors(mode).success.main) · border #22BB34; Outline:disabled → border #212121

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *default* = the 'default' variant; *Outline* = the 'Outline' variant

### Radio

Pick exactly one option from a small visible set. **Use when:** 2–5 mutually exclusive choices. **Don't:** Many options → Select; multi-select → Checkbox.

`import { Radio } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | text #212121 (getColors(mode).text.primary) | h 42 · minW 84 · gap 10 · fs 16 · fw 400 |
| default | Small | text #212121 (getColors(mode).text.primary) | h 38 · minW 80 · gap 10 · fs 16 · fw 400 |

**States:** disabled → —; hovered → bg #22BB34 (getColors(mode).success.main); focused → bg #22BB34 (getColors(mode).success.main)

**A11y:** min target 44 · keys: ArrowUp/ArrowDown=moves selection within the group, Space=selects focused option

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Rating

Star-style score input or display. **Use when:** Capturing or showing a 1–5 quality score. **Don't:** For precise numeric grading use TextField.

`import { Rating } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | — | h 24 · minW 120 |
| default | Small | — | h 18 · minW 90 |
| default | Large | — | h 30 · minW 150 |

**A11y:** min target 44

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### SpeedDial

A FAB that fans out into several actions. **Use when:** Rarely — several related floating creation actions. **Don't:** Prefer a toolbar of Buttons in admin tools.

`import { SpeedDial } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #196AE5 (getColors(mode).primary.main) · accent #FFFFFF | h 280 · minW 140 · gap 16 |

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Switch

Instant on/off toggle. **Use when:** A setting applies immediately. **Don't:** If it applies on submit, use Checkbox.

`import { Switch } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Small | bg #000000 · text #212121 (getColors(mode).text.primary) · accent #FAFAFA | h 24 · minW 82 · fs 16 · fw 400 |
| default | Medium* | bg #000000 · text #212121 (getColors(mode).text.primary) · accent #FAFAFA | h 38 · minW 100 · fs 16 · fw 400 |

**States:** disabled → bg #212121 (getColors(mode).text.primary) · accent #FFFFFF; hovered → bg #22BB34 (getColors(mode).success.main); focused → bg #22BB34 (getColors(mode).success.main)

**A11y:** min target 44 · keys: Space=toggles · contrast: default/Small: #212121 on #000000 = 1.3:1 (FAILS AA for body text) | default/Medium*: #212121 on #000000 = 1.3:1 (FAILS AA for body text)

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### ToggleButton

A button that stays pressed to show an active mode. **Use when:** Switching view modes or filters that stay on. **Don't:** One-off actions → Button.

`import { ToggleButton } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Large | bg #FFFFFF | h 56 · minW 56 |
| default | Medium* | bg #FFFFFF | h 48 · minW 48 |
| default | Small | bg #FFFFFF | h 40 · minW 40 |

**A11y:** min target 44 · keys: Space=toggles

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

## Navigation

### BottomNavigation

Bottom bar for switching app sections. **Use when:** Rare in Jedi — only for mobile-style internal tools. **Don't:** Desktop admin → Drawer or Tabs.

`import { BottomNavigation } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF | h 56 · minW 500 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### BottomNavigationAction

A single item in BottomNavigation. **Use when:** Defining one destination. **Don't:** Only inside BottomNavigation.

`import { BottomNavigationAction } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #196AE5 (getColors(mode).primary.main) | h 54 · minW 52 · fs 14 · fw 400 |

**States:** disabled → —

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Breadcrumbs

A trail showing where you are, with links back up. **Use when:** Deep hierarchies — org → program → batch → learner. **Don't:** Flat navigation doesn't need it.

`import { Breadcrumbs } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #212121 (getColors(mode).text.primary) | h 24 · minW 211 · fs 16 · fw 400 |

**A11y:** keys: Enter=follows the link

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Drawer

A side panel holding the app's navigation. **Use when:** Primary navigation for admin dashboards. **Don't:** For transient options use Menu.

`import { Drawer } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · border #212121 | h 1024 · minW 320 · bw 1 |

**A11y:** keys: Escape=closes, Tab=focus is trapped inside while open

**Responsive:** Permanent above lg; collapses to temporary overlay below.

**Motion:** enter 250ms ease-out / exit 200ms ease-in

### Link

Inline text that navigates. **Use when:** Moving to another page or record. **Don't:** For actions use Button.

`import { Link } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #196AE5 (getColors(mode).primary.main) · border #196AE5 | h 24 · minW 31 · bw 1 · fs 16 · fw 400 |

**A11y:** min target 44 · keys: Enter=follows the link

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Menu

A floating list of actions opened from a trigger. **Use when:** Several row-level or contextual actions. **Don't:** Primary navigation → Drawer/Tabs.

`import { Menu } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · accent #212121 | h 304 · minW 129 · r 4 |

**A11y:** keys: Enter=opens / selects focused option, ArrowUp/ArrowDown=moves through options, Escape=closes

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Motion:** enter 150ms ease-out / exit 100ms ease-in

### Pagination

Controls for moving through pages of records. **Use when:** Tables/lists too long for one page. **Don't:** Short lists don't need it.

`import { Pagination } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Outlined | Medium* | — | h 32 · minW 348 · gap 6 |
| Outlined | Small | — | h 26 · minW 294 · gap 6 |
| Outlined | Large | — | h 40 · minW 420 · gap 6 |
| Text* | Small | — | h 26 · minW 294 · gap 6 |
| Text* | Large | — | h 40 · minW 420 · gap 6 |
| Text* | Medium* | — | h 32 · minW 348 · gap 6 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Outlined* = the 'Outlined' variant; *Text** = the 'Text*' variant

### Stepper

Shows progress through sequential steps. **Use when:** Multi-step flows — setup, imports, wizards. **Don't:** Single-step forms don't need it.

`import { Stepper } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #196AE5 (getColors(mode).primary.main) · text #212121 (getColors(mode).text.primary) · accent #BDBDBD | h 24 · minW 852 · gap 8 · fs 14 · fw 500 |

**A11y:** contrast: default: #212121 on #196AE5 = 3.2:1 (FAILS AA for body text)

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Tabs

A row of labels switching between peer views. **Use when:** Detail pages with grouped sections. **Don't:** Top-level app areas → Drawer.

`import { Tabs } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 48 · minW 480 |

**A11y:** min target 44 · keys: ArrowLeft/ArrowRight=switches tab, Home/End=first / last tab

**Responsive:** Scrollable when exceeding container width.

## Data Display

### Avatar

Circular image/initials for a person. **Use when:** Identifying learners, faculty, staff. **Don't:** Counts → Badge.

`import { Avatar } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Circular* | 40px* | — | h 40 · minW 40 · r 64 |
| Circular* | 32px | bg #BDBDBD (getColors(mode).extended.grey.400) | h 32 · minW 32 · r 64 · gap 10 |
| Rounded | 40px* | — | h 40 · minW 40 · r 4 |
| Rounded | 32px | bg #BDBDBD (getColors(mode).extended.grey.400) | h 32 · minW 32 · r 4 · gap 10 |
| Square | 40px* | — | h 40 · minW 40 |
| Square | 32px | bg #BDBDBD (getColors(mode).extended.grey.400) | h 32 · minW 32 · gap 10 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Circular** = the 'Circular*' variant; *Rounded* = the 'Rounded' variant; *Square* = the 'Square' variant

### AvatarGroup

Overlapping avatars with overflow count. **Use when:** Several people on one item. **Don't:** Single person → Avatar.

`import { AvatarGroup } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Circular* | — | bg #BDBDBD (getColors(mode).extended.grey.400) · border #FFFFFF | h 44 · minW 138 · bw 2 |
| Rounded | — | bg #BDBDBD (getColors(mode).extended.grey.400) · border #FFFFFF | h 44 · minW 138 · bw 2 |
| Square | — | bg #BDBDBD (getColors(mode).extended.grey.400) · border #FFFFFF | h 44 · minW 138 · bw 2 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Circular** = the 'Circular*' variant; *Rounded* = the 'Rounded' variant; *Square* = the 'Square' variant

### Badge

A small count/dot pinned to another element. **Use when:** Unread counts, status dots on icons. **Don't:** Standalone labels → Chip.

`import { Badge } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Standard* | — | bg #196AE5 (getColors(mode).primary.main) · text #FFFFFF | h 20 · minW 19 · r 64 · fs 12 · fw 500 |
| Dot | — | bg #196AE5 (getColors(mode).primary.main) | h 8 · minW 8 · gap 10 |

**A11y:** contrast: Standard*: #FFFFFF on #196AE5 = 5:1

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Standard** = the 'Standard*' variant; *Dot* = the 'Dot' variant

### Chip

A compact pill for a tag, filter, or status. **Use when:** Filters, statuses, small removable selections. **Don't:** Primary actions → Button.

`import { Chip } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Filled | Medium* | bg #212121 (getColors(mode).text.primary) · text #212121 (getColors(mode).text.primary) · accent #BDBDBD | h 30 · minW 47 · r 100 · fs 13 · fw 400 |
| Filled | Small | bg #212121 (getColors(mode).text.primary) · text #212121 (getColors(mode).text.primary) · accent #BDBDBD | h 22 · minW 47 · r 100 · fs 13 · fw 400 |
| Outlined | Medium* | bg #BDBDBD (getColors(mode).extended.grey.400) · text #212121 (getColors(mode).text.primary) · border #212121 | h 30 · minW 47 · r 100 · bw 1 · fs 13 · fw 400 |
| Outlined | Small | bg #BDBDBD (getColors(mode).extended.grey.400) · text #212121 (getColors(mode).text.primary) · border #212121 | h 22 · minW 47 · r 100 · bw 1 · fs 13 · fw 400 |

**States:** Filled:hovered → bg #00880F (getColors(mode).success.dark) · text #FFFFFF; Filled:focused → bg #00880F (getColors(mode).success.dark) · text #FFFFFF; Filled:disabled → bg #22BB34 (getColors(mode).success.main) · text #FFFFFF · accent #00880F; Outlined:hovered → bg #22BB34 (getColors(mode).success.main) · text #22BB34 (getColors(mode).success.main) · border #22BB34 · accent #00880F; Outlined:focused → bg #22BB34 (getColors(mode).success.main) · text #22BB34 (getColors(mode).success.main) · border #22BB34 · accent #00880F; Outlined:disabled → bg #00880F (getColors(mode).success.dark) · text #22BB34 (getColors(mode).success.main) · border #22BB34

**A11y:** min target 44 · contrast: Filled/Medium*: #212121 on #212121 = 1:1 (FAILS AA for body text) | Filled/Small: #212121 on #212121 = 1:1 (FAILS AA for body text) | Outlined/Medium*: #212121 on #BDBDBD = 8.6:1 | Outlined/Small: #212121 on #BDBDBD = 8.6:1

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Filled* = solid, higher emphasis; *Outlined* = bordered, lower emphasis

### DataGrid

A full-featured data table (sort, filter, paginate). **Use when:** The main workhorse for admin record management. **Don't:** A handful of rows → Table.

`import { DataGrid } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · accent #212121 | h 364 · minW 414 |

**Responsive:** Horizontal scroll with pinned first column below lg.

### DataGridCell

A single DataGrid cell. **Use when:** One field of a record. **Don't:** Only inside DataGrid.

`import { DataGridCell } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 52 · minW 160 |

**States:** focused → border #196AE5; active → bg #FFFFFF · border #196AE5

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### DataGridHeader

The header row of DataGrid. **Use when:** Column titles + sort controls. **Don't:** Only inside DataGrid.

`import { DataGridHeader } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 56 · minW 160 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### DataGridRow

A single DataGrid row. **Use when:** One record. **Don't:** Only inside DataGrid.

`import { DataGridRow } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Cell | — | bg #FFFFFF | — |

**States:** Cell:resting → bg #FFFFFF; Cell:hover → bg #212121 (getColors(mode).text.primary); Cell:selected → bg #196AE5 (getColors(mode).primary.main); Header:resting → bg #FFFFFF; Header:hover → bg #FFFFFF; Header:selected → bg #FFFFFF

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Divider

A thin separating line. **Use when:** Separating groups in lists/menus. **Don't:** Whitespace often does it better.

`import { Divider } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Horizontal | — | border #212121 | h 1 · minW 120 · bw 1 |
| Vertical | — | border #212121 | h 120 · minW 1 · bw 1 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Horizontal* = separates stacked content; *Vertical* = separates inline content

### Table

Rows and columns of data. **Use when:** Structured records with a few columns. **Don't:** Sorting/filtering/virtualisation → DataGrid.

`import { Table } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · accent #212121 | h 364 · minW 600 |

**A11y:** min target 44

**Responsive:** Horizontal scroll below lg; never reflow columns silently.

### Timeline

Events in time order. **Use when:** Activity histories, audit trails. **Don't:** Non-chronological lists → List.

`import { Timeline } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Filled | — | bg #FFFFFF | h 175 · minW 200 |
| Outlined | — | bg #FFFFFF | h 175 · minW 200 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Filled* = the 'Filled' variant; *Outlined* = the 'Outlined' variant

### Tooltip

A small hover/focus label explaining a control. **Use when:** Icon-only buttons and truncated text. **Don't:** Essential info belongs in the UI itself.

`import { Tooltip } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #616161 (getColors(mode).extended.grey.700) · text #FFFFFF | — |

**Dark mode:** default → bg #616161 (getColors(mode).extended.grey.700) · text #FFFFFF

**A11y:** keys: Focus=shows the tooltip, Escape=dismisses

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Motion:** enter 100ms ease-out / exit 75ms ease-in

### TreeView

A collapsible hierarchy. **Use when:** Org structures, nested categories. **Don't:** Flat data → List.

`import { TreeView } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #196AE5 (getColors(mode).primary.main) | h 216 · minW 400 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

## Feedback

### Alert

An inline status banner. **Use when:** Success/info/warning/error messages in context. **Don't:** Blocking decisions → Dialog; transient → Snackbar.

`import { Alert } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Filled | — | bg #FF3333 (getColors(mode).error.main) | h 76 · minW 320 · gap 10 |
| Outlined | — | border #FF3333 | h 76 · minW 320 · gap 10 · bw 1 |
| Standard | — | bg #FFEBEB (getColors(mode).error.shades.190p) | h 76 · minW 320 · gap 10 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Variant meaning:** *Filled* = solid background, highest emphasis; *Outlined* = bordered, medium emphasis; *Standard* = tinted, lowest emphasis

### Dialog

A modal window over the screen. **Use when:** Focused tasks and confirmations. **Don't:** Non-blocking info → Alert/Snackbar.

`import { Dialog } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF | h 189 · minW 600 · r 4 |

**A11y:** keys: Escape=closes, Tab=focus is trapped inside while open

**Responsive:** Centered at all sizes; max-width constrained, never full-screen.

**Motion:** enter 250ms ease-out / exit 200ms ease-in

### Skeleton

A grey placeholder shown while content loads. **Use when:** Any async content slot. **Don't:** Instant content doesn't need it.

`import { Skeleton } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #212121 (getColors(mode).text.primary) | h 40 · minW 40 · r 100 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Snackbar

A brief auto-dismissing message. **Use when:** Quiet confirmations — Saved, Copied. **Don't:** Must-acknowledge → Dialog.

`import { Snackbar } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #212121 (getColors(mode).text.primary) · text #FFFFFF | h 48 · minW 212 · r 4 · fs 14 · fw 400 |

**A11y:** contrast: default: #FFFFFF on #212121 = 16.1:1

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Motion:** enter 200ms ease-out / exit 150ms ease-in

## Surfaces

### Accordion

Expand/collapse content section. **Use when:** Long settings or FAQ-style content. **Don't:** Don't hide content everyone always needs.

`import { Accordion } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · border #212121 | h 49 · minW 600 · bw 1 |

**A11y:** keys: Enter=toggles section, Space=toggles section

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

**Motion:** enter 200ms ease-out / exit 200ms ease-in

### AccordionSummary

The always-visible header row of an Accordion. **Use when:** Defining the accordion's clickable header. **Don't:** Only inside Accordion.

`import { AccordionSummary } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 48 · minW 600 |

**States:** disabled → bg #FFFFFF · accent #212121

**A11y:** keys: Enter=toggles section, Space=toggles section

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### AppBar

The bar across the top of the app. **Use when:** Global title, search, and account actions. **Don't:** Per-page section headers are plain headings.

`import { AppBar } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Simple | — | bg #196AE5 (getColors(mode).primary.main) | h 64 · minW 600 · gap 16 |
| W. Search And Menu | — | bg #196AE5 (getColors(mode).primary.main) · accent #FFFFFF | h 64 · minW 600 · gap 16 |
| W. Search | — | bg #196AE5 (getColors(mode).primary.main) · accent #FFFFFF | h 64 · minW 600 · gap 16 |
| Dense | — | bg #196AE5 (getColors(mode).primary.main) | h 48 · minW 600 · gap 16 |
| Bottom App Bar | — | bg #196AE5 (getColors(mode).primary.main) · accent #FF9800 | h 56 · minW 600 |
| Prominent | — | bg #196AE5 (getColors(mode).primary.main) | h 128 · minW 600 |

**Responsive:** Full-width; overflow actions collapse into Menu.

**Variant meaning:** *Simple* = the 'Simple' variant; *W. Search And Menu* = the 'W. Search And Menu' variant; *W. Search* = the 'W. Search' variant; *Dense* = the 'Dense' variant; *Bottom App Bar* = the 'Bottom App Bar' variant; *Prominent* = the 'Prominent' variant

### Card

A contained surface grouping related content. **Use when:** Summarising an entity — learner, program, metric. **Don't:** Dense tabular data → Table/DataGrid.

`import { Card } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF | h 116 · minW 600 · r 4 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### CardHeader

The title row of a Card. **Use when:** Naming what a card shows. **Don't:** Only inside Card.

`import { CardHeader } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #212121 (getColors(mode).text.primary) | h 76 · minW 320 · fs 24 · fw 400 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

### Paper

A flat surface container. **Use when:** Grouping content with a subtle boundary. **Don't:** Prefer Card when there's a header/actions.

`import { Paper } from "@gl/jedi"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF | h 100 · minW 100 · r 4 · gap 8 |

**Responsive:** Desktop-first (min supported 1024px). Fixed px metrics; layout containers handle scaling.

---

**System anti-patterns (never generate):** importing from @mui/material directly instead of @gl/jedi; raw hex instead of getColors(mode) where a token exists; elevated cards (Jedi is flat & outlined).

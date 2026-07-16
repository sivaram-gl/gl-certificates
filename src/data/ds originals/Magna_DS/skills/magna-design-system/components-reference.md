# magna — Component Reference (canonical values)

> **For AI agents: these values are canonical.** When generating magna UI, use the exact tokens and metrics below — never invent colors, heights, radii or padding. Prefer the token name where given; the hex is the resolved light-mode value. All metrics in dp.

## Inputs

### Button

A clickable control that triggers an action. **Use when:** The user needs to do something — submit, continue, save, open. **Don't:** For navigation between pages use a Link; for a single icon-only action use IconButton.

`import { Button } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Contained | sm | bg #196AE5 ($Colors.Brand.500) · text #FFFFFF | h 24 · minW 83 · r 8 · gap 4 · fs 12 · fw 500 |
| Contained | md | bg #1F41FF · text #FFFFFF | h 32 · minW 91 · r 8 · gap 8 · fs 12 · fw 500 |
| Contained | lg | bg #1F41FF · text #FFFFFF | h 40 · minW 107 · r 8 · gap 8 · fs 12 · fw 500 |
| Contained | xl | bg #1F41FF · text #FFFFFF | h 48 · minW 123 · r 8 · gap 8 · fs 16 · fw 500 |
| Tonal | sm | bg #1F41FF · text #FFFFFF | h 24 · minW 83 · r 8 · gap 4 · fs 12 · fw 500 |
| Tonal | md | bg #1F41FF · text #FFFFFF | h 32 · minW 91 · r 8 · gap 8 · fs 14 · fw 500 |
| Tonal | lg | bg #1F41FF · text #FFFFFF | h 40 · minW 107 · r 8 · gap 8 · fs 16 · fw 500 |
| Tonal | xl | bg #1F41FF · text #FFFFFF | h 48 · minW 123 · r 8 · gap 8 · fs 16 · fw 500 |
| Outlined | sm | text #000D60 | h 24 · minW 83 · r 8 · gap 4 · fs 12 · fw 500 |
| Outlined | md | text #000D60 | h 32 · minW 91 · r 8 · gap 8 · fs 14 · fw 500 |
| Outlined | lg | text #000D60 | h 40 · minW 107 · r 8 · gap 8 · fs 16 · fw 500 |
| Outlined | xl | text #000D60 | h 48 · minW 123 · r 8 · gap 8 · fs 16 · fw 500 |
| Elevated | sm | text #1F41FF | h 24 · minW 83 · r 8 · gap 4 · fs 12 · fw 500 |
| Elevated | md | text #1F41FF | h 32 · minW 91 · r 8 · gap 8 · fs 14 · fw 500 |
| Elevated | lg | text #1F41FF | h 40 · minW 107 · r 8 · gap 8 · fs 16 · fw 500 |
| Elevated | xl | text #1F41FF | h 48 · minW 123 · r 8 · gap 8 · fs 16 · fw 500 |
| Text | sm | text #1F41FF | h 24 · minW 83 · r 8 · gap 4 · fs 12 · fw 500 |
| Text | md | text #1F41FF | h 32 · minW 91 · r 8 · gap 8 · fs 14 · fw 500 |
| Text | lg | text #1F41FF | h 40 · minW 107 · r 8 · gap 8 · fs 16 · fw 500 |
| Text | xl | text #1F41FF | h 48 · minW 123 · r 8 · gap 8 · fs 16 · fw 500 |

**States:** Contained:hovered → bg #1F41FF · text #FFFFFF; Contained:pressed → bg #1F41FF · text #FFFFFF; Contained:disabled → bg #1A1B1E ($on-surface) · text #1A1B1E ($on-surface); Tonal:disabled → bg #1A1B1E ($on-surface) · text #1A1B1E ($on-surface); Tonal:hovered → bg #1F41FF · text #FFFFFF; Tonal:pressed → bg #1F41FF · text #FFFFFF; Outlined:disabled → bg #1A1B1E ($on-surface) · text #1A1B1E ($on-surface); Outlined:hovered → bg #000D60 · text #000D60; Outlined:pressed → bg #000D60 · text #000D60; Elevated:disabled → bg #1A1B1E ($on-surface) · text #1A1B1E ($on-surface); Elevated:hovered → bg #1F41FF · text #1F41FF; Elevated:pressed → bg #000D60 · text #1F41FF; Text:disabled → text #1A1B1E ($on-surface); Text:hovered → bg #1F41FF · text #1F41FF; Text:pressed → bg #1F41FF · text #1F41FF

**Dark mode:** Contained → bg #1F41FF · text #FFFFFF; Tonal → bg #DFE0FF · text #000D60; Outlined → text #1F41FF · border #777680; Elevated → bg #F4F3F7 ($surface-container-high) · text #1F41FF; Text → text #1F41FF

**A11y:** min target 48 · keys: Enter=activates, Space=activates · contrast: Contained/sm: #FFFFFF on #196AE5 = 5:1 | Contained/md: #FFFFFF on #1F41FF = 6.4:1 | Contained/lg: #FFFFFF on #1F41FF = 6.4:1 | Contained/xl: #FFFFFF on #1F41FF = 6.4:1 | Tonal/sm: #FFFFFF on #1F41FF = 6.4:1 | Tonal/md: #FFFFFF on #1F41FF = 6.4:1 | Tonal/lg: #FFFFFF on #1F41FF = 6.4:1 | Tonal/xl: #FFFFFF on #1F41FF = 6.4:1

**Responsive:** May go full-width inside stacked mobile forms; otherwise hugs content. Never shrink below 48dp target.

**Variant meaning:** *Contained* = the main, highest-emphasis action on the screen; *Tonal* = a slightly softer primary action; *Outlined* = a secondary action; *Elevated* = a raised secondary action that needs a little lift; *Text* = low-emphasis action, e.g. 'Cancel'; *Neutral* = a quiet, neutral action

### Checkbox

Lets the user turn one or several options on or off. **Use when:** Multiple options can be selected at once, or a single yes/no toggle in a form. **Don't:** If only one option from a set may be chosen, use Radio. For an instant on/off setting, use Switch.

`import { Checkbox } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | md | — | h 40 · minW 40 · gap 10 |
| default | sm | text #212121 ($Other.Outlined.Border.(23p)) | h 36 · minW 77 · gap 10 · fs 16 · fw 400 |

**States:** hovered → bg #196AE5 ($Colors.Brand.500); focused → bg #196AE5 ($Colors.Brand.500)

**Dark mode:** default → —

**A11y:** min target 48 · keys: Space=toggles

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### IconButton

A button showing only an icon, no text label. **Use when:** Space is tight and the icon is universally understood (close, search, more). **Don't:** If the meaning isn't obvious from the icon alone, use a normal Button with a label.

`import { IconButton } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Standard | xl | — | h 48 · minW 48 |
| Standard | lg | — | h 40 · minW 40 |
| Standard | md | — | h 32 · minW 32 |
| Standard | xs | — | h 16 · minW 16 |
| Standard | sm | — | h 24 · minW 24 |
| Tinted | sm | — | h 24 · minW 24 |
| Tinted | md | — | h 32 · minW 32 |
| Tinted | lg | — | h 40 · minW 40 |
| Tinted | xl | — | h 48 · minW 48 |
| Tinted | xs | — | h 16 · minW 16 |
| Outlined | sm | — | h 24 · minW 24 |
| Outlined | md | — | h 32 · minW 32 |
| Outlined | lg | — | h 40 · minW 40 |
| Outlined | xl | — | h 48 · minW 48 |
| Outlined | xs | — | h 16 · minW 16 |
| Elevated | sm | — | h 24 · minW 24 |
| Elevated | md | — | h 32 · minW 32 |
| Elevated | lg | — | h 40 · minW 40 |
| Elevated | xl | — | h 48 · minW 48 |
| Elevated | xs | — | h 16 · minW 16 |
| Tonal | sm | — | h 24 · minW 24 |
| Tonal | md | — | h 32 · minW 32 |
| Tonal | lg | — | h 40 · minW 40 |
| Tonal | xl | — | h 48 · minW 48 |
| Tonal | xs | — | h 16 · minW 16 |

**States:** Standard:hovered → —; Standard:pressed → —; Standard:disabled → —; Tinted:hovered → —; Tinted:pressed → —; Tinted:disabled → —; Outlined:hovered → —; Outlined:pressed → —; Outlined:disabled → —; Elevated:hovered → —; Elevated:pressed → —; Elevated:disabled → —; Tonal:hovered → —; Tonal:pressed → —; Tonal:disabled → —

**Dark mode:** Standard → —; Tinted → —; Outlined → —; Elevated → —; Tonal → —

**A11y:** min target 48 · keys: Enter=activates, Space=activates

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *default* = the 'default' variant; *Solid* = the 'Solid' variant; *outlined* = the 'outlined' variant; *Disabled* = the 'Disabled' variant; *Hover* = the 'Hover' variant; *Outlined* = the 'Outlined' variant; *Unstyled* = the 'Unstyled' variant; *Standard* = the 'Standard' variant; *Tinted* = the 'Tinted' variant; *Elevated* = the 'Elevated' variant; *Tonal* = the 'Tonal' variant

### Radio

Lets the user pick exactly one option from a small set. **Use when:** Two to about five mutually exclusive choices are shown together. **Don't:** For many options use Select; for multiple selections use Checkbox.

`import { Radio } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium | — | h 42 · minW 42 · gap 10 |
| default | Small | text #212121 ($Other.Outlined.Border.(23p)) | h 38 · minW 79 · gap 10 · fs 16 · fw 400 |

**States:** disabled → —; hovered → bg #196AE5 ($Colors.Brand.500); focused → bg #196AE5 ($Colors.Brand.500)

**Dark mode:** default → —

**A11y:** min target 48 · keys: ArrowUp/ArrowDown=moves selection within the group, Space=selects focused option

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### SegmentedControl

A row of connected buttons for switching between a few views or options. **Use when:** Two to four related, mutually exclusive choices, like a view switcher. **Don't:** For more options use Tabs or Select.

`import { SegmentedControl } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #1D1B20 · border #757680 | h 32 · minW 125 · r 8 · gap 8 · bw 1 · fs 14 · fw 500 |

**States:** disabled → text #1A1B1E ($on-surface) · border #45464F; dragged → bg #FAF9FD ($surface) · text #1A1B1E ($on-surface) · border #757680 · accent #45464F; pressed → bg #FAF9FD ($surface) · text #1D1B20; hovered → bg #FAF9FD ($surface) · text #1D1B20 · border #757680; focused → bg #FAF9FD ($surface) · text #1D1B20 · border #757680 · accent #45464F

**Dark mode:** default → text #1A1B1E ($on-surface) · border #757680

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Select

A dropdown for choosing one option from a list. **Use when:** There are too many options to show as radios, or space is limited. **Don't:** For just a few visible options, Radio or SegmentedControl reads better.

`import { Select } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | md | bg #FFFFFF · text #212121 ($Other.Outlined.Border.(23p)) · border #212121 | h 76 · minW 343 · r 4 · bw 1 · fs 10 · fw 400 |
| default | sm | bg #FFFFFF · text #212121 ($Other.Outlined.Border.(23p)) · border #212121 | h 60 · minW 343 · r 4 · bw 1 · fs 10 · fw 400 |

**States:** hover → bg #FFFFFF · text #212121 ($Other.Outlined.Border.(23p)) · border #196AE5; focused → text #212121 ($Other.Outlined.Border.(23p)) · border #196AE5; entered → bg #FFFFFF · text #212121 ($Other.Outlined.Border.(23p)) · border #212121 · accent #1D4ED8; error → bg #FFFFFF · text #D10B25 ($Error.Dark) · border #DC2626 · accent #1D4ED8; disabled → bg #FFFFFF · text #212121 ($Other.Outlined.Border.(23p)) · border #212121 · accent #1D4ED8

**Dark mode:** default → bg #121212 · text #D0D5DD · border #FFFFFF

**A11y:** min target 48 · keys: Enter=opens / selects focused option, ArrowUp/ArrowDown=moves through options, Escape=closes · contrast: default/md: #212121 on #FFFFFF = 16.1:1 | default/sm: #212121 on #FFFFFF = 16.1:1

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Slider

Lets the user pick a value along a range by dragging. **Use when:** An approximate value within a range — volume, brightness, price filter. **Don't:** When an exact number matters, use a TextField.

`import { Slider } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Continuous | Small | bg #196AE5 ($Colors.Brand.500) | h 42 · minW 146 |
| Continuous | Medium* | bg #196AE5 ($Colors.Brand.500) | h 44 · minW 146 |
| Discrete | Small | bg #196AE5 ($Colors.Brand.500) | h 62 · minW 146 |
| Discrete | Medium* | bg #196AE5 ($Colors.Brand.500) | h 64 · minW 146 |
| Range | Small | bg #196AE5 ($Colors.Brand.500) | h 62 · minW 146 |
| Range | Medium* | bg #196AE5 ($Colors.Brand.500) | h 64 · minW 146 |

**States:** Continuous:hover → bg #FF9800 ($Warning.Shades.hover); Continuous:disabled → bg #BDBDBD; Discrete:hover → bg #FF9800 ($Warning.Shades.hover); Discrete:disabled → bg #BDBDBD; Range:hover → bg #FF9800 ($Warning.Shades.hover); Range:disabled → bg #BDBDBD

**Dark mode:** Continuous → bg #FFCC80; Discrete → bg #FFCC80; Range → bg #FFCC80

**A11y:** min target 48 · keys: ArrowLeft/ArrowRight=adjusts value, Home/End=min / max

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Continuous* = the 'Continuous' variant; *Discrete* = the 'Discrete' variant; *Range* = the 'Range' variant

### Switch

An instant on/off toggle. **Use when:** A setting takes effect immediately, with no save step. **Don't:** If the choice only applies after submitting a form, use a Checkbox.

`import { Switch } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #E7E0EC · border #79747E · accent #79747E | h 32 · minW 52 · bw 2 |

**States:** disabled → bg #E7E0EC · border #1D1B20 · accent #1D1B20; pressed → bg #E7E0EC · border #79747E · accent #1D1B20; focused → bg #E7E0EC · border #79747E · accent #1D1B20; hovered → bg #E7E0EC · border #79747E · accent #1D1B20

**Dark mode:** default → bg #0054D6 ($primary) · accent #FFFFFF

**A11y:** min target 48 · keys: Space=toggles

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### TextField

An input where the user types text. **Use when:** You need free-form input — name, email, search terms, notes. **Don't:** For choosing from fixed options use Select; for yes/no use Switch or Checkbox.

`import { TextField } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | md | bg #FFFFFF · text #607D8B · border #212121 | h 76 · minW 328 · r 4 · bw 1 · fs 10 · fw 400 |
| default | sm | bg #FFFFFF · text #607D8B · border #212121 | h 60 · minW 328 · r 4 · bw 1 · fs 10 · fw 400 |

**States:** hover → bg #FFFFFF · text #607D8B · border #196AE5; focused → bg #196AE5 ($Colors.Brand.500) · text #607D8B · border #196AE5; entered → bg #FFFFFF · text #607D8B · border #212121 · accent #1D4ED8; error → bg #FFFFFF · text #D10B25 ($Error.Dark) · border #DC2626 · accent #1D4ED8; disabled → bg #FFFFFF · text #607D8B · border #212121 · accent #1D4ED8

**Dark mode:** default → bg #121212 · text #D0D5DD · border #FFFFFF

**A11y:** min target 48 · keys: Escape=clears focus (does not clear value) · contrast: default/md: #607D8B on #FFFFFF = 4.4:1 (FAILS AA for body text) | default/sm: #607D8B on #FFFFFF = 4.4:1 (FAILS AA for body text)

**Responsive:** Stretches to container width; label and helper text wrap.

## Navigation

### BottomNavigation

The bar at the bottom of the app for switching between top-level sections. **Use when:** The app has three to five primary destinations. **Don't:** For secondary navigation inside a section use Tabs.

`import { BottomNavigation } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 56 · minW 360 |

**Dark mode:** default → bg #233441

**Responsive:** Phone-width pattern; replace with navigation rail/drawer above md (840dp).

### BottomNavigationAction

A single item (icon + label) inside the bottom navigation bar. **Use when:** Defining one destination within BottomNavigation. **Don't:** Don't use on its own — it only belongs inside BottomNavigation.

`import { BottomNavigationAction } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 56 · minW 52 |

**States:** disabled → —; focused → —

**Dark mode:** default → —

**A11y:** min target 48 · keys: Enter=activates, Space=activates

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Breadcrumbs

A trail showing where the user is in a hierarchy, with links back up. **Use when:** The user is deep in nested pages and may want to step back up levels. **Don't:** For flat navigation with no hierarchy, breadcrumbs add noise — skip them.

`import { Breadcrumbs } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | text #212121 ($Other.Outlined.Border.(23p)) | h 24 · minW 137 · fs 16 · fw 400 |

**Dark mode:** default → text #FFFFFF

**A11y:** keys: Enter=follows the link

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Menu

A floating list of actions or options that opens from a trigger. **Use when:** You need to offer several actions without taking up permanent space. **Don't:** For primary navigation use Tabs or BottomNavigation, not a menu.

`import { Menu } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · accent #212121 | h 336 · minW 128 · r 8 |

**Dark mode:** default → bg #121212 · accent #FFFFFF

**A11y:** keys: Enter=opens / selects focused option, ArrowUp/ArrowDown=moves through options, Escape=closes

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Motion:** enter 150ms ease-out / exit 100ms ease-in

### MenuItem

A single row inside a Menu. **Use when:** Defining one action or option within a Menu. **Don't:** Only belongs inside a Menu.

`import { MenuItem } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 40 · minW 220 · r 8 · gap 16 |

**States:** hovered → bg #212121 ($Other.Outlined.Border.(23p)); selected → bg #196AE5 ($Colors.Brand.500); disabled → —

**Dark mode:** default → —

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Tabs

A row of labels for switching between related views in the same context. **Use when:** Content is grouped into a few peer sections the user flips between. **Don't:** For switching top-level app areas use BottomNavigation.

`import { Tabs } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 48 · minW 360 |

**A11y:** min target 48 · keys: ArrowLeft/ArrowRight=switches tab, Home/End=first / last tab

**Responsive:** Scrollable when tabs exceed the viewport width.

### TopAppBar

The bar across the top of a screen — title, back button, and actions. **Use when:** Every screen that needs a title, a way back, or top-level actions. **Don't:** For bottom-of-screen section switching use BottomNavigation.

`import { TopAppBar } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Reponsive | Mobile | bg #EDF1FB · border #000000 | h 64 · minW 360 · gap 152 · bw 1 |
| Title | Mobile | bg #FFFFFF · border #000000 | h 64 · minW 360 · gap 16 · bw 1 |
| Activities | Mobile | border #000000 | h 160 · minW 360 · gap 8 · bw 1 |
| Modal Header | Mobile | bg #FFFFFF · border #000000 | h 64 · minW 360 · gap 16 · bw 1 |
| With2Icons | Mobile | bg #FFFFFF · border #000000 | h 64 · minW 360 · gap 16 · bw 1 |
| Home | Tab | bg #E9E7EC ($surface-container-low) · border #C5C6D0 | h 64 · minW 728 · gap 152 |
| Home | Mobile | bg #FFFFFF · border #757680 | h 64 · minW 360 · gap 152 · bw 1 |
| With3Icons | Mobile | bg #E9E7EC ($surface-container-low) · border #000000 | h 64 · minW 360 · gap 16 · bw 1 |
| OldNavSupport | Desktop | bg #FFFFFF · border #757680 | h 64 · minW 1440 · gap 152 |

**Dark mode:** Home → bg #1A1C22 · border #000000; Title → bg #FFFFFF; Modal Header → bg #233441; Activities → bg #FFFFFF · border #000000 · accent #F4F3F7; With2Icons → bg #0D0E11 ($surface-container-lowest); With3Icons → bg #292A2D ($surface-container-high); OldNavSupport → bg #F4F3F7 ($surface-container-high) · border #757680

**Responsive:** Full-width at all sizes; actions collapse into the Menu on narrow widths.

**Variant meaning:** *Title* = the 'Title' variant; *Home* = the 'Home' variant; *Switch* = the 'Switch' variant; *Model Header* = the 'Model Header' variant; *Reponsive* = the 'Reponsive' variant; *Activities* = the 'Activities' variant; *Modal Header* = the 'Modal Header' variant; *With2Icons* = the 'With2Icons' variant; *With3Icons* = the 'With3Icons' variant; *OldNavSupport* = the 'OldNavSupport' variant

## Data Display

### Avatar

A small circular image or initials representing a person or entity. **Use when:** Showing who someone is — profile, comment author, list row. **Don't:** For a count of notifications use Badge.

`import { Avatar } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Circular* | 40px* | bg #BDBDBD | h 40 · minW 40 · r 64 · gap 10 |
| Circular* | 32px | bg #BDBDBD | h 32 · minW 32 · r 64 · gap 10 |
| Rounded | 40px* | bg #BDBDBD | h 40 · minW 40 · r 4 · gap 10 |
| Rounded | 32px | bg #BDBDBD | h 32 · minW 32 · r 4 · gap 10 |
| Square | 40px* | bg #BDBDBD | h 40 · minW 40 · gap 10 |
| Square | 32px | bg #BDBDBD | h 32 · minW 32 · gap 10 |

**Dark mode:** Circular* → bg #757575 · accent #121212; Rounded → bg #757575 · accent #121212; Square → bg #757575 · accent #121212

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Circular** = the 'Circular*' variant; *Rounded* = the 'Rounded' variant; *Square* = the 'Square' variant

### AvatarGroup

A cluster of overlapping avatars with an overflow count. **Use when:** Several people are associated with one thing and space is limited. **Don't:** For a single person use Avatar.

`import { AvatarGroup } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Circular* | — | bg #BDBDBD · border #FFFFFF | h 44 · minW 138 · bw 2 |
| Rounded | — | bg #BDBDBD · border #FFFFFF | h 44 · minW 138 · bw 2 |
| Square | — | bg #BDBDBD · border #FFFFFF | h 44 · minW 138 · bw 2 |

**Dark mode:** Circular* → bg #757575 · border #FFFFFF; Rounded → bg #757575 · border #FFFFFF; Square → bg #757575 · border #FFFFFF

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Circular** = the 'Circular*' variant; *Rounded* = the 'Rounded' variant; *Square* = the 'Square' variant

### Badge

A small dot or count overlaid on another element. **Use when:** Signalling unread counts or status on an icon or avatar. **Don't:** For a standalone label or tag, use a Chip.

`import { Badge } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #BA1A1A | h 24 · minW 24 |

**Dark mode:** default → bg #BA1A17 ($error)

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Chip

A compact pill for a tag, filter, choice, or small piece of info. **Use when:** Showing filters, selected values, categories, or quick toggleable options. **Don't:** For a primary action use a Button; for status that isn't interactive consider Badge.

`import { Chip } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Outlined | — | text #45464F ($on-surface-variant) · border #757680 | h 32 · minW 66 · r 8 · gap 4 · bw 1 · fs 12 · fw 400 |
| Filled | — | text #45464F ($on-surface-variant) | h 32 · minW 50 · r 8 · gap 4 · fs 12 · fw 400 |

**States:** Outlined:pressed → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant) · border #757680; Outlined:dragged → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant) · border #757680; Outlined:focused → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant) · border #757680; Outlined:hovered → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant) · border #757680; Filled:hovered → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant); Filled:focused → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant); Filled:dragged → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant); Filled:pressed → bg #FAF9FD ($surface) · text #45464F ($on-surface-variant)

**Dark mode:** Outlined → text #45464F ($on-surface-variant) · border #757680; Filled → bg #EFEDF1 ($surface-container) · text #45464F ($on-surface-variant)

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Outlined* = the 'Outlined' variant; *Filled* = the 'Filled' variant

### ListItem

A single row in a list. **Use when:** Showing items in a vertical list — settings, results, options. **Don't:** For dense tabular data with columns, use a Table.

`import { ListItem } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 48 · minW 260 · r 8 |

**States:** hovered → bg #212121 ($Other.Outlined.Border.(23p)); selected → bg #196AE5 ($Colors.Brand.500); disabled → —

**Dark mode:** default → —

**A11y:** min target 48

**Responsive:** Full container width; secondary text truncates with ellipsis on narrow widths.

### ListItemWithAvatar

A list row that leads with an avatar. **Use when:** List entries that represent people or entities with a picture. **Don't:** If there's no person/image, use the plain ListItem.

`import { ListItem } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 56 · minW 260 · r 8 |

**States:** hovered → bg #212121 ($Other.Outlined.Border.(23p)); selected → bg #196AE5 ($Colors.Brand.500); disabled → —

**Dark mode:** default → —

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### ListItemWithCheckbox

A list row with a checkbox for selection. **Use when:** The user can select one or many rows in the list. **Don't:** For single-select rows, use Radio styling instead.

`import { ListItem } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 56 · minW 260 · r 8 |

**States:** hovered → bg #212121 ($Other.Outlined.Border.(23p)); selected → bg #196AE5 ($Colors.Brand.500); disabled → —

**Dark mode:** default → —

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### ListItemWithIcon

A list row that leads with an icon. **Use when:** List entries where an icon signals the type or category. **Don't:** If no icon is needed, use the plain ListItem.

`import { ListItem } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 48 · minW 260 · r 8 |

**States:** hovered → bg #212121 ($Other.Outlined.Border.(23p)); selected → bg #196AE5 ($Colors.Brand.500); disabled → —

**Dark mode:** default → —

**A11y:** min target 48

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### Tooltip

A small label that appears on hover/focus to explain something. **Use when:** An icon or control needs a short clarifying hint. **Don't:** For essential information that must always be visible, put it in the UI, not a tooltip.

`import { Tooltip } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #616161 · text #FFFFFF | h 30 · minW 76 · fs 10 · fw 500 |

**Dark mode:** default → bg #2F3033 ($inverse-surface) · text #F1F0F4

**A11y:** keys: Focus=shows the tooltip, Escape=dismisses · contrast: default: #FFFFFF on #616161 = 6.2:1

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Motion:** enter 100ms ease-out / exit 75ms ease-in

## Feedback

### Alert

An inline banner conveying a status message. **Use when:** Informing the user of success, warning, error, or info in context. **Don't:** For a blocking decision use a Dialog; for a brief transient message use a Toast.

`import { Alert } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Error | — | bg #F5F5F5 | h 76 · minW 320 · gap 10 |
| Warning | — | bg #F5F5F5 | h 76 · minW 320 · gap 10 |
| Info | — | bg #F5F5F5 | h 76 · minW 320 · gap 10 |
| Success* | — | bg #F5F5F5 | h 76 · minW 320 · gap 10 |

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Error* = the 'Error' variant; *Warning* = the 'Warning' variant; *Info* = the 'Info' variant; *Success** = the 'Success*' variant

### AlertDialog

A modal that interrupts to confirm an important or destructive action. **Use when:** The user must confirm or cancel before continuing (e.g. delete). **Don't:** For non-blocking info use an Alert or Toast.

`import { AlertDialog } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Warning | — | bg #FFF8F5 · accent #1F41FF | h 352 · minW 328 · r 16 |
| Success | — | bg #E9FFEB · accent #1F41FF | h 352 · minW 328 · r 16 |
| Error | — | bg #FFF8F7 · accent #1F41FF | h 352 · minW 328 · r 16 |
| Info | — | bg #FFFFFF · accent #1F41FF | h 352 · minW 328 · r 16 |

**Dark mode:** Warning → bg #2D1600 ($extended.warning.color.on-color-container) · border #777680 · accent #1F41FF; Success → bg #00210E · border #777680 · accent #1F41FF; Error → bg #280000 · border #777680 · accent #1F41FF; Info → bg #0D0E11 ($surface-container-lowest) · border #777680 · accent #1F41FF

**A11y:** keys: Escape=closes, Tab=focus is trapped inside while open

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Motion:** enter 250ms ease-out / exit 200ms ease-in

**Variant meaning:** *Warning* = the 'Warning' variant; *Success* = the 'Success' variant; *Error* = the 'Error' variant; *Info* = the 'Info' variant

### BottomSheet

A panel that slides up from the bottom of the screen. **Use when:** Showing options or content without fully leaving the current screen, on mobile. **Don't:** For a centered focused task use a Dialog.

`import { BottomSheet } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Basic | — | bg #F9FAFB · accent #196AE5 | h 356 · minW 360 |
| Styled | — | bg #F9FAFB · accent #196AE5 | h 368 · minW 360 |

**A11y:** keys: Escape=closes, Tab=focus is trapped inside while open

**Responsive:** Mobile-first surface; on wide layouts prefer Dialog or side sheet.

**Motion:** enter 300ms ease-out / exit 250ms ease-in

**Variant meaning:** *Basic* = the 'Basic' variant; *Styled* = the 'Styled' variant

### Dialog

A modal window for focused tasks or content over the current screen. **Use when:** A self-contained task or decision needs the user's full attention. **Don't:** For a quick confirm use AlertDialog; for a panel from the edge use BottomSheet.

`import { Dialog } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF | h 148 · minW 444 · r 16 |

**Dark mode:** default → bg #121212

**A11y:** keys: Escape=closes, Tab=focus is trapped inside while open

**Responsive:** Full-screen below the sm breakpoint (600dp); centered card above.

**Motion:** enter 250ms ease-out / exit 200ms ease-in

### ProgressCircular

A circular spinner showing loading or progress. **Use when:** Indicating an in-progress action in a small space. **Don't:** For step-by-step or measurable progress across width, use LinearProgress.

`import { CircularProgress } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #196AE5 ($Colors.Brand.500) · text #212121 ($Other.Outlined.Border.(23p)) | h 50 · minW 50 · fs 16 · fw 600 |

**A11y:** contrast: default: #212121 on #196AE5 = 3.2:1 (FAILS AA for body text)

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

### ProgressLinear

A horizontal bar showing progress or loading. **Use when:** Showing how far along a task or page load is. **Don't:** For a compact spinner use CircularProgress.

`import { LinearProgress } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Determinate | — | bg #196AE5 ($Colors.Brand.500) · accent #FFFFFF | h 4 · minW 200 · r 100 · fs 4 · fw 400 |
| Indeterminate* | — | bg #196AE5 ($Colors.Brand.500) · accent #FFFFFF | h 4 · minW 200 · fs 4 · fw 400 |
| Buffer | — | bg #196AE5 ($Colors.Brand.500) · accent #FFFFFF | h 4 · minW 200 · fs 4 · fw 400 |

**Dark mode:** Determinate → bg #66BBFF · accent #121212; Indeterminate* → bg #66BBFF · accent #121212; Buffer → bg #66BBFF · accent #121212

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Variant meaning:** *Determinate* = the 'Determinate' variant; *Indeterminate** = the 'Indeterminate*' variant; *Buffer* = the 'Buffer' variant

### Toast

A brief, auto-dismissing message at the edge of the screen. **Use when:** Confirming an action quietly — 'Saved', 'Copied' — without interrupting. **Don't:** If the user must act or acknowledge, use an Alert or Dialog.

`import { Toast } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #212121 ($Other.Outlined.Border.(23p)) · text #FFFFFF | h 48 · minW 212 · r 8 · fs 14 · fw 400 |

**Dark mode:** default → bg #323232 · text #FFFFFF

**A11y:** contrast: default: #FFFFFF on #212121 = 16.1:1

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Motion:** enter 200ms ease-out / exit 150ms ease-in

## Surfaces

### Accordion

A section that expands and collapses to show or hide content. **Use when:** Long content can be chunked so users open only what they need. **Don't:** If all content should always be visible, don't collapse it.

`import { Accordion } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | bg #FFFFFF · border #212121 | h 49 · minW 600 · bw 1 |

**Dark mode:** default → bg #121212 · border #212121

**A11y:** keys: Enter=toggles section, Space=toggles section

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

**Motion:** enter 200ms ease-out / exit 200ms ease-in

### Divider

A thin line that separates content. **Use when:** Visually grouping or separating sections or list items. **Don't:** Don't overuse — whitespace often separates content better.

`import { Divider } from "@gl/elements"`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | border #212121 | h 1 · minW 120 · bw 1 |

**Dark mode:** default → border #FFFFFF

**Responsive:** Fixed dp metrics; component hugs content. Container queries govern layout, not the component.

---

**System anti-patterns (never generate):** raw hex instead of the Magna M3 role token where one exists; heights/radii other than the values defined here; Material string-name icons (use Lucide).

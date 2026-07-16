# glds-web — Component Reference (canonical values)

> **For AI agents: these values are canonical.** When generating glds-web UI, use the exact tokens and metrics below — never invent colors, heights, radii or padding. Prefer the token name where given; the hex is the resolved light-mode value. All metrics in px.

## Inputs

### Button

A clickable control that triggers an action or navigation on the marketing site. **Use when:** Driving the visitor toward a conversion — enroll, start free, book a demo, learn more. **Don't:** For plain in-text navigation use a link; reserve the filled primary for the main CTA in a band.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| filled | Medium | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 40 · minW 99 · r 4 · gap 8 · fs 14 · fw 500 |
| filled | Large | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 48 · minW 115 · r 4 · gap 10 · fs 14 · fw 500 |
| filled | Small | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 32 · minW 74 · r 4 · gap 10 · fs 10 · fw 500 |
| filled | large | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 40 · minW 88 · r 4 · gap 8 · fs 16 · fw 500 |
| filled | extra large | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 48 · minW 104 · r 4 · gap 10 · fs 16 · fw 500 |
| filled | small | bg #196AE5 (var(--glds-color-primary-main)) · text #FFFFFF | h 32 · minW 71 · r 4 · gap 10 · fs 14 · fw 500 |
| text | Medium | text #196AE5 (var(--glds-color-primary-main)) | h 40 · minW 99 · r 4 · gap 8 · fs 14 · fw 500 |
| text | Large | text #196AE5 (var(--glds-color-primary-main)) | h 48 · minW 115 · r 4 · gap 10 · fs 14 · fw 500 |
| text | Small | text #196AE5 (var(--glds-color-primary-main)) | h 32 · minW 74 · r 4 · gap 10 · fs 10 · fw 500 |
| text | large | text #196AE5 (var(--glds-color-primary-main)) | h 40 · minW 88 · r 4 · gap 8 · fs 16 · fw 500 |
| text | extra large | text #196AE5 (var(--glds-color-primary-main)) | h 48 · minW 104 · r 4 · gap 10 · fs 16 · fw 500 |
| text | small | text #196AE5 (var(--glds-color-primary-main)) | h 32 · minW 71 · r 4 · gap 10 · fs 14 · fw 500 |
| outlined | Medium | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 40 · minW 127 · r 4 · gap 8 · bw 1 · fs 14 · fw 500 |
| outlined | Large | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 48 · minW 147 · r 4 · gap 8 · bw 1 · fs 14 · fw 500 |
| outlined | Small | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 32 · minW 94 · r 4 · gap 4 · bw 1 · fs 10 · fw 500 |
| outlined | large | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 40 · minW 116 · r 4 · gap 8 · bw 1 · fs 16 · fw 500 |
| outlined | extra large | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 48 · minW 136 · r 4 · gap 8 · bw 1 · fs 16 · fw 500 |
| outlined | small | text #196AE5 (var(--glds-color-primary-main)) · border #196AE5 | h 32 · minW 91 · r 4 · gap 4 · bw 1 · fs 14 · fw 500 |
| tonal | Medium | bg #E8F0FC · text #212121 (var(--glds-color-text-primary)) | h 40 · minW 99 · r 4 · gap 8 · fs 14 · fw 500 |
| tonal | Large | bg #E8F0FC · text #212121 (var(--glds-color-text-primary)) | h 48 · minW 115 · r 4 · gap 10 · fs 14 · fw 500 |
| tonal | Small | bg #E8F0FC · text #212121 (var(--glds-color-text-primary)) | h 32 · minW 74 · r 4 · gap 4 · fs 10 · fw 500 |
| tonal | large | bg #E8F0FC · text #0D3573 | h 40 · minW 88 · r 4 · gap 8 · fs 16 · fw 500 |
| tonal | extra large | bg #E8F0FC · text #0D3573 | h 48 · minW 104 · r 4 · gap 10 · fs 16 · fw 500 |
| tonal | small | bg #E8F0FC · text #0D3573 | h 32 · minW 71 · r 4 · gap 4 · fs 14 · fw 500 |
| linkbutton | Large | text #196AE5 (var(--glds-color-primary-main)) | h 48 · minW 98 · r 4 · gap 10 · fs 16 · fw 500 |
| linkbutton | Medium | text #196AE5 (var(--glds-color-primary-main)) | h 40 · minW 82 · r 4 · gap 8 · fs 16 · fw 500 |
| linkbutton | Small | text #196AE5 (var(--glds-color-primary-main)) | h 32 · minW 74 · r 4 · gap 10 · fs 14 · fw 500 |
| linkbutton | large | text #196AE5 (var(--glds-color-primary-main)) | h 40 · minW 79 · r 4 · gap 8 · fs 14 · fw 500 |
| linkbutton | extra large | text #196AE5 (var(--glds-color-primary-main)) | h 48 · minW 95 · r 4 · gap 10 · fs 14 · fw 500 |
| linkbutton | small | text #196AE5 (var(--glds-color-primary-main)) | h 32 · minW 71 · r 4 · gap 10 · fs 14 · fw 500 |

**States:** text:hovered → bg #E8F0FC · text #196AE5 (var(--glds-color-primary-main)); text:pressed → bg #BAD2F7 · text #196AE5 (var(--glds-color-primary-main)); text:disabled → text #9E9E9E; text:focused → bg #E8F0FC · text #3079E8; filled:hovered → bg #3079E8 · text #FFFFFF; filled:pressed → bg #1455B7 · text #FFFFFF; filled:disabled → bg #E0E0E0 (var(--glds-color-extended-grey-300)) · text #9E9E9E; filled:focused → bg #3079E8 · text #FFFFFF; outlined:hovered → bg #E8F0FC · text #3079E8 · border #3079E8; outlined:pressed → text #196AE5 (var(--glds-color-primary-main)); outlined:disabled → text #9E9E9E · border #9E9E9E; outlined:focused → bg #E8F0FC · text #3079E8 · border #3079E8; tonal:hovered → bg #BAD2F7 · text #212121 (var(--glds-color-text-primary)); tonal:pressed → bg #8CB5F2 · text #212121 (var(--glds-color-text-primary)); tonal:disabled → bg #E0E0E0 (var(--glds-color-extended-grey-300)) · text #9E9E9E; tonal:focused → bg #BAD2F7 · text #0D3573

**A11y:** min target 44 · keys: Enter=activates, Space=activates · contrast: filled/Medium: #FFFFFF on #196AE5 = 5:1 | tonal/Medium: #212121 on #E8F0FC = 14:1 | filled/Large: #FFFFFF on #196AE5 = 5:1 | tonal/Large: #212121 on #E8F0FC = 14:1 | filled/Small: #FFFFFF on #196AE5 = 5:1 | tonal/Small: #212121 on #E8F0FC = 14:1 | filled/large: #FFFFFF on #196AE5 = 5:1 | tonal/large: #0D3573 on #E8F0FC = 10.3:1 | filled/extra large: #FFFFFF on #196AE5 = 5:1 | tonal/extra large: #0D3573 on #E8F0FC = 10.3:1 | filled/small: #FFFFFF on #196AE5 = 5:1 | tonal/small: #0D3573 on #E8F0FC = 10.3:1

**Responsive:** Full-width below the sm breakpoint in hero/CTA bands; hugs content inline above.

**Variant meaning:** *default* = the standard button style

### Checkbox

Lets the visitor turn options on or off, or accept terms. **Use when:** Multi-select options, or a single consent/opt-in tick. **Don't:** For one-of-many use radio styling; for an instant setting use Switch.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | — | h 42 · minW 42 · gap 10 |
| default | Small | text #212121 (var(--glds-color-text-primary)) | h 38 · minW 81 · gap 10 · fs 16 · fw 400 |

**States:** hovered → bg #196AE5 (var(--glds-color-primary-main)) · text #212121 (var(--glds-color-text-primary)); focused → bg #196AE5 (var(--glds-color-primary-main)) · text #212121 (var(--glds-color-text-primary)); disabled → text #212121 (var(--glds-color-text-primary))

**A11y:** min target 44 · keys: Space=toggles

**Responsive:** Mobile-first. Fluid width inside the 12-col grid; fixed heights per size.

### Select

A dropdown for choosing one option from a list. **Use when:** A form needs a single choice from several preset options. **Don't:** For a handful of visible options, radio or buttons read faster.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | text #212121 (var(--glds-color-text-primary)) · border #212121 | h 40 · minW 220 · bw 1 · fs 16 · fw 400 |
| default | Small | text #212121 (var(--glds-color-text-primary)) · border #212121 | h 40 · minW 220 · bw 1 · fs 16 · fw 400 |

**States:** error → bg #FFFFFF · text #FF3333 (var(--glds-color-error-main)) · border #FF3333; focused → bg #FFFFFF · text #196AE5 (var(--glds-color-primary-main)) · border #196AE5; disabled → bg #FFFFFF · text #212121 (var(--glds-color-text-primary)) · border #212121; hovered → bg #FFFFFF · text #212121 (var(--glds-color-text-primary)) · border #000000

**A11y:** min target 44 · keys: Enter=opens / selects focused option, ArrowUp/ArrowDown=moves through options, Escape=closes

**Responsive:** 100% of container width at all breakpoints.

### Switch

An instant on/off toggle. **Use when:** A preference that takes effect immediately (e.g. monthly/annual pricing toggle). **Don't:** If the choice only applies on submit, use a Checkbox.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium | bg #000000 · accent #FAFAFA | h 38 · minW 58 |
| default | Small | bg #000000 · text #212121 (var(--glds-color-text-primary)) · accent #FAFAFA | h 24 · minW 78 · fs 16 · fw 400 |

**States:** hovered → bg #212121 (var(--glds-color-text-primary)) · accent #000000; focused → bg #FFFFFF · accent #000000

**A11y:** min target 44 · keys: Space=toggles · contrast: default/Small: #212121 on #000000 = 1.3:1 (FAILS AA for body text)

**Responsive:** Mobile-first. Fluid width inside the 12-col grid; fixed heights per size.

### TextInput

A field where the visitor types text — name, email, phone. **Use when:** Capturing lead or form input on landing and signup pages. **Don't:** For choosing from preset options use Select; for yes/no use a Checkbox or Switch.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | Medium* | text #212121 (var(--glds-color-text-primary)) · border #212121 | h 40 · minW 220 · bw 1 · fs 16 · fw 400 |
| default | Small | text #212121 (var(--glds-color-text-primary)) · border #212121 | h 36 · minW 220 · bw 1 · fs 16 · fw 400 |

**States:** error → bg #FFFFFF · text #FF3333 (var(--glds-color-error-main)) · border #FF3333; disabled → bg #FFFFFF · text #212121 (var(--glds-color-text-primary)) · border #212121; focused → bg #FFFFFF · text #196AE5 (var(--glds-color-primary-main)) · border #196AE5; hovered → bg #FFFFFF · text #212121 (var(--glds-color-text-primary)) · border #000000

**A11y:** min target 44 · keys: Escape=clears focus (does not clear value)

**Responsive:** 100% of container width at all breakpoints.

## Navigation

### Pagination

Controls for moving through pages of results. **Use when:** A long list of courses or results is split across pages. **Don't:** For continuous feeds, infinite scroll may fit better than pagination.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| default | — | — | h 40 · minW 420 · gap 6 |

**Responsive:** Collapses to prev/next + current page below sm.

### PaginationItem

A single page number or arrow inside the Pagination control. **Use when:** Defining one page button within Pagination. **Don't:** Only belongs inside Pagination.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Text* | Large | — | h 40 · minW 40 |
| Text* | Medium* | — | h 32 · minW 32 |
| Text* | Small | — | h 26 · minW 26 |
| Outlined | Large | — | h 40 · minW 40 |
| Outlined | Medium* | — | h 32 · minW 32 |
| Outlined | Small | — | h 26 · minW 26 |

**A11y:** min target 44 · keys: Enter=activates, Space=activates

**Responsive:** Mobile-first. Fluid width inside the 12-col grid; fixed heights per size.

**Variant meaning:** *Text** = the 'Text*' variant; *Outlined* = the 'Outlined' variant

## Data Display

### Tag

A small pill showing a label, category, or status. **Use when:** Marking content — 'Bestseller', 'New', course category, difficulty. **Don't:** For a clickable action use a Button; tags are for labelling, not actions.

`<!-- GLDS-Web: HTML/CSS component, scoped under [data-ds="glds-web"] -->`

| Variant | Size | Colors | Metrics |
|---|---|---|---|
| Filled | Large | bg #196AE5 (var(--glds-color-primary-main)) · text #0D3573 | h 24 · minW 46 · r 2 · gap 10 · fs 10 · fw 600 |
| Filled | Small | bg #196AE5 (var(--glds-color-primary-main)) · text #E8F0FC | h 20 · minW 40 · r 2 · gap 10 · fs 10 · fw 600 |
| Outlined Ghost | Large | bg #E8F0FC · text #0D3573 · border #0D3573 | h 24 · minW 46 · r 2 · gap 10 · bw 1 · fs 10 · fw 600 |
| Outlined Ghost | Small | bg #E8F0FC · text #0D3573 · border #0D3573 | h 20 · minW 40 · r 2 · gap 10 · bw 1 · fs 10 · fw 600 |
| Outlined | Large | text #0D3573 · border #0D3573 | h 24 · minW 46 · r 2 · gap 10 · bw 1 · fs 10 · fw 600 |
| Outlined | Small | text #0D3573 · border #0D3573 | h 20 · minW 40 · r 2 · gap 10 · bw 1 · fs 10 · fw 600 |
| Tonal | Large | bg #E8F0FC · text #000000 | h 24 · minW 46 · r 2 · gap 10 · fs 10 · fw 500 |
| Tonal | Small | bg #E8F0FC · text #0D3573 | h 20 · minW 40 · r 2 · gap 10 · fs 10 · fw 600 |

**A11y:** min target 44 · keys: Enter=activates, Space=activates · contrast: Filled/Large: #0D3573 on #196AE5 = 2.4:1 (FAILS AA for body text) | Outlined Ghost/Large: #0D3573 on #E8F0FC = 10.3:1 | Tonal/Large: #000000 on #E8F0FC = 18.3:1 | Tonal/Small: #0D3573 on #E8F0FC = 10.3:1 | Filled/Small: #E8F0FC on #196AE5 = 4.3:1 (FAILS AA for body text) | Outlined Ghost/Small: #0D3573 on #E8F0FC = 10.3:1

**Responsive:** Wraps within its row; never truncates the label.

**Variant meaning:** *Filled* = solid background, higher emphasis; *Outlined Ghost* = the 'Outlined Ghost' variant; *Outlined* = bordered, lower emphasis; *Tonal* = the 'Tonal' variant

---

**System anti-patterns (never generate):** raw hex instead of var(--glds-color-*) where a token exists; Freedom Blue used for anything other than a primary CTA; adding a JS framework dependency.

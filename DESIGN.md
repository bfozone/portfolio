---
name: Benjamin Fink
description: Risk analytics and technology, shown as a calm Gruvbox terminal session.
colors:
  bg0-h: "#1d2021"
  bg0: "#282828"
  bg0-s: "#32302f"
  bg1: "#3c3836"
  bg2: "#504945"
  bg3: "#665c54"
  bg4: "#7c6f64"
  fg0: "#fbf1c7"
  fg1: "#ebdbb2"
  fg2: "#d5c4a1"
  fg3: "#bdae93"
  fg4: "#a89984"
  gray: "#928374"
  red: "#fb4934"
  green: "#b8bb26"
  yellow: "#fabd2f"
  blue: "#83a598"
  purple: "#d3869b"
  aqua: "#8ec07c"
  orange: "#fe8019"
  light-bg0-h: "#f9f5d7"
  light-bg0: "#fbf1c7"
  light-bg0-s: "#f2e5bc"
  light-bg1: "#ebdbb2"
  light-bg2: "#d5c4a1"
  light-bg3: "#bdae93"
  light-bg4: "#a89984"
  light-fg0: "#282828"
  light-fg1: "#3c3836"
  light-fg2: "#504945"
  light-fg3: "#665c54"
  light-fg4: "#7c6f64"
  light-red: "#9d0006"
  light-green: "#736f10"
  light-yellow: "#926219"
  light-blue: "#076678"
  light-purple: "#8f3f71"
  light-aqua: "#417756"
  light-orange: "#af3a03"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
  prompt:
    fontFamily: "Hack Nerd Font, Hack, ui-monospace, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  title:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.55
  body-lead:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Hack Nerd Font, Hack, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label-small:
    fontFamily: "Hack Nerd Font, Hack, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
rounded:
  sm: "4px"
  md: "8px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.bg0}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.bg0}"
  button-ghost:
    textColor: "{colors.fg1}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.bg0-h}"
    rounded: "{rounded.md}"
    padding: "24px"
  chip:
    backgroundColor: "{colors.bg0}"
    textColor: "{colors.aqua}"
    typography: "{typography.label-small}"
    rounded: "{rounded.sm}"
    padding: "4px 8px"
  nav-link:
    textColor: "{colors.fg3}"
    typography: "{typography.label}"
  nav-link-hover:
    textColor: "{colors.orange}"
  section-heading:
    textColor: "{colors.green}"
    typography: "{typography.label}"
---

# Design System: Benjamin Fink

## Overview

**Creative North Star: "The Risk Terminal"**

The site reads like a well-kept terminal session on a warm Gruvbox background. Every section opens with a command (`> cogitator.about`, `> log.latest`) and the content below is its output. The terminal is a frame, not a costume: names, job titles, and prose are set in a plain system sans so they read like a document, while the monospace is kept for what a machine would print, such as prompts, dates, tags, and periods.

The mood is calm and precise. Color labels things instead of decorating them, surfaces are flat, and motion stays out of the way. Density is moderate: a single centered column, generous section spacing, and compact cards that hold real detail (impact lines, tech stacks, highlights) without crowding.

Dark is the default and the main design target. Light mode is a full equal: every token has a Gruvbox light value, and components use palette names, never raw colors, so both themes come from the same markup.

**Key Characteristics:**

- Gruvbox medium contrast, dark default, light toggle; accents are the "bright" set in dark and the "faded" set in light, with green, yellow, and aqua darkened slightly so small text passes WCAG AA.
- Green monospace command lines as section headings, never large display headings.
- Orange as the single interactive accent.
- Flat surfaces; depth from tone and 1px borders.
- System sans for human text, Hack Nerd Font for machine text.
- Quiet motion: fade-in on scroll (only when JavaScript runs; the page reads fully without it), 200ms color changes, a hero cursor that blinks five times and then holds, and a single ring pulse on the current role. Nothing moves for more than five seconds.

## Colors

Warm, low-saturation Gruvbox: brown-blacks and cream, with the bright accents used sparingly as labels.

### Primary

- **Ember Orange** (orange): the one interactive color. Links, hover states, the primary button, active tabs, the current nav page, card borders on hover, focus rings, text selection, the back-to-top arrow, the experience timeline dots (markers, the one non-interactive use), and log dates (which link to the entry in the archive). Exposed as the semantic `accent`.
- **Lamp Yellow** (yellow): hover state of the accent in dark mode, moving away from the dark background. In light mode the hover is Faded Red (light-red) instead, because yellow is too light to read on cream.

### Secondary

- **Prompt Green** (green): the command-line color. Section headings (`> cogitator.*`), the `.` in the `bf.` logo, the hero prompt text, experience and education periods, and `> impact:` labels. Green never marks a link.

### Tertiary

- **Sage Aqua** (aqua): secondary labels. Project subtitles, tech-stack chips, and the `▹` bullets in experience highlights.
- **Category set** (red, yellow, blue, purple, orange, green, aqua): only for tagging the eight skill categories, one color each. Never for interaction or emphasis elsewhere.

### Neutral

- **Hard Charcoal** (bg0-h): page edges, cards, the experience section band, the scrollbar track.
- **Charcoal** (bg0): the page background; also the inner surface inside cards (impact box, chips) and the experience cards sitting on the bg0-h band.
- **Ash Border** (bg2): every border and divider at rest, at 1px (2px for the timeline and log rules).
- **Smoke** (bg3, bg4): scrollbar thumb and its hover. Not used for text.
- **Parchment** (fg1): headings, names, primary text. Exposed as the semantic `text`.
- **Faded Parchment** (fg3): body copy, descriptions, nav links, metadata.
- **Text on accent** (bg0): text on any orange fill, so it flips with the theme.

### Named Rules

**The One Accent Rule.** Orange is the only color that means "you can act on this". Text that does nothing (company names, archive years) is never orange, and text links are fg3 at rest, turning orange on hover. Green is for prompts, aqua for secondary labels, and the remaining accents only tag skill categories.

**The Readable Accent Rule.** Every accent used for text reaches 4.5:1 on bg0 and bg0-h in both themes. That is why the light green, yellow, and aqua differ slightly from upstream Gruvbox (#79740e, #b57614, #427b58); don't put the upstream values back.

**The Two Themes Rule.** Components use palette names (`text-fg3`, `border-bg2`, `bg-accent`), never hex values or Tailwind's default palette, which the theme disables. A name maps to a different value per theme, so a color written as a hex breaks the light theme.

## Typography

**Display Font:** system sans (`ui-sans-serif, system-ui, sans-serif`)
**Body Font:** system sans
**Label/Mono Font:** Hack Nerd Font (with Hack, ui-monospace, monospace), Latin subset, regular weight (400) only, self-hosted through Astro's Fonts API and preloaded

**Character:** A neutral sans carries the person and the prose; a monospace carries the machine. The contrast between the two is the terminal effect, so neither should take over the other's job.

### Hierarchy

- **Display** (700, 2.25rem / 3rem / 3.75rem at mobile / sm / lg, line-height 1): the name in the hero. Used once per page.
- **Prompt** (mono 400, 1rem / 1.125rem / 1.25rem at mobile / sm / md): the typed title line under the name, after a `> ` and before a `_` cursor that blinks five times and then holds.
- **Title** (600, 1.125rem): job titles, project names.
- **Body lead** (400, 1.125rem, line-height 1.625): the about paragraphs. Max width 48rem.
- **Body** (400, 0.875rem, line-height 1.625): card descriptions, highlights, log text. Justified from the sm breakpoint up inside cards, with hyphenation at the same widths so narrow cards don't open gaps between words. Headings use `text-wrap: balance` and prose `text-wrap: pretty`, so no line ends on a single word.
- **Label** (mono 400, 0.875rem): section command headings, nav links, dates, periods, tab buttons.
- **Label small** (mono 400, 0.75rem): tech-stack chips, project periods.

### Named Rules

**The Machine Text Rule.** Monospace is for what a terminal would print: commands, flags (`--work`, `--personal`), dates, periods, tags, and `> link` actions. Names, titles, and sentences stay in sans.

**The Small Command Rule.** Section headings are small (0.875rem) green mono lines starting with `> `, in a `namespace.section` form (`cogitator.skills`, `log.recent --limit 15`). Hierarchy comes from spacing and the content below, not from heading size.

## Layout

One centered column with a 64rem max width (48rem for the log pages and for prose blocks), 16px side padding on mobile and 24px from 640px up. Sections stack vertically with 80px top and bottom padding, except the opening: hero, about, and the log preview sit closer (about 112px and 80px apart) so they read as one block. The anchor offset follows the measured header height plus 0.5625rem, or 80px at the default text size. The experience section breaks the rhythm with a full-width bg0-h band.

Grids are simple: project cards and skill accordions go to two columns from 768px, a single column below. Gaps are 12px between skill accordions, 24px between project cards, 32px between experience entries. Headings sit 48px above their content (32px on the about and log blocks).

The main breakpoints use Tailwind’s defaults. Below 40rem, the menu opens a scrollable overlay. Below 15rem, the social links move into that menu and the hero name uses a smaller type size. Without JavaScript, the links remain in the page.

## Elevation & Depth

Flat. There are no shadows at rest or on hover. Depth comes from two things: tone (bg0-h against bg0, alternating between nested surfaces) and 1px Ash Border outlines. The fixed header is the one layered surface: bg0 at 80% opacity with a medium backdrop blur and a bottom border.

The only glow is on the current role's timeline dot: when it scrolls into view it sends out an orange ring twice (box-shadow growing from 0 to 8px and fading, 2s each), then rests. The other dots are still. The keyframes are named `timeline-pulse`, because Tailwind's own `pulse` would replace a same-named rule. Reduced motion switches it off.

### Named Rules

**The Flat Ledger Rule.** Surfaces never lift. Hover turns a border orange; it does not add a shadow, scale, or move the element.

## Shapes

Gentle, consistent rounding: 8px on cards, buttons, accordions, and the certification tiles; 4px on chips, the impact box, and focus outlines; full circles only for the timeline dots. Borders are 1px for outlines, 2px for the vertical rules on the experience timeline and log entries, and 2px underlines for nav hover and active tabs.

**The Gentle Corner Rule.** Corners are 4px or 8px. No sharp-cornered panels and no pill shapes.

## Components

### Buttons

- **Shape:** gently rounded (8px), 12px by 24px padding, sans 500, optional 20px icon with an 8px gap.
- **Primary:** Ember Orange fill with text on accent (hero "Get in Touch").
- **Hover / Focus:** fill shifts to the accent hover (yellow dark, red light) over 200ms; keyboard focus shows a 2px orange outline 2px out.
- **Ghost:** transparent with a 1px Ash Border and Parchment text; the border turns orange on hover (hero "GitHub").
- **Text actions:** mono `> view all entries`, `> demo`, `> github`, `> CQF` links in fg3, turning orange on hover.
- **Back to top:** a 20px orange arrow in a bordered bg0-h square with 12px padding and an 8px radius. It sits in the footer. At widths of 72rem or more it floats in the right gutter after 400px of scroll.

### Chips

- **Style:** mono 0.75rem, Sage Aqua text on Charcoal (bg0) with a 1px Ash Border, 4px radius, 4px by 8px padding.
- **State:** static labels, no hover or selection.

### Cards / Containers

- **Corner Style:** 8px.
- **Background:** bg0-h on the page; bg0 when sitting on the bg0-h experience band.
- **Shadow Strategy:** none (see Flat Ledger Rule).
- **Border:** 1px Ash Border. Personal project cards highlight their title and border on hover. Work project cards keep their resting appearance.
- **Internal Padding:** 24px; nested impact box 12px on bg0 with a 4px radius.

### Navigation

- **Header:** fixed, translucent bg0 with blur, bottom border. Logo `bf.` in mono regular fg1 with a green dot.
- **Links:** lowercase mono 0.875rem in fg3; hover turns orange and grows a 2px orange underline from the left over 300ms. The current page (`aria-current="page"`, the log) stays orange and underlined.
- **Mobile:** below 640px a menu button opens a full-screen bg0-h overlay.
- **Theme toggle:** 20px icon in a small square button (8px padding, 8px radius, bg0-h fill, 1px Ash Border); the fill steps to bg1 on hover.

### Tabs

- **Style:** mono flags (`--work`, `--personal`) next to the section heading. Active tab is orange with a 2px orange bottom border; inactive is fg3 with a transparent border and orange on hover. Arrow keys move between tabs. Tab moves into the active panel. Both categories appear with labels in print and when JavaScript is unavailable.

### Experience Timeline (signature)

A 2px Ash Border vertical rule with a 16px orange dot per role (only the current role's pulses), and a bg0 card per role holding title, a company line in fg2 at medium weight with the location in fg3, department, a green mono period, and `▹` aqua bullet highlights. The rule turns orange on hover.

### Log Entry (signature)

A 2px left rule in Ash Border, orange on hover, with an orange mono date that links to the entry in the archive. Entry text is fg3 at body size in the home preview, clamped to two lines, and fg1 at base size on the log pages. On the log pages, tags follow the date as plain mono `#tag` text in fg3 (no pill), so they don't read as filters.

## Do's and Don'ts

### Do:

- **Do** open every new section with a green mono `> namespace.section` heading at 0.875rem.
- **Do** use palette names (`text-fg3`, `bg-bg0-h`, `border-bg2`, `text-accent`) so both themes work from one class list.
- **Do** keep orange for things you can act on, and turn borders orange on hover (200ms) instead of adding shadows.
- **Do** put dates, periods, tags, and flags in Hack Nerd Font, and names, titles, and sentences in the system sans.
- **Do** add `fade-in` to new blocks with a 50 to 100ms stagger (set as `--fade-delay`, capped at 4 steps), and make sure they read correctly with motion reduced.
- **Do** keep any repeating motion under five seconds (a few iterations, then rest).
- **Do** check every change in both the dark and light themes, and in print (Save as PDF uses the light palette and expands everything).
- **Do** wrap decorative prompt glyphs (`> `, `<- `, `▹`, the cursor) in `aria-hidden` spans, so screen readers read the command, not the punctuation.

### Don't:

- **Don't** add shadows, gradients, glassmorphism beyond the header, or hover lifts and scales.
- **Don't** introduce colors outside the Gruvbox palette, or use Tailwind's default palette.
- **Don't** use the category accents (red, blue, purple, yellow) for interaction or emphasis outside the skill categories.
- **Don't** set prose or long text in monospace, or section headings in large display type.
- **Don't** use corners other than 4px, 8px, or full circles for dots.
- **Don't** use bold or semibold monospace; only the regular Hack weight ships.
- **Don't** add web fonts or third-party scripts; new origins need CSP changes in both `astro.config.mjs` and `nginx.conf`.

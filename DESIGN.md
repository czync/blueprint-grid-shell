---
name: Working Coordinate Field
description: A cool-daylight Atlas operating field built on measured 8 / 32 / 128 coordinates.
colors:
  registration-blue: "#001aff"
  registration-blue-hover: "#0014cc"
  registration-blue-soft: "rgb(0 26 255 / 7%)"
  registration-blue-faint: "rgb(0 26 255 / 3.5%)"
  graphite-ink: "#111827"
  graphite-copy: "#2d3648"
  field-copy: "#697386"
  cool-paper: "#f7f9fc"
  workspace-white: "#fbfcff"
  solid-white: "#ffffff"
  grid-minor: "rgb(28 47 87 / 1.1%)"
  grid-cell: "rgb(18 38 82 / 2.2%)"
  grid-major: "rgb(0 26 255 / 4.1%)"
  rule-soft: "#d8deea"
  rule: "#aab4c7"
  rule-strong: "#354057"
  stable-green: "#087a55"
  stable-soft: "rgb(8 122 85 / 7%)"
  warning-amber: "#9b4b00"
  warning-soft: "rgb(155 75 0 / 7%)"
  danger-red: "#b72e3b"
  danger-soft: "rgb(183 46 59 / 7%)"
typography:
  display: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 32px, fontWeight: 600, lineHeight: 32px, letterSpacing: "-0.04em" }
  page-title: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 28px, fontWeight: 600, lineHeight: 32px, letterSpacing: "-0.035em" }
  metric: { fontFamily: "IBM Plex Mono, monospace", fontSize: 28px, fontWeight: 500, lineHeight: 32px, letterSpacing: "-0.04em" }
  headline: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 16px, fontWeight: 500, lineHeight: 24px, letterSpacing: "-0.01em" }
  title: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 12px, fontWeight: 600, lineHeight: 16px, letterSpacing: "0" }
  body: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 13px, fontWeight: 400, lineHeight: 20px, letterSpacing: "0" }
  control: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 13px, fontWeight: 500, lineHeight: 20px, letterSpacing: "0" }
  compact: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 12px, fontWeight: 400, lineHeight: 16px, letterSpacing: "0" }
  navigation: { fontFamily: "IBM Plex Sans, sans-serif", fontSize: 12px, fontWeight: 500, lineHeight: 16px, letterSpacing: "0" }
  coordinate: { fontFamily: "IBM Plex Mono, monospace", fontSize: 10px, fontWeight: 400, lineHeight: 16px, letterSpacing: "0.06em" }
  data: { fontFamily: "IBM Plex Mono, monospace", fontSize: 11px, fontWeight: 400, lineHeight: 16px, letterSpacing: "0" }
rounded:
  none: 0
  status-dot: 50%
spacing:
  unit: 4px
  minor: 8px
  compact: 16px
  group: 24px
  cell: 32px
  section: 64px
  major: 128px
components:
  button-primary: { backgroundColor: registration-blue, textColor: solid-white, typography: control, rounded: none, padding: "0 12px", height: 36px }
  button-primary-hover: { backgroundColor: registration-blue-hover, textColor: solid-white, typography: control, rounded: none, padding: "0 12px", height: 36px }
  button-outline: { backgroundColor: solid-white, textColor: graphite-copy, typography: control, rounded: none, padding: "0 12px", height: 36px }
  button-ghost: { backgroundColor: transparent, textColor: graphite-copy, typography: control, rounded: none, padding: "0 12px", height: 36px }
  input: { backgroundColor: cool-paper, textColor: graphite-ink, typography: body, rounded: none, padding: "0 12px", height: 36px }
  sidebar-item-active: { backgroundColor: registration-blue-soft, textColor: registration-blue, typography: navigation, rounded: none, padding: "0 16px", height: 40px }
  status-axis: { backgroundColor: transparent, textColor: graphite-copy, typography: coordinate, rounded: none, height: 16px }
  content-rail: { backgroundColor: transparent, textColor: graphite-ink, rounded: none, width: 1280px }
  data-table: { backgroundColor: transparent, textColor: graphite-ink, typography: data, rounded: none, width: 1280px }
  sheet: { backgroundColor: solid-white, textColor: graphite-ink, typography: body, rounded: none, width: 432px }
  scaffold-tracer: { backgroundColor: registration-blue, textColor: solid-white, rounded: status-dot, size: 8px }
---

# Design System: Working Coordinate Field

## Overview

**Creative North Star: "Working Coordinate Field"**

Atlas is a working coordinate field, not a card-grid dashboard. A single measured plane carries identity into triage, onboarding, and app work without changing visual grammar. The 8 / 32 / 128 grid owns structure, while cool daylight paper, graphite rules, registration blue, square Base UI controls, and IBM Plex keep the product precise and operational.

At the 1920 × 1080 reference viewport, a fixed 64px topbar and an optional 256px sidebar frame a 40-cell, 1280px authored rail. The rail deliberately stops before the viewport edge: the visible right field is part of the composition, not unused space.

Identity resolves the destination before the workspace asks for action: zero applications enter onboarding, one enters its application workbench, and many enter Home triage. Once an application is known, one application context owns its name, owner, contact, environment, repository, account, workspace, and pipeline across shell and surface.

The final implementation review disposition is ship. The shipping Playwright contract passes 11 / 11 tests, and the V15 Chromium DPR 2 reference remains 354 / 354 checks passed with zero warnings.

### Key Characteristics

- **Measured, not boxed.** Regions, rows, rules, and data columns resolve to the coordinate field instead of floating as independent cards.
- **One system across three shells.** Global, onboarding, and app modes share the same topbar, rail, type, rules, and fixture truth while changing navigation density.
- **Identity precedes destination.** Zero, one, and many application results resolve to onboarding, a single workbench, or Home triage before operational chrome appears.
- **Evidence gates progress.** Onboarding stages are inspectable in order, but completion and hand-off advance only when captured evidence satisfies completedThrough.
- **Operational hierarchy.** Registration blue locates active structure and action; graphite carries content; semantic colors report state without becoming decoration.
- **Evidence is aligned.** Baselines, status dots, numeric axes, table cells, and topology geometry expose stable anchors that can be inspected and tested.
- **Breathing field is intentional.** The 40-cell rail preserves open canvas to the right at the reference viewport and avoids stretching authored content to fill every screen.

## Colors

### Primary Colors

| Token | Value | Use |
|---|---:|---|
| registration-blue | #001aff | Active navigation, primary action, focus, owned major structure |
| registration-blue-hover | #0014cc | Hover and pressed emphasis for primary action |
| registration-blue-soft | rgb(0 26 255 / 7%) | Active rows and selected structural regions |
| registration-blue-faint | rgb(0 26 255 / 3.5%) | Quiet registration tint |

### Secondary Colors

| Token | Value | Use |
|---|---:|---|
| stable-green | #087a55 | Healthy, completed, or stable state |
| stable-soft | rgb(8 122 85 / 7%) | Stable-state wash |
| warning-amber | #9b4b00 | Attention and degraded state |
| warning-soft | rgb(155 75 0 / 7%) | Attention-state wash |
| danger-red | #b72e3b | Failure, destructive action, or critical evidence |
| danger-soft | rgb(183 46 59 / 7%) | Critical-state wash |

### Neutral and Structural Colors

| Token | Value | Use |
|---|---:|---|
| graphite-ink | #111827 | Primary text and high-contrast controls |
| graphite-copy | #2d3648 | Supporting text and data |
| field-copy | #697386 | Quiet metadata |
| cool-paper | #f7f9fc | Page field and control fill |
| workspace-white | #fbfcff | Main workspace surface |
| solid-white | #ffffff | Transient overlays and inverse text |
| rule-soft | #d8deea | Section and control boundaries |
| rule | #aab4c7 | Deliberate separators |
| rule-strong | #354057 | Strong frame and table emphasis |
| grid-minor | rgb(28 47 87 / 1.1%) | 8px subdivision |
| grid-cell | rgb(18 38 82 / 2.2%) | 32px working cell |
| grid-major | rgb(0 26 255 / 4.1%) | 128px registration line |

> **Named rule — Registration, not decoration.** Blue marks active structure, action, focus, or an owned coordinate. It is never scattered merely to make the field feel more branded.

Semantic states keep independent labels, dots, and text. Never rely on a wash or hue alone to communicate health.

## Typography

IBM Plex Sans is the interface voice; IBM Plex Mono is the measurement and evidence voice. Sans carries page titles, controls, descriptions, and navigation. Mono carries coordinates, tables, metrics, status labels, run identifiers, and numeric axes. The loaded weights are 400, 500, and 600 for Sans and 400 and 500 for Mono.

Display titles use 32/32; standard page titles use 28/32 and become 24/32 below 680px. Metrics use 28/32 Mono with lining, tabular numerals and a slashed zero. Supporting interface copy stays at 12/16 or 13/20. Dense data and coordinate labels use 10/16 or 11/16 Mono.

> **Named rule — Language for intent, Mono for evidence.** Use Sans to tell the operator what can happen and Mono to show where, when, how much, and in what state it happened.

Keep title wrapping deliberate, number columns tabular, and labels short enough to retain the grid rhythm. Decorative kickers and route eyebrows may appear in a composition, but they are not a reusable type tier.

## Layout

The geometry system is V15 geometry with V3 breathing: a 4px base unit supports visible 8px subdivisions, 32px working cells, and 128px major registration. Structural borders sit on half-pixel centers where required for crisp one-pixel rendering. Grid lines remain perceptible but weaker than authored UI rules.

The atlas-bp-40c contract defines a 1280px authored rail. At 1920px, the global shell starts the rail at x=128 and leaves 512px of right field. The full app shell starts it at x=288 after the 256px sidebar and leaves 352px of right field. A collapsed app sidebar is 64px; open field remains visible rather than being absorbed into wider content.

Global mode has no sidebar and exposes Home, Onboard, and Catalog navigation. Onboarding uses an off-canvas progress sidebar. App mode uses the official shadcn Base UI Sidebar, expanded at 256px and collapsible to its icon rail. All modes share the 64px fixed topbar and the same coordinate canvas.

Regions declare height in 32px rows. Tables declare column widths in 32px cells, with 32px headers and 64px data rows. A visible structural line has one owner. Baseline groups, status labels, status dots, and end-aligned numeric axes remain explicit so geometry is durable across content changes.

Responsive behavior is selective:

- At 1600px and below, the rail becomes fluid while retaining 32px outer breathing and coordinate proportions.
- At 959px and below, the desktop sidebar becomes a Base UI Sheet and the rail uses 16px side breathing.
- At 680px and below, global navigation and secondary topbar actions yield, page titles become 24/32, metric columns stack, and dense rows become vertical sections.

> **Named rule — One plane.** Navigation, status, topology, evidence, and activity share a continuous coordinate field; do not repackage each concern as an isolated card.

> **Named rule — One owner per line.** Every visible border or registration rule belongs to exactly one shell, region, or primitive. Adjacent components do not double-draw the same separator.

> **Named rule — Preserve the breathing field.** The rail is authored at 40 cells. At large viewports, retain the visible right field instead of centering, stretching, or filling it.

## Elevation & Depth

The workspace is flat. Hierarchy comes from ruled boundaries, spacing, tint, and registration rather than stacked cards. Persistent surfaces do not cast shadows.

Elevation is reserved for transient layers: the mobile Sheet may use a 20px horizontal, 48px blur shadow; Dropdown content may use a compact 12px, 32px blur shadow; the floating Ask action may use an 8px, 24px blue-tinted shadow. Each transient layer retains square geometry and a visible rule.

> **Named rule — Elevation proves transience.** If a surface remains in the normal page flow, use grid, rule, or wash—not a shadow—to establish its place.

## Shapes

Controls, fields, menus, sheets, tables, regions, and topology nodes are square. Border radius is zero. Circular geometry is reserved for state dots and the 8px Scaffold tracer, where the circle describes a point on a path rather than a container style.

Lucide icons use the interface stroke weight of 1.6 and inherit current color. Icons support a nearby label or an accessible name; they do not replace unfamiliar operational language.

> **Named rule — Square by default, circle by meaning.** A circle denotes a status point or moving trace. It is not a generic way to soften controls.

## Components

### Base UI Controls

Button, Input, Sheet, Dropdown Menu, Tooltip, and Sidebar are the shadcn Base UI implementations styled by the field tokens. Badge is the square styled-span primitive in the same UI layer. Default controls are 36px high; small and icon-small controls are 32px. Focus-visible uses a 2px registration-blue outline with a 2px offset. Disabled controls remain legible and non-interactive.

### Shell and Sidebar

The topbar is a fixed 64px line owner. Global mode omits the sidebar; onboarding uses off-canvas progress; app mode uses the official shadcn Sidebar with expanded, icon, and mobile Sheet states. The active item uses registration-blue-soft and registration-blue without rounding. The keyboard sidebar toggle remains available where the app shell is active.

Application context is a shared authority, not page-local fixture copy. It owns name, owner, contact, environment, repository, account, workspace, and pipeline. Healthy, attention, and unresolved states derive their shell labels, facts, evidence, and actions from that same context.

> **Named rule — Context has one owner.** Shell and workbench surfaces read the same application context. A route may select an application, but it may not invent or override its operational facts.

### Identity Routing

Home is the many-application destination: attention stays expanded and healthy applications collapse into a quiet rail. Zero applications route directly to Onboard start; one application routes directly to its workbench. This identity decision happens before application-specific navigation and evidence are shown.

> **Named rule — Identity before destination.** Resolve zero, one, or many applications first; then reveal only the shell and next action appropriate to that result.

### Onboarding Gate

Onboarding begins with the one value identity cannot infer safely: application code. It then exposes nine ordered stages governed by completedThrough. Pending stages may be reviewed, but their completion actions remain absent until prior evidence exists. Stage 05 shows the full resolved context, provenance, expanded diagnosis, run, change, environment, and recovery evidence when workspace provisioning is blocked.

Stage 06 embeds Scaffold at decision/preflight because the governed workload path is already selected by the Golden Path. Stages 07, 08, and 09 preserve captured PR, deployment, and verification evidence; verified stage 09 hands the newly live DEV application into its workbench.

> **Named rule — Evidence advances the path.** A URL can reveal a pending stage, but only completedThrough evidence can unlock its completion and hand-off actions.

### Coordinate Primitives

ContentRail owns the atlas-bp-40c width. BlueprintRegion owns row-count geometry. BlueprintRule owns a named horizontal or vertical line. Metric exposes an end-aligned numeric axis. Status exposes a label and a centered dot. These primitives carry explicit data attributes so layout contracts can be verified without inferring them from decoration.

### Data Tables

Blueprint tables occupy the 40-cell rail. Column widths are declared in cell counts, headers occupy one cell row, and data rows occupy two. IBM Plex Mono and tabular numerals keep identifiers, durations, and quantities aligned. On small screens, the same information reflows into labeled vertical sections without horizontal page overflow.

### Fixture Truth and Interaction

Every shell displays SYNTHETIC truth. Actions backed by local fixture state are genuinely interactive: Ask routes into diagnosis, FixtureAction reports completion, Scaffold execution advances observable run state, and reset actions restore their defined earlier phase. Unavailable capabilities remain visibly disabled and explain the missing source or governance requirement through accessible copy and a title.

Unknown application context renders UNKNOWN and UNRESOLVED rather than borrowing another application's facts. Health, activity, and source evidence are withheld; source-dependent actions such as Generate & open PR are disabled until account and repository resolve.

> **Named rule — The fixture truth rule.** A synthetic interface must say SYNTHETIC, make implemented actions real, and make unavailable actions explicitly unavailable. It must never imitate a live control that cannot respond.

> **Named rule — Unknown withholds action.** Unresolved context shows unknowns, withholds operational evidence, and disables source-dependent action; it never substitutes plausible fixture data.

### Scaffold Topology

Standalone Scaffold begins in a governed catalog. One source-backed ECS recipe is available; unresolved or not-yet-governed recipes remain disabled with reasons. Selecting the available recipe enters a 512 / 768 decision and preflight workspace with recommended choices, resolved account and repository, policy/source freshness, and a folded Terraform preview.

Generate & open PR changes the workspace to 768 / 512 and starts the staged runStep lifecycle. The same topology progresses from planned to opened, created, provisioning, verifying, and connected while the run rail progressively reveals PR #482, the TFE plan, and Pipeline #1867. Verified completion exposes the deployment URL and Run again. Onboarding stage 06 starts at decision/preflight because the Golden Path has already made the catalog choice.

Topology nodes are 128 × 96px. Desktop decision and running layouts transition over 320ms with cubic-bezier(.16, 1, .3, 1); supporting copy settles over 240ms. An 8px registration-blue tracer follows the authored topology path over 1.6s. On mobile, nodes stack vertically at their authored size without scaling the graph. Reduced-motion mode collapses animation and transition durations to 0.01ms.

> **Named rule — The graph becomes the run.** Catalog choice establishes what may run; generation then changes topology, decision balance, run state, and revealed artifacts together. Motion traces evidence-bearing state change rather than decorating a static diagram.

## Do's and Don'ts

### Do

- Do align shell, region, table, baseline, status, and numeric geometry to the 8 / 32 / 128 field.
- Do preserve the 40-cell rail and visible right breathing field at the 1920px reference viewport.
- Do use registration blue for active structure, action, focus, and trace.
- Do use IBM Plex Sans for intent and IBM Plex Mono for coordinates, evidence, and numbers.
- Do give every visible rule one owner and every semantic state a text label.
- Do resolve zero, one, and many application identities before revealing the destination shell.
- Do derive name, ownership, environment, repository, account, workspace, pipeline, health, and action availability from one application context.
- Do advance the nine-stage onboarding hand-off only from captured completedThrough evidence.
- Do begin standalone Scaffold in the governed catalog, then preserve decision, running, and verified completion states.
- Do keep fixture actions either genuinely interactive or visibly disabled with an explanation.
- Do preserve Base UI keyboard, focus, Sheet, Dropdown, Tooltip, and Sidebar behavior.
- Do stack mobile topology nodes vertically without scaling and reduce motion when requested.

### Don't

- Don't turn the workspace into a centered or evenly distributed card dashboard.
- Don't stretch the authored rail to consume large-screen breathing space.
- Don't double-draw borders between adjacent regions or components.
- Don't use rounded containers, pills, or shadows as generic hierarchy.
- Don't use color, opacity, or a status dot as the only expression of state.
- Don't let a pending onboarding URL reveal completion or hand-off actions before its evidence gate.
- Don't substitute another application's facts when context is unresolved.
- Don't skip the governed catalog when entering standalone Scaffold.
- Don't shrink the mobile topology as a scaled desktop diagram.
- Don't make a fixture control look live when its behavior is unavailable.
- Don't treat decorative kickers or route eyebrows as a system component.
- Don't add motion that fails to explain a state change.

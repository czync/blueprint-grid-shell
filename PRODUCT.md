# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite 8, React 19, TypeScript, TanStack Router with file-based routes and automatic route code splitting, Tailwind CSS v4, and shadcn's Base UI component style (`base-nova`, `rsc: false`).

## Users

Platform engineers and service owners operating an internal developer platform during routine health checks, deployments, and incident triage.

## Product Purpose

Provide an app-centric control-plane shell where identity routes users to multi-app triage, first-deployment onboarding, or a single application workbench without losing environment, run, evidence, and recovery context.

## Positioning

The interface uses a verified 8 / 32 / 128 blueprint geometry as the coordinate system for navigation, data, text rails, and structural rules—not as decorative graph paper behind conventional cards.

## Operating Context

Desktop-first operation with frequent scanning of service health, deployment activity, environments, ownership, policy signals, and platform primitives. The shell must remain useful at narrower laptop and mobile widths.

## Capabilities and Constraints

- Required shell anatomy: topbar, sidebar, and continuous main workspace.
- Global routes: Home identity triage, Onboard Golden Path, and Catalog intent discovery.
- Implemented workbench routes: Overview, Delivery, Scaffold, Access, Tickets & Changes, Documentation, and Support.
- Reserved workbench routes: Cloud & Environments, Resources, Cost, Journeys, and Diagnostics; these must remain honest placeholders until source data and governed actions exist.
- Diagnose is attached to a concrete application, environment, and failed run; it is not a top-level generic assistant.
- Primary accent: `#001AFF`; success, warning, and error use independent semantic colors.
- Geometry source of truth: 8px minor grid, 32px cell, and 128px major grid.
- Grid coordinates own authored structure. UI rules reinforce existing coordinates rather than creating offset duplicates.
- Grid visibility is deliberately restrained: minor, cell, and major lines remain perceptible but substantially quieter than authored UI rules.
- Each visible structural line has one semantic owner; section boundaries are stronger than internal dividers.
- At 1920×1080 the app workspace authors a 1280px / 40-cell rail after a 256px sidebar and 32px gutter, leaving a deliberate 352px / 11-cell grid field on the right. Global pages begin at a 128px major axis. Smaller profiles adapt without horizontal overflow.
- Avoid nested canvases, card dashboards, cyber-blueprint styling, engineering-paper pastiche, and specimen-page composition.
- Demonstration data is synthetic and must not be presented as production truth.
- Use shadcn Base UI primitives for shared controls and overlays while preserving the square Blueprint form language.

## Brand Commitments

Product name: Atlas. Voice is precise, operational, and calm. The grid must be perceptible as the product's spatial language while remaining quieter than real UI rules.

## Evidence on Hand

- The Blueprint Grid V15 reference is a verified geometry implementation, not a page to copy.
- Its independent DOM, baseline, and raster validator defines the reference validation approach.
- The V15 Chromium DPR 2 report records 354 / 354 checks passed with 0 warnings.
- Referenced design conversation confirms that v15 is evidence for a validation approach, not a production design system; production alignment should be token-, font-, and primitive-level rather than copy-specific offsets.
- No customer, performance, pricing, or production endpoint claims are available.

## Product Principles

1. Coordinate before decoration.
2. Fast operational scanning before visual spectacle.
3. Dense where decisions happen; open where orientation benefits.
4. One structural meaning per line.
5. Responsive geometry serves the workspace rather than freezing it.

## Accessibility & Inclusion

Use semantic landmarks, visible focus, keyboard-operable controls, meaningful status text that does not rely on color alone, reduced-motion support, and mobile navigation without horizontal page scrolling.

# Behavior Changes

## Overview
This document tracks any intentional behavior changes introduced during the refactoring process.

## Changes

### Phase 1-2: Structural Extraction
**No behavior changes.** The extraction from monolithic HTML to modular CSS/JS files is a pure structural change. All code is loaded in the same order and executes identically.

#### HTML Changes (non-behavioral)
- Added `role="progressbar"` and ARIA attributes to loading element (accessibility enhancement, no visual change)
- Added `aria-live="polite"` to toast container (accessibility enhancement, no visual change)
- Removed emoji from `<title>` tag (cleaner title, no gameplay impact)
- Changed `<h1>` content from emoji-wrapped to plain text (visual only in loading screen)

#### Verification
All changes are pure structure/organization. The game logic, rendering, physics, and all player-facing behavior remain identical to the original `index (92).html`.

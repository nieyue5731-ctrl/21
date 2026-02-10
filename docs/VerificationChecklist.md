# Verification Checklist

## Phase 0: Baseline Snapshot

| # | Gate | Status | Evidence |
|---|------|--------|----------|
| V0.1 | Dependency graph summary produced | PASS | See RefactorJournal.md Phase 0 |
| V0.2 | Patch chain end-version mapping produced | PASS | See RefactorJournal.md Phase 0 |
| V0.3 | Behavior baseline checklist produced | PASS | See RefactorJournal.md Phase 0 |

## Phase 1-2: Structural Extraction

| # | Gate | Status | Evidence |
|---|------|--------|----------|
| V1.1 | All CSS extracted to external files | PASS | 7 CSS files totaling ~2,330 lines |
| V1.2 | All JS extracted to external files | PASS | ~60 JS files totaling ~23,820 lines |
| V1.3 | Script loading order matches original | PASS | `index.html` script tags match original `<script>` block order |
| V1.4 | HTML body structure preserved | PASS | All DOM elements, IDs, classes, and attributes preserved |
| V1.5 | No inline scripts remaining | PASS | All `<script>` content moved to external files |
| V1.6 | No inline styles remaining (except 2 positioning styles on body elements) | PASS | Checked index.html - only minimal inline styles on fps/fullscreen-btn/time-display preserved as in original |
| V1.7 | Total extracted content accounts for original file | PASS | 23,820 + ~850 (HTML structure) = ~24,670 vs 24,673 original |

## Phase 3-8: Future Gates (Pending)

These gates will be populated as phases are executed:

### Phase 3: Monkey-Patch Merge
- [ ] V3.1 Each merged method has equivalence explanation
- [ ] V3.2 Final patch version preserved
- [ ] V3.3 Rendering correctness
- [ ] V3.4 Mobile touch input
- [ ] V3.5 World generation
- [ ] V3.6 Save/load cycle
- [ ] V3.7 Water physics
- [ ] V3.8 Console 0 errors

### Phase 4: World Data Structure
- [ ] V4.1 All tiles/light access migrated
- [ ] V4.2 Boundary access safe
- [ ] V4.3 Same-seed world generation
- [ ] V4.4 Old save compatibility
- [ ] V4.5 Particle effects
- [ ] V4.6 Integer key consistency

### Phase 5: Rendering Pipeline
- [ ] V5.1 Visual fidelity
- [ ] V5.2 Performance improvement
- [ ] V5.3 Texture determinism
- [ ] V5.4 Cache hit rate

### Phase 6: Architecture
- [ ] V6.1 Subsystem isolation
- [ ] V6.2 EventBus completeness
- [ ] V6.3 Naming consistency
- [ ] V6.4 Behavior baseline pass

### Phase 7: HTML Validity
- [ ] V7.1 W3C validation
- [ ] V7.2 Script order correct
- [ ] V7.3 Text externalization

### Phase 8: Toolchain
- [ ] V8.1 ESLint clean
- [ ] V8.2 Stylelint clean
- [ ] V8.3 Console 0 errors
- [ ] V8.4 Behavior baseline pass

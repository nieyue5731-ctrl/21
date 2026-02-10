# Risk Register

## Phase 1-2: Structural Extraction

| # | Risk | Severity | Likelihood | Mitigation | Status |
|---|------|----------|------------|------------|--------|
| R1 | Script loading order change breaks initialization | HIGH | LOW | Preserved exact script tag order from original file. All `<script>` tags are synchronous (no defer/async). | Mitigated |
| R2 | CSS specificity changes due to file separation | MEDIUM | LOW | All CSS rules extracted verbatim without modification. External stylesheets load in same order as original inline `<style>` blocks. | Mitigated |
| R3 | Line extraction boundary off-by-one | MEDIUM | MEDIUM | Used grep to identify exact `<script>`/`</script>` boundaries. Verified total extracted lines vs original. | Mitigated |
| R4 | Missing code between script blocks | LOW | LOW | Verified total line count: 23,820 extracted from 24,673 original (difference is HTML structure). | Mitigated |
| R5 | Inline style on line 17 extraction failure | LOW | LOW | Extracted via sed, verified 12KB content present and formatted. | Mitigated |
| R6 | CORS/path issues when loading from file:// | MEDIUM | MEDIUM | All paths are relative. Game should work from any HTTP server. file:// protocol may have issues with some browsers - recommend using a local server. | Acknowledged |
| R7 | Original backup file included in commit | LOW | LOW | `index_original_backup.html` kept for reference. Can be removed in future cleanup. | Acknowledged |

## Future Risks (Identified but not yet active)

| # | Risk | Phase | Notes |
|---|------|-------|-------|
| F1 | Dead code removal breaks hidden dependency | Phase 1 | Must verify with grep/search before any deletion |
| F2 | Monkey-patch merge changes execution timing | Phase 3 | Most critical risk area |
| F3 | TypedArray world data breaks save compatibility | Phase 4 | Need migration layer |
| F4 | Rendering optimization changes visual output | Phase 5 | Need pixel comparison |

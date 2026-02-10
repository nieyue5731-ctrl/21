# Refactor Journal - Terraria Ultra Aesthetic Edition

## Phase 0: Baseline Snapshot

### Date: 2026-02-10

### Summary
Analyzed the original 24,673-line monolithic `index (92).html` file and established baseline understanding of architecture, dependencies, and patch chains.

### Original File Structure (approximate line ranges)
| Lines | Content |
|-------|---------|
| 1-2100 | CSS (6-7 independent `<style>` blocks with overlapping rules) |
| 2100-2520 | TU_Defensive IIFE (~400 lines) |
| 2520-2680 | Phase 3 modules (EventManager, ParticlePool, RingBuffer, PERF_MONITOR) |
| 2685-3130 | HTML body elements (Canvas, HUD, overlays, mobile controls) |
| 3135-4135 | Core namespace, Utils, DOM tools, PatchManager |
| 4140-4310 | GameSettings |
| 4314-4406 | Toast, FullscreenManager |
| 4409-5313 | AudioManager, UX/UI wiring |
| 5318-5660 | CONFIG, BLOCK constants |
| 5660-6760 | BLOCK_DATA, BLOCK_COLOR, BLOCK_HARDNESS lookup tables |
| 6760-8665 | WorldGenerator, NoiseGenerator, StructureLibrary |
| 8670-9340 | ParticleSystem, DroppedItem/Manager, AmbientParticles |
| 9347-9803 | Player |
| 9808-9992 | TouchController |
| 9997-11074 | Renderer (includes renderParallaxMountains) |
| 11079-11255 | CraftingSystem |
| 11258-11643 | SaveSystem |
| 11648-12139 | QualityManager |
| 12142-12258 | Minimap |
| 12261-12349 | Inventory CSS |
| 12352-13133 | InventoryUI |
| 13138-13413 | CraftingUI |
| 13418-13506 | InputManager |
| 13511-14501 | Game class (core loop, update, interaction, init, save/load) |
| 14507-22775 | Patch script layers (weather, canvas FX, worker client, structures, biomes, water, tile logic) |
| 22780-24438 | Water physics, TileLogicEngine, final patches |
| 24443-24673 | Bootstrap, final patches, health check |

### Dependency Graph Summary
- Global namespace: `window.TU` serves as the primary namespace
- Load order dependencies: TU_Defensive -> EventManager -> Core namespace -> Utils -> Settings -> UI -> Constants -> WorldGen -> Entities -> Renderer -> Game -> Patches -> Bootstrap
- Global variables: ~30+ window-mounted symbols (game, CONFIG, BLOCK, Utils, SafeAccess, PerfMonitor, TextureCache, etc.)
- Patch chain targets: `Renderer.prototype.renderWorld`, `Game.prototype._spreadLight`, `TouchController.getInput`, `Game.prototype.loop`

### Patch Chain End-Version Mapping
| Method | Final Version Location | Notes |
|--------|----------------------|-------|
| `_spreadLight` | Line 24499-24600 | BFS with Uint32Array visited stamps |
| `Renderer.drawTile` | Line 24487-24496 | Skip tiles with light <= 0.05 |
| `Game.loop` | Original in Game class | Patches removed (handled internally) |
| `TouchController.getInput` | Original in class | Duplicate removed |

### Behavior Baseline Checklist
- [ ] Loading screen with progress
- [ ] World generation (biomes, structures, caves)
- [ ] Player movement (walk, sprint, jump, coyote time)
- [ ] Mining and block placement
- [ ] Lighting system (BFS spread)
- [ ] Water physics
- [ ] UI (HUD, hotbar, inventory, crafting)
- [ ] Save/load (localStorage + IDB)
- [ ] Weather system
- [ ] Audio (WebAudio synthesized)
- [ ] Mobile controls (touch, joystick)
- [ ] Minimap
- [ ] Fullscreen toggle
- [ ] Toast notifications
- [ ] Performance auto-quality

---

## Phase 1-2: Structural Extraction

### Actions
1. Renamed `index (92).html` to backup, created modular `index.html`
2. Extracted 7 CSS files from 6+ inline `<style>` blocks
3. Extracted ~60 JS modules from inline `<script>` blocks
4. Created new `index.html` with proper HTML5 structure loading all external files
5. Maintained exact script loading order to preserve behavioral equivalence

### File Structure Created
```
index.html           - Clean HTML5 with external CSS/JS references
css/
  inline-ui.css      - Toast, overlay, top-button styles
  main.css           - Primary stylesheet (variables, reset, HUD, mobile, etc.)
  frost-theme.css    - Frosted glass UI theme
  performance.css    - Performance mode CSS overrides
  perf-optimization.css - Containment, GPU hints, reduced motion
  low-perf.css       - Low performance fallback
  inventory.css      - Inventory panel styles
js/
  core/              - Constants, utils, defensive, event system
  systems/           - Settings, save, audio, fullscreen, quality, weather, tile logic
  workers/           - Worker client
  engine/            - Game, renderer, world gen, noise, texture gen, patches
  entities/          - Player, particles, dropped items
  ui/                - Toast, hotbar, minimap, crafting, inventory
  input/             - Input manager, touch controller
  performance/       - Particle pool, perf monitor
  boot/              - Loading, bootstrap, health check
docs/                - Documentation
```

### Verification
- Total extracted lines: ~23,820 (from 24,673 original)
- Difference (~850 lines) accounts for HTML structure, script/style tags, and whitespace
- Script loading order preserved exactly as original

<div align="center">

# 🎮 THE FINAL EXPEDITION

**A cinematic third-person adventure in the browser. Follow a dead woman's letter into a hidden cloud-forest gorge, and find out why the 1958 expedition never came home.**

![The Final Expedition — main menu](docs/screenshots/main-menu.jpg)

### 🌐 [**Play now → thefinalexpedition.pages.dev**](https://thefinalexpedition.pages.dev)

`5 chapters + epilogue` · `Three.js` · `TypeScript` · `WebGL 2` · `Original story · procedural world · CC0 characters`

</div>

> 🚀 **v1.0: launched.** The whole story is playable in the browser, from the river landing to the last ribbon: five chapters and an epilogue, tested end to end. Hosted on Cloudflare Pages.

---

In 1958 the Aldercott Expedition disappeared into the mist of the Cordillera Velada, and the official record says an avalanche killed everyone. Sixty-eight years later, **Ines Kovač**, a former mountain-rescue climber, finds an unsent letter in her grandmother's handwriting. It is dated *three years after* her grandmother was declared dead.

With her old friend **Toby** guarding the boat and talking on the radio, Ines goes upriver to find out what really happened.

## ▶️ Play the Game

**Online:** open **https://thefinalexpedition.pages.dev** in a desktop browser with WebGL 2 (Chrome or Edge recommended). Nothing to install.

> Some school, office and ISP web filters block every `*.pages.dev` address. If the page won't open, try another network such as mobile data.

**Locally:**

```bash
npm install
npm run dev        # open http://localhost:5173
```

Click **New Expedition**, then click inside the game to capture the mouse. Headphones are recommended, because all of the sound is spatial and procedurally synthesized.

When a chapter ends, **Continue** takes you into the next one with your finds carried over. **Chapters** on the main menu lists every chapter you have reached. To open them all straight away, use `http://localhost:5173/?chapters=all`.

<details>
<summary>Other commands</summary>

| Command | What it does |
|---|---|
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm test` | Unit tests (Vitest) |
| `npm run playtest` | Automated end-to-end playthrough in headless Chrome (needs `npm run dev` running; set `TFE_URL` if not on port 5173) |
| `npm run test:collision` | Collision and camera integrity checks, including a 3,000-move collision sweep (needs `npm run dev`) |
| `npm run test:anim` | Foot IK on slopes + head look-at checks (needs `npm run dev`) |
| `npm run test:chapters` | Automated playthroughs of Chapters 2–5 and the epilogue, plus chapter-to-chapter flow (needs `npm run dev`) |
| `node tools/voice/generate.mjs` | Re-voice changed or new dialogue lines with Kokoro-82M (needs `kokoro-js` installed in `../_tools/voice`; only changed lines are regenerated) |
| `node scripts/hero-frames.mjs <id> [preset]` | Capture a chapter's PRD §55 hero frames (no UI) plus per-frame draw/triangle counts |
| `node scripts/softlock-test.mjs` | Force a death at every checkpoint of Chapters 2–5 + epilogue and verify the respawn |
| `npm run shots:chapter -- <id>` | Screenshot every checkpoint of a chapter into `playtest-output/` |
| `blender -b -P tools/character/build_simple.py -- tools/character/simple/<id>.json` | Rebuild a character GLB (`ines`, `toby`, `corwin`, `dace`, `elder`); add `--previews-only` for review renders only |
| `node scripts/cast-shots.mjs` | In-game close-ups of the supporting cast (needs `npm run dev`) |
| `node scripts/water-shots.mjs` | Water before/after comparison shots (needs `npm run dev`) |
| `http://localhost:5173/?debug` | FPS / draw-call overlay + automation hooks |

</details>

---

## 🎬 About the Game

*The Final Expedition* is a story-driven exploration and traversal adventure: climbing, ancient puzzles, and cinematic moments. **The whole game is playable from start to finish.**

| | Chapter | What happens |
|---|---|---|
| 1 | **The Discovery** | Dusk. The river landing, the abandoned 1958 Camp Four, the red-rock cliff, and the Gate of the Watching Sun (drum puzzle). |
| 2 | **Into the Unknown** | Dawn on the city's upper terraces. Rappel, a wall climb, a 1958 rope bridge, an aqueduct ledge, Marta's photo cache, a sluice-gate puzzle, and the aqueduct collapsing under your feet. |
| 3 | **The Hidden Path** | Inside the sun-shafts. Bronze mirrors and beams of real sunlight, the Hall of the Three Houses, fresh boot prints, a drilled charge-hole. Toby joins you and reads the inner wall. |
| 4 | **The Expedition** | Corwin's camp on the great bridge, the betrayal, Dace's blast, and an escape across a bridge breaking span by span through rockfall. |
| 5 | **The Final Expedition** | Marta's 1979 recording. Dace takes the Lens, and the Sunlock starts to fail: re-seat the Lens and aim three beams home before the sanctum floods, with Toby on a rope working the high mirror. |
| — | **Epilogue: Tamsa Alta** | The highland village, Doña Ayme and Marta's photograph, the letter, and a new ribbon at the foot of the trail. |

**The objective:** follow the trail of the 1958 expedition through the valley and reach whatever they were looking at on the ridge.

**The gameplay loop:**
1. **Explore** a hand-built dusk jungle valley, guided by landmarks, faded red cloth ribbons and a minimap objective marker.
2. **Investigate** the abandoned 1958 Camp Four, reading Marta's journal pages and examining what the expedition left behind.
3. **Climb** the red-rock cliff: wall climbs, ledge hangs and shimmies, a narrow ledge along the rock face, a jump across a broken stair, and a vault.
4. **Solve** the Gate of the Watching Sun by *observation* rather than guessing.
5. **Witness** the payoff in skippable cinematic sequences that blend back into gameplay.

The whole story, including characters, history, the artifact, the ending and unresolved mysteries, is kept in [`STORY_BIBLE.md`](STORY_BIBLE.md).

---

## ✨ Features

**Gameplay**
- 🧗 **Traversal system:**
  - wall climbing, and ledge hang / shimmy / climb-up;
  - a narrow ledge you edge along facing the rock;
  - an assisted gap jump, and a contextual vault;
  - hard landings;
  - lethal falls, which fade out and respawn you at the last checkpoint.
- 🧩 **Observation puzzle:** three rotating glyph drums. The clues are a rain-damaged sketch, carved murals, and the real position of the setting sun. Timed hints escalate if you get stuck.
- 📜 **Collectibles & journal:** three of Marta's journal pages and one Ysharu relic, readable in an in-game journal. Page 2 includes her sketch of the gate.
- 🎥 **Four cinematic sequences:**
  - the opening flyover;
  - a sighting through the 1958 surveyor's instrument (a theodolite);
  - the gate opening;
  - the city reveal.

  All four are letterboxed with depth of field, can be skipped by holding SPACE, and blend back into gameplay.
- 💬 **Subtitled dialogue & radio chatter** between Ines and Toby, triggered by where you go and what you examine.

**Systems**
- 🏃 **Third-person controller:**
  - acceleration and turning, sprint;
  - jump with coyote time and input buffering;
  - fall and landing states;
  - a custom kinematic capsule with step-up, ground snapping and slope limits;
  - frame-rate-independent simulation: substepped at ≤ 1/60 s, so it behaves the same at 15, 60 or 144 FPS.
- 🧱 **Collision:**
  - authored collision proxies: boxes for walls, ruins and props, cylinders for trunks;
  - boulder proxies fitted automatically to each rock's real mesh bounds;
  - smooth sliding along obstacles, and refuses to enter gaps narrower than the player;
  - teleports and landings always push the player clear of geometry;
  - verified by an automated sweep of 3,000 moves against every collider (worst overlap ≤ 1 cm);
  - decorative foliage deliberately has no colliders.
- 📷 **Third-person camera:**
  - shoulder offset;
  - lag on following you;
  - a multi-ray spring arm that pulls in smoothly when an obstacle is in the way, plus a shoulder probe so it never ends up behind a wall;
  - eased blends into and out of cinematics;
  - different framing for exploring, climbing and ledges;
  - wider field of view while sprinting;
  - camera shake.
- 🌿 **Interactive foliage:** grass, ferns and broadleaf plants bend away from the player and spring back. This is done in the shader, with no physics.
- 🗺️ **Minimap:**
  - rotates with the camera;
  - pulsing objective marker, with an arrow on the rim when it's off the map;
  - dots for places you've discovered;
  - can be turned off in settings.
- 💾 **Save system:**
  - autosaves at every checkpoint and whenever you leave or hide the tab;
  - manual save from the pause menu;
  - saves are versioned, with migrations;
  - **Continue** restores your exact position, puzzle state, collectibles and story progress.
- ⏸️ **Pause / resume:** freezes all game time exactly where it was, including cinematics, timers and particles, with a blurred backdrop and ducked audio.

**Audio & visuals**
- 🔊 **Fully synthesized audio:**
  - layered ambience: wind, insects, birds, frogs, drips;
  - spatial river and waterfall sound;
  - footsteps that change with the surface;
  - stone-mechanism sounds;
  - an adaptive score that shifts between explore, tension, wonder and title moods.
- 🌅 **Cinematic rendering:**
  - HDR pipeline with ambient occlusion, bloom and ACES tone mapping;
  - colour grading, film grain and vignette;
  - height fog that glows toward the sun;
  - fake volumetric light shafts, a procedural sky, and dynamic sun shadows.
- 💧 **Water** (MEDIUM preset and above):
  - you see the stones and riverbed through the surface, bent by the ripples;
  - shallow water is clear and deep water turns green-teal, coloured by its real depth;
  - screen-space reflections of the rocks, walls and light around it;
  - broken white foam where the water meets rock, banks and Ines's legs;
  - waterfalls that let the rock show through their thin parts, with droplets, splash, mist and ripples on the pool.
- 🧑‍🤝‍🧑 **A distinct cast:** Ines, Toby, Corwin, Dace and Doña Ayme each have their own outfit, face shape, build, hair, skin tone and eye colour, all sharing one skeleton and 39 animation clips.
- ⚙️ **Graphics presets LOW / MEDIUM / HIGH / ULTRA:**
  - every preset uses **dynamic resolution** to hold its frame-time target (LOW 30 fps, MEDIUM 50, HIGH/ULTRA 60);
  - LOW cuts the real costs found by profiling: resolution, alpha-tested foliage overdraw and tree shadows;
  - HIGH is also adaptive: it steps shadows and AO down, and back up, with the real frame rate;
  - ULTRA is opt-in and experimental, for powerful GPUs;
  - on first launch, a default preset is picked from a check of your GPU.
- 🚀 **Performance:**
  - instanced, chunked vegetation that switches to simpler models with distance;
  - tiled terrain with distance-based detail;
  - merged static props;
  - GPU-animated particles;
  - chapters loaded only when needed.
  - Measured performance (always quoted with hardware, resolution and preset):

    | Machine | Preset | Resolution | FPS |
    |---|---|---|---|
    | Intel UHD Graphics laptop (Windows, Chrome/D3D11) | LOW | 1280×720 | 31–43 (dynamic res 63–71%) |
    | Intel UHD Graphics laptop | MEDIUM / HIGH | 1280×720 | 17–27 (below target: these presets are meant for mid/high-end GPUs) |
    | Apple M5 (earlier build) | HIGH | — | ~60 |
- ⚙️ **Settings:**
  - graphics: quality, field of view, camera shake, minimap, subtitles;
  - audio: master, music, effects and ambience volume;
  - controls: mouse sensitivity, invert Y, key rebinding.

---

## 🕹️ Controls

| Action | Keyboard / Mouse |
|---|---|
| Move | `W` `A` `S` `D` (or arrow keys) |
| Camera | Mouse *(click the game to capture it)* |
| Sprint | `Shift` |
| Jump · climb up from a hang | `Space` |
| Interact · start a climb · turn a drum · pick up | `E` or Left click |
| Climb / shimmy on walls and ledges | `W` `A` `S` `D` |
| Let go / drop | `C` or `Ctrl` |
| Journal | `J` or `Tab` |
| Pause | `Esc` or `P` |
| Skip cinematic | Hold `Space` |

All keys except `Esc` can be rebound in **Settings → Controls**.

**Gamepad** (standard mapping: Xbox, PlayStation and most others): left stick moves, right stick looks, **A/Cross** jump, **X/Square** interact, **B/Circle** let go, **LB or L3** sprint, **Start** pause, **Back/Share** journal. Hold **A** to skip cinematics.

---

## 🌎 World & Environment

Chapter 1 takes place in the lower Sael valley at dusk, just after rain. It is a fictional cloud-forest range, the Cordillera Velada, where the Ysharu, a vanished civilisation of astronomers and water engineers, carved their last city into a gorge.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/river-landing.jpg" alt="River landing"/></td>
<td width="50%"><img src="docs/screenshots/toby-campfire.jpg" alt="Toby at the campfire"/></td>
</tr>
<tr>
<td><em>The river landing, where the expedition begins.</em></td>
<td><em>Toby, "heroically guarding the boat".</em></td>
</tr>
</table>

**The route**, from south to north:

- **The river landing:** Toby's boat, his campfire, and the start of the trail.
- **The jungle trail:** buttress-root trees, ferns, fireflies, drifting mist, and carved Ysharu stones marking the way.
- **Camp Four:** the expedition's abandoned 1958 camp. Collapsed tents, dinner still set on the stove, crates stencilled *ALDERCOTT 1958* and chalked *DO NOT SHIP*, and a surveyor's theodolite still aimed at the ridge.
- **The red-rock cliff and waterfall:** a climbing route marked with pitons and red ribbons that turn out to be *newer* than 1958.
- **The Gate of the Watching Sun:** a sealed ridge-top gate with glyph drums, murals of the sun's path, and the initials *M.K.* scratched into its base.
- **The Hollow Meridian:** a city of terraces, stairways, an aqueduct and a sun tower, glimpsed through the mist of the gorge.

> 🌅 *The sun really does set on your left when you face the gate. That is one of the puzzle's clues.*

---

## 🎥 Screenshots

### Exploration
<table>
<tr>
<td width="50%"><img src="docs/screenshots/jungle-trail.jpg" alt="Jungle trail"/></td>
<td width="50%"><img src="docs/screenshots/camp-four.jpg" alt="Camp Four"/></td>
</tr>
<tr>
<td><em>Following the trail cut long after 1958.</em></td>
<td><em>Camp Four, abandoned in a hurry.</em></td>
</tr>
</table>

### Traversal
<table>
<tr>
<td width="50%"><img src="docs/screenshots/cliff-climb.jpg" alt="Climbing the red-rock cliff"/></td>
<td width="50%"><img src="docs/screenshots/narrow-ledge.jpg" alt="Narrow ledge traversal"/></td>
</tr>
<tr>
<td><em>Climbing the red-rock cliff along the ribbon route.</em></td>
<td><em>Hugging the wall on the narrow ledge.</em></td>
</tr>
</table>

### Environment
<table>
<tr>
<td width="50%"><img src="docs/screenshots/waterfall.jpg" alt="Waterfall"/></td>
<td width="50%"><img src="docs/screenshots/gate-drums.jpg" alt="Gate of the Watching Sun"/></td>
</tr>
<tr>
<td><em>The falls at the foot of the cliff.</em></td>
<td><em>The Gate of the Watching Sun and its three drums.</em></td>
</tr>
</table>

### Special Moments
<table>
<tr>
<td width="50%"><img src="docs/screenshots/gate-opening.jpg" alt="The gate opening"/></td>
<td width="50%"><img src="docs/screenshots/city-reveal.jpg" alt="The Hollow Meridian"/></td>
</tr>
<tr>
<td><em>The drums lock and the gate begins to sink.</em></td>
<td><em>"Toby… there's a whole city down there."</em></td>
</tr>
</table>

### Later Chapters
<table>
<tr>
<td colspan="2"><img src="docs/screenshots/flooded-passage.jpg" alt="Chapter 5 flooded passage"/></td>
</tr>
<tr>
<td colspan="2"><em>Chapter 5: wading the flooded passage. The water shows the stones beneath it and reflects the walls.</em></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/corwin-camp.jpg" alt="Corwin at his camp"/></td>
<td width="50%"><img src="docs/screenshots/ayme-village.jpg" alt="Doña Ayme in Tamsa Alta"/></td>
</tr>
<tr>
<td><em>Chapter 4: Corwin waiting at his camp on the great bridge.</em></td>
<td><em>Epilogue: Doña Ayme hands over Marta's photograph.</em></td>
</tr>
</table>

### The Cast
<img src="docs/screenshots/cast.jpg" alt="Ines, Toby, Corwin, Dace and Doña Ayme"/>

<em>Left to right: Ines, Toby, Corwin, Dace and Doña Ayme (Blender look-dev renders of the in-game models).</em>

### UI
<table>
<tr>
<td width="50%"><img src="docs/screenshots/intro-title.jpg" alt="Intro title card"/></td>
<td width="50%"><img src="docs/screenshots/journal.jpg" alt="Journal"/></td>
</tr>
<tr>
<td><em>The opening flyover and title card.</em></td>
<td><em>Marta's journal, with the rain-damaged sketch of the gate.</em></td>
</tr>
</table>

<sub>Screenshots are real in-engine captures on the HIGH preset. The Chapter 1 shots (1600×900) are regenerated with <code>node scripts/readme-shots.mjs</code>, and the later-chapter shots (1280×720) with <code>node scripts/hero-frames.mjs &lt;chapter&gt;</code>, while the dev server is running.</sub>

---

## 🧩 Technical Details

| Technology | Used for |
|---|---|
| **[Three.js](https://threejs.org/)** `0.186` | The rendering engine: scene graph and PBR materials, instancing, shadows, and the post-processing chain (EffectComposer, GTAO, bloom, SMAA/FXAA, output pass). It also loads GLTF/GLB models (with DRACO, Meshopt and KTX2 support) and plays skeletal animation. |
| **TypeScript** `7` | The entire game codebase, in strict mode. |
| **Vite** `8` | Development server, hot reload, production bundling, and code splitting that loads chapters on demand. |
| **WebGL 2 / GLSL** | Custom shaders: triplanar rock with moss and wetness, terrain texture blending, wind and player-push foliage, water, waterfall, sky, height fog, particles, light shafts, depth of field and colour grading. |
| **Web Audio API** | Every sound is synthesized live: noise-based ambience, spatial emitters, one-shot sound effects, a generated reverb and the adaptive music. |
| **HTML / CSS** | Menus, HUD, subtitles, journal, settings and minimap (a 2D canvas). |
| **localStorage** | Versioned save slots and settings. There is no backend. |
| **Blender** `4.5` *(build only)* | Runs headless to assemble, recolour, reshape, animate and export the five character GLBs (`tools/character/`). |
| **Cloudflare Pages** | Hosting: builds and serves the static site from the GitHub `master` branch. |
| **Playwright** *(dev only)* | An automated Chapter 1 playtest (52 checks), a collision test (14 checks), animation checks (15: hands and feet stay on their holds, no pose drift, leap and air steering), playthroughs of every later chapter (Chapters 2–5 + epilogue, 56 checks), a chapter-flow test (8), a production-build test served from a sub-folder (6), and frame-by-frame animation contact sheets (`npm run anim:sheet`), plus screenshot and performance scripts. They run in installed Chrome with the right GPU backend for each OS, and wait in *game* time, so results don't depend on GPU speed. |
| **Vitest** *(dev only)* | Unit tests for the motor, collision, puzzle, traversal data, input, cinematics and quality systems (`npm test`). |

**Almost everything visible and audible is generated by project code**: terrain, vegetation, ruins, props, sound and music. The exceptions are all free and openly licensed:
- **Characters** are assembled from Quaternius' CC0 character kits by the Blender pipeline in `tools/character/`.
- **Voices:** every line of dialogue is voiced, synthesized offline with the open Kokoro-82M voice model (Apache-2.0) by `tools/voice/generate.mjs`.
- **Surface textures** (cliff, stone, ground, grass and bark) come from ambientCG's CC0 scans, prepared by `tools/textures/build_textures.py`.

See [`ASSET_LICENSES.md`](ASSET_LICENSES.md).

---

## 🏗️ Architecture

```mermaid
flowchart TD
    main["main.ts: boot, GPU probe, picks a quality preset"] --> Game
    Game["Game: state machine (boot · menu · playing · paused · journal · transition · ended) + main loop"] --> Clock["GameClock: pausable, time-scaled"]
    Game --> Input["InputManager: keyboard/mouse, gamepad, touch → actions"]
    Game --> CM["ChapterManager: lazy-loads one chapter at a time (dynamic import)"]
    CM --> Ch["Chapter (ChapterBase + LevelKit): world build, triggers, puzzles, NPCs, cinematics"]
    Game --> Player["Player: traversal state machine + CharacterMotor + CameraRig"]
    Game --> Sys["Systems: Dialogue · Interaction · Audio · Save · Quality/DynamicResolution"]
    Ch -. "EventBus (checkpoint, puzzle, collectible…)" .-> Sys
    Game --> R["Renderer + PostFX"]
```

- **The main loop.** Each frame reads input, then advances the simulation in fixed substeps of at most 1/60 s: player, then chapter, then dialogue and interaction. Movement and puzzles therefore behave the same at 15 or 144 FPS. The camera, animation and rendering run once per frame after that.
- **Chapters are plug-ins.** Each one implements the `Chapter` interface (load, build, update, checkpoints, hero frames, minimap) on top of `ChapterBase`, and builds its world with the shared `LevelKit` toolbox: terrain, rocks, ruins, vegetation and water. `ChapterManager` loads only the chapter you are in, so the first download stays small.
- **Systems talk through events.** Chapters emit events such as `checkpoint`, `puzzle:solved` and `collectible:found`. Saving, the HUD, the journal and the audio react to them, so chapters never reach into UI code.
- **State is snapshot-based.** Anything that must survive a save registers as a `Persistable` in the `StateRegistry`. A save is a versioned snapshot with migrations, kept in `localStorage`; there is no backend.
- **The render pipeline.** On MEDIUM and above, each frame renders in two passes:
  1. Solid geometry is drawn first, and its colour and depth are copied.
  2. Water, glass and other transparent surfaces are drawn on top, using those copies for refraction, depth-based colour, foam and screen-space reflections.

  Post-processing comes next: GTAO, bloom, height fog, depth of field, grading and SMAA/FXAA. Dynamic resolution holds each preset's frame-rate target.
- **Characters share one rig.** All five characters use the same UE-style 65-bone skeleton. A single animation driver plays the shared clips, and foot IK, look-at and additive layers sit on top.

## 🛠️ How We Built It

1. **Story first.** The plot, characters, history and ending were locked in [`STORY_BIBLE.md`](STORY_BIBLE.md) before any level was built.
2. **A world from code.** Every level is generated in TypeScript: heightfield terrain, procedural rock and ruin kits, instanced vegetation, and hand-placed traversal data (climb walls, ledges, jumps). Custom GLSL shaders cover rock, foliage, sky, fog, water and waterfalls.
3. **Characters in Blender.** `tools/character/build_simple.py` runs Blender headless. For each character it:
   - assembles a body from Quaternius' CC0 outfit pieces, heads and hairstyles, mixing pieces so no two people share a silhouette;
   - recolours the textures selectively, so leather and buckles keep their detail;
   - warps the face shape and body build;
   - paints age creases for Doña Ayme;
   - retargets 39 animation clips and exports a GLB.

   Each character is a small JSON spec in `tools/character/simple/`.
4. **Voices.** Each line of dialogue is synthesized offline with Kokoro-82M (`tools/voice/generate.mjs`). Only changed lines are regenerated.
5. **Tested by robots, judged by eye.** Playwright plays the game in real Chrome: an end-to-end Chapter 1 playthrough, playthroughs of every later chapter, collision sweeps, animation checks, softlock and respawn tests at every checkpoint, and a production-build test. Vitest covers the core systems. Every visual change is also judged on before/after screenshots and contact sheets, not only on passing tests.
6. **Deployment.** The game is a static site. Cloudflare Pages is connected to this GitHub repo and rebuilds on every push to `master` (`npm run build` → `dist/`), serving it at **https://thefinalexpedition.pages.dev**.

---

## 📁 Project Structure

```text
the-final-expedition/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── STORY_BIBLE.md            # locked story: characters, history, chapters, ending
├── ASSET_LICENSES.md
├── docs/screenshots/         # README images (real in-engine captures)
├── public/
│   ├── assets/models/characters/  # the five character GLBs (built by tools/character)
│   ├── assets/textures/      # ambientCG CC0 surface sets (web-sized)
│   ├── assets/voice/         # synthesized dialogue lines
│   └── decoders/             # DRACO / Basis decoders (copied on dev/build)
├── tools/
│   ├── character/            # Blender pipeline + one JSON spec per character
│   ├── textures/             # ambientCG → web texture sets
│   └── voice/                # Kokoro-82M dialogue synthesis
├── scripts/
│   ├── playtest.mjs            # end-to-end automated playthrough
│   ├── audit-chapters.mjs      # per-chapter render/geometry/console audit
│   ├── hero-frames.mjs         # fixed no-UI shots per chapter + budgets
│   ├── readme-shots.mjs        # captures the Chapter 1 README screenshots
│   └── …                       # chapter, collision, softlock, water and cast test scripts
└── src/
    ├── main/          # boot, Game loop & state machine, pausable GameClock
    ├── chapters/      # Chapter interface, ChapterManager, registry
    │   ├── common/    # ChapterBase (shared chapter plumbing) + LevelKit (level-building toolbox)
    │   ├── ch1/       # "The Discovery": layout, world build, gorge city, logic & cinematics
    │   ├── ch2/ … ch5/  # "Into the Unknown" … "The Final Expedition"
    │   └── epilogue/  # "Tamsa Alta"
    ├── actors/        # NPC actors (walk paths, follow routes, poses)
    ├── player/        # player controller + traversal state machine
    ├── physics/       # heightfield, collision world, kinematic character motor
    ├── traversal/     # authored climb surfaces, ledges, narrow ledges, vaults, jumps
    ├── camera/        # third-person camera rig
    ├── cinematic/     # sequences + cinematic director
    ├── animation/     # asset-agnostic animation driver, additive layers, avatar
    ├── puzzles/       # puzzle base, rotating drums, sluice toggles, light-beam mirrors
    ├── interaction/   # contextual "E" interactions
    ├── story/         # dialogue system, collectibles, chapter dialogue
    ├── render/        # renderer, post-FX, sky, height fog, materials, procedural textures
    ├── world/         # terrain, rocks, vegetation, water, waterfall FX, particles, props
    ├── audio/         # audio engine, SFX, ambience, adaptive music
    ├── input/         # action-based input manager + device providers
    ├── save/          # save schema, migrations, save manager, settings
    ├── state/         # Persistable systems registry + snapshots
    ├── assets/        # asset manager + character manifest
    ├── systems/       # events, quality presets, perf monitor, noise, pooling
    ├── ui/            # loading, menus, settings, HUD, minimap, journal
    └── debug/         # ?debug automation hooks
```

---

## 🧭 Roadmap & Known Limitations

- **Story drafts:** the Chapter 2–5 and epilogue beats, collectible text, Marta's recording and the letter are logged in `STORY_BIBLE.md` §14 as rev 1.2 **drafts** awaiting the owner's review.
- **Visual polish:** Chapter 1 has had the most polish. The later chapters use the same systems and materials, but their hero assets (sculpted cliffs, bespoke props) are still procedural blockouts.
- **Characters** are stylised (Quaternius kits) and have no facial animation.
- **Waterfalls** still read as one bright sheet; layered sheets and impact foam are the next water upgrade.
- **Browsers:** tested in Chrome. Firefox and Safari have not been verified.
- **Networks:** some school, office and ISP filters block `*.pages.dev`; a custom domain would avoid that.

<div align="center">

---

*Original story, characters, world and assets. Not affiliated with any existing game franchise.*

</div>

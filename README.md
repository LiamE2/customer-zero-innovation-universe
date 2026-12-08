# Customer Zero: Innovation Universe

> "Every idea is a star. Every innovation is a destination."

An interactive 3D galaxy that turns Engage Squared's real Customer Zero Idea
Gallery into an explorable universe — built for discovery, collaboration and
storytelling, not as a replacement for the Idea Gallery itself.

**Scope note:** per direction during build, this prototype is **view +
feedback/support only**. There is no "submit a new idea" flow — employees
explore the 46 real ideas already in the gallery, and can support them,
suggest improvements, or leave feedback (saved locally for this demo only).

---

## 1. Quick start

This machine has no Node.js or Python installed, so a tiny PowerShell static
server is included (native ES modules can't load over `file://`).

```powershell
cd CustomerZero-InnovationUniverse
powershell -ExecutionPolicy Bypass -File .\serve.ps1
# then open http://localhost:8787/
```

If port 8787 is busy: `.\serve.ps1 -Port 9090`. If Node or Python *is*
available wherever this is deployed next, any static file server works
equally well (`npx serve`, `python -m http.server`, IIS, Azure Static Web
Apps, etc.) — there is no server-side logic at all.

Best viewed in a recent Chrome or Edge (desktop). A debug handle,
`window.__cz`, is exposed in the console for QA/demo scripting
(`__cz.spotlight.run(ideaId)`, `__cz.appState`, etc.) — harmless, read/trigger
only, safe to leave in place.

---

## 2. What's real vs. what's demo — the honesty model

This is the single most important design decision in the build, so it's
documented up front.

**Captured from the live Idea Gallery** (`https://ai-frontdoor.azurewebsites.net/ideas`,
signed in, 8 Dec 2026 — see `js/data/realIdeas.js` header for provenance):
all **46 ideas**, with their real `title`, AI-generated `summary`, and the six
real submission sections (*Who it helps, Problem, Value, Tools and data,
Current process, New process*).

**What the live site does *not* expose** (confirmed by inspecting the
authenticated gallery and detail pages): contributor/submitter name,
submission date, lifecycle/status, vote counts, a structured comment or
contribution list, and structured blockers. **The prototype never invents
these.** Concretely:

| Feature | Source |
|---|---|
| Category / cluster | Derived by explicit keyword matching against each idea's real text (`js/data/categories.js`). Not an official taxonomy. |
| Related ideas / constellation lines | Explicit keyword + category overlap (`js/data/enrich.js`). Not AI similarity. |
| Risk / challenge asteroids | **Verbatim quoted** from the idea's own "Value" text, wherever a contributor wrote a "Risk:" note (8 of 46 do). Not fabricated. |
| Lifecycle stage (default view) | Every idea shows **"Submitted"** — the only status we can honestly confirm. |
| Lifecycle stage (Demo lifecycle preview, opt-in) | A clearly-labelled, deterministic **simulated** stage per idea, for storytelling only. Toggled off by default; a persistent banner appears whenever it's on. |
| Votes / supports / feedback / suggestions | 100% session-local (`localStorage`, key `cz_universe_demo_v1`). Every action explicitly tells the user it is *"saved on this device only — not sent to the live Idea Gallery."* |
| Hall of Innovation | Honest empty state by default ("no ideas have reached Implemented status yet"); only shows cards when Demo lifecycle preview is on, clearly marked SIMULATED. |

This lets the experience be fully honest by default, while still being able
to demonstrate the complete lifecycle storytelling vision (golden
"implemented" stars, the supernova celebration, a populated Hall of
Innovation) on demand for presentations — see §6.

---

## 3. Architecture

Plain ES modules, no build step, no framework. Three.js is loaded from
jsdelivr via an import map (see `index.html`).

```
index.html                 DOM skeleton + import map + CSS links
serve.ps1                  Static file server (no Node/Python needed)
assets/e2-logo-white.svg   Real Engage Squared logo (used in Mission Control)

css/
  theme.css                Design tokens (colours, type, radii, motion)
  base.css                 Reset, layout scaffolding, focus states
  components.css           Every UI surface (HUD, panel, legend, modals...)
  animations.css           Keyframes: intro, cursor, toasts, warp, supernova

js/
  three-deps.js            Single pinned Three.js version + addons, re-exported
  main.js                  Composition root — wires every module together

  data/
    realIdeas.js            Machine-generated from the live scrape (DO NOT hand-edit)
    categories.js            10+1 keyword-matched clusters + classifier
    enrich.js                Derives category/related/risk/seed/simulatedStage

  core/
    state.js                 Central reactive-ish store (ideas, filters, selection)
    sessionStore.js          localStorage-backed demo interactions + badges
    utils.js                 DOM/tween/easing/formatting helpers (XSS-safe)

  galaxy/                    The Three.js engine
    textures.js               Procedural canvas textures (no image assets)
    constellations.js         Cluster layout math + relation-line data
    starfield.js               Background stars + nebula backdrops
    ideaStar.js                 Per-idea star: core/halo/size/pulse/reveal
    satellitesAndAsteroids.js   Contribution satellites + risk asteroids
    cameraRig.js                 OrbitControls + cinematic flyTo + warp hook
    spotlightRocket.js            3D rocket flight for Mission Spotlight
    galaxyApp.js                   Scene/renderer/bloom/picking/render loop

  intro/
    audioEngine.js            Synthesized Web Audio (no external audio files)
    introCanvas.js             2D particle backdrop for the launch sequence
    launchIntro.js              Sequencing, skip, session-guard, replay

  cursor/
    rocketCursor.js            DOM rocket cursor, scoped to the galaxy viewport

  ui/
    toastAndModals.js, tooltip.js, ideaPanel.js, legend.js,
    missionControl.js, hallOfInnovation.js,
    missionSpotlightAndPresentation.js, badges.js, accessibility.js
```

Why no bundler: this needs to run instantly on a machine with nothing
pre-installed, and be easy for any future developer to open and read one
file at a time. If this graduates into the real Front Door codebase (a
Next.js app), these modules map cleanly onto components/hooks — see §5.

---

## 4. Design explanation

**Brand source.** Section 16 of the brief asked us to inspect the real
Front Door before inventing a theme. We did (signed in, 8 Dec 2026) and
pulled genuine computed styles: header/primary surface `#12134B`, CTA green
`#21C795`, active-link blue `#165AF1`, muted text `#D9DBF5`, logo accents
`#B0231B` / `#DD3027`, Montserrat (800 weight headings), 16px corner radius.
Those are the literal tokens in `css/theme.css` — nothing was invented. The
deep indigo already *reads* as "space", which made the cosmic extension
(gold/purple/teal for lifecycle, 11 cluster colours) feel like a natural
continuation of the existing brand rather than a departure from it.

**Visual language → meaning, not decoration.**
- **Star size** grows (log-scaled, capped) with real session engagement —
  framed in the Legend as "engagement", never "value" or "importance", per
  the brief's explicit caution against implying popularity = quality.
- **Pulsing** = activity in the last 90 seconds of *this* session.
- **Halo colour** is deliberately bifurcated: a neutral teal "engagement
  glow" in the honest default view, vs. the brief's blue/purple/gold stage
  palette *only* inside the clearly-banner opt-in Demo preview. This was the
  trickiest design decision in the whole build — see §2.
- **Satellites** (green/teal/rose spheres) = your support / improvement /
  feedback; beyond 6 they collapse into a soft ring (brief's "smart
  scaling"), with the full itemised list always available in the idea panel.
- **Asteroids** = a real, quoted risk sentence from the idea's own Value
  text. Acknowledging one plays a tasteful break-apart burst — explicitly
  local/demo, never implying the real blocker was resolved.

**Interaction model.** Orbit/zoom/pan (desktop mouse, touch pinch/drag) via
three.js `OrbitControls` with damping and a 14-560 unit zoom clamp, slow
idle auto-rotate that pauses on interaction. The rocket cursor is DOM-based
and scoped only to the galaxy canvas (`#galaxy-viewport.rocket-cursor-active`)
— menus, forms and the idea panel always keep the normal system cursor and
full keyboard operability, per the brief's explicit accessibility carve-out.
Camera moves are a hand-rolled tween (no extra dependency) with a warp-speed
CSS flourish on long jumps between clusters, both fully skipped under
`prefers-reduced-motion`.

**Cinematic opening.** Countdown → ignition (synthesized rumble, optional,
off by default) → ascent → galaxy reveal, ~9-10s, with an always-visible Skip
Intro. A `sessionStorage` guard means it never replays uninvited within the
same tab session; "Replay launch sequence" in Mission Control re-runs it on
demand for presentations. The "Innovation Big Bang" concept (stars cascading
in from nothing, with the two scripted captions) plays once per session,
staggered per-star by a deterministic seed so it looks organic rather than a
single pop.

---

## 5. Integration guidance (Phase 2 → 3)

**What we checked.** Signed into the real Front Door and inspected the
`/ideas` list and `/ideas/{id}` detail pages as a normal authenticated user.
No public REST/GraphQL API was discoverable from the client; the app is a
server-rendered Next.js app (`/_next/static` chunks, RSC fetches for
navigation) with **no exposed vote, comment, status or contributor data** in
the HTML it sends to the browser, even to a signed-in user. We did not
attempt to find or call any private/internal API — that would require
coordination with whoever owns that codebase.

**Recommended path to a real Phase 3 integration:**
1. Ask the Front Door team for either (a) a small internal read API
   (`GET /api/ideas`, `GET /api/ideas/{id}`) returning JSON with the fields
   this prototype needs — crucially including real `status`, `votes`,
   `contributorName` (if P&C/privacy allows), `submittedAt`, and a
   structured `comments`/`contributions` array — or (b) a scheduled export
   (e.g. nightly JSON blob to the same storage account) this galaxy can
   fetch.
2. Replace `js/data/realIdeas.js` with a `fetch()` call to that endpoint;
   everything downstream (`enrich.js`, the whole galaxy/UI layer) already
   expects exactly this shape and needs **no other changes** — that
   separation was a deliberate architecture goal.
3. Once real `status` exists, delete the "Demo lifecycle preview" toggle
   entirely and feed `idea.stage` straight into `ideaStar.js`'s existing
   halo logic (the colour mapping is already correct, it's just currently
   gated behind a simulated field).
4. Once real contributions exist, `satellitesAndAsteroids.js`'s `sync()`
   can read them directly instead of `sessionStore` — the orbiting-object
   mechanics don't change, only the data source does.
5. **Writes** (Support / Improve / Feedback) need real endpoints too
   (`POST /api/ideas/{id}/support`, `/comments`, etc.) plus a decision on
   auth — this prototype runs inside the existing WorkIQ/M365-authenticated
   session, so SSO is already solved in principle; it just needs the target
   API to accept it.
6. **Mission Spotlight**'s featured idea is one constant
   (`DEFAULT_SPOTLIGHT_ID` in `missionSpotlightAndPresentation.js`) — in
   production this becomes an admin-settable field (e.g. a `featured: true`
   flag on one idea, settable by Customer Zero admins), which is exactly the
   kind of lightweight addition Lucy's monthly-update workflow would need.
7. **Asteroids/challenges** would benefit from a real, structured
   `blockers` field on the idea schema (today we only have the ad hoc
   "Risk:" sentence some contributors happened to write) — worth proposing
   to whoever owns the submission form.

Until step 1 happens, this prototype is fully self-contained and safe to
demo anywhere: it only ever *reads* the public gallery (at capture time) and
never writes back to it.

---

## 6. Phase roadmap

**Phase 1 (this build) — done:** cinematic intro, full 3D galaxy on real
data, rocket cursor, hover/click/detail panel, themed clusters +
constellation lines, orbiting satellites, honest lifecycle baseline +
opt-in simulated preview, Mission Control (search/filter/quick
views/stats/reset), full accessible List View, responsive layout, reduced
motion, badges.

**Phase 2 (richer collaboration + storytelling, mostly built already):**
Hall of Innovation ✅, Mission Spotlight ✅, Presentation Mode ✅, asteroid
challenges ✅ (from real text), guided onboarding tour ✅. Remaining Phase 2
ideas not yet built: a dedicated **Telescope Mode** (locked zoom levels per
cluster for closer inspection without full free-fly), a **Collaboration
Network** view (switch from galaxy to a force-directed graph of
ideas↔contributors), and genuine **Pip mascot** integration once approved
artwork is available (explicitly deferred — the brief says not to invent
mascot assets).

**Phase 3 (production integration):** see §5 above — real API, real auth
for writes, admin control of the Spotlight idea and Hall of Innovation,
and folding this into the actual Front Door navigation (`/ideas/universe`
alongside the existing `/ideas` list).

**Ideas beyond the brief, for later:** planetary systems for ideas that
graduate into larger initiatives (own orbiting sub-contributions); an
"innovation trail" showing an idea's full visual history across sessions
once real status history exists; milestone celebrations (100 ideas, 50
contributions, 10 implemented) once those counts are real rather than a
single-session snapshot.

---

## 7. Accessibility

- **Skip Intro**, always visible and keyboard-reachable.
- **`prefers-reduced-motion`** fully respected: intro skips straight to the
  static welcome screen, the Big Bang cascade/captions are skipped, warp and
  supernova flashes are suppressed, cursor trail particles are disabled.
- **List View** (toolbar icon, or press `L`) is a complete, independent,
  semantic HTML alternative to the 3D canvas — every idea, every action
  (view/support/open-in-gallery), screen-reader and keyboard friendly.
- **Legend** (toolbar icon, or press `G`) explains every colour/shape in
  plain text.
- Visible `:focus-visible` rings on every interactive element; modals close
  on `Escape` and backdrop click; all dynamic text (idea content *and* user
  input) is rendered via `textContent`/DOM APIs, never `innerHTML`
  string-interpolation, so neither source can execute as HTML.
- Rocket cursor and custom particle effects are decorative only — never
  required to operate any control, and automatically absent on touch
  devices (`pointer: coarse`).

---

## 8. Known limitations / assumptions

- Three.js is loaded from a public CDN (jsdelivr) — fine for a prototype,
  but a production deployment should vendor it alongside the app's own
  static assets instead.
- Category/relatedness/risk extraction are simple, explainable heuristics,
  not AI — intentional, per the brief's explicit instruction for the
  prototype phase.
- The demo lifecycle distribution (`enrich.js`, `STAGE_WEIGHTS`) is an
  arbitrary illustrative split, re-seeded per idea ID so it's stable across
  reloads; it carries no real meaning and is never shown without the
  "SIMULATED" banner.
- Session data (your supports/feedback/badges) lives in this browser's
  `localStorage` only. Clearing site data resets your personal progress; it
  was never shared with anyone else or with the live Idea Gallery.

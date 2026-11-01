# Project Status — Codex Briefing

Last updated: 2026-09-05. Read this before making changes; it reflects the
current state of the codebase after the Episode 4 implementation and replay fixes. The design
rationale lives in `docs/episode1_revision_spec.md`; GUI diagnosis history in
`docs/gui_triage.md`.

## What changed (commit trail since the baseline)

| Commit | Change |
|---|---|
| `c6d87bb` | Baseline: testimony exchange system, chancery room, spec §4 investigation rework (oath moved to chapel lectern, 8 flavor hotspots, 2/2 evidence split) |
| `ca8f696` | Engine batch: per-episode score with content-derived maxima (`src/game/scoring.ts`), score floor+ceiling clamp, flat feedback strings removed in favor of `…Lines` arrays, dead `unlocks` field removed, meter hides zero-max axes, SAVE_VERSION=2 |
| `6b94752` | De-narration + escalation: press exchanges rewritten (Anselm never says "oath" in statement 1), all nine failure exchanges are exactly 3 lines (Historia rebuke → character beat → unchanged Socratic hint), "Accepted, and entered" rulings, Anselm temper beat at contradiction 3 |
| `d0b6aba` | Stakes-frame 7-line opening; two closing scenes (`ep1-closing-strong` / `ep1-closing-weak`); `TestimonyScene.nextSceneIdByPerformance` branches `COMPLETE_TESTIMONY` on misconception-record count (≤2 misses = strong) |
| `119de55` | GUI triage doc + fixes: hotspot layer z-index 4 with pointer-events none/auto scheme, deck title safe area, map hotspot rect nudged (it intercepted the Call Court button) |
| `de35151` | Source gate: `PRESENT_EVIDENCE` refuses evidence whose source document is unread (Historia's "Not yet, Advocate" via `lastFeedback` — NOT `lastFeedbackLines`, which the challenge phase never renders); unread badges (`markerReadRequired`) on deck+inventory cards; 4th source document `ep1-ring-staff-source` (Source Use max now 7); all "classroom composite" copy replaced with court-reconstruction language; deck no longer duplicates `lastFeedback` during investigation |
| `1750b51` | Exit buttons renamed to destinations ("Go to the Chancery" / "Go to the Chapel") |
| `49cdff7` | Mini evidence cards crop a band from the card art (`cover`, `50% 37%`) instead of squashing the portrait card |
| `d9a9ecc` | Reader frame locked to its artwork aspect ratio (1672/941, edge-to-edge background) so `textSafeArea` percentages map onto the painting at any panel width |
| `c7a1f1f` | All three `textSafeArea` values retuned by drawing the boxes onto the actual frame art (codex 26/19/48/46, letter 24/27/52/40, scroll 23/17/54/56) |
| `8f9e2b6` | Testimony statements unlock sequentially ("Locked" tabs + `SET_ACTIVE_STATEMENT` reducer guard) — statement 3 references earlier answers and the arc is written in order |
| `abdfda0` | Historia context line added to the cold open (now 8 lines): defines the Investiture Controversy for players without prior background |
| `6ed2939` | Episode 2 engine batch: NPC dialogue hotspots, dialogue evidence grants, partial-credit tier, missPenalty, frame aliases + per-frame sheet override, press-only fix, SAVE_VERSION 3 |
| `4b4a143` | Episode 2 art: three room backgrounds, three pickups, Henry expressive sheet |
| `00e7085` | Episode 2 content: full episode implemented from docs/episode2_content_spec.md — testimony2.ts, scenes2.ts, six evidence items, six sources, annex/archive/hall rooms, Canon interview, Henry expressive frame wiring, visible NPC sprites in investigation rooms (InvestigationHotspot.characterId). Also carries the redesigned young-Henry sprite sheets (landed mid-commit from the parallel art session) |
| `aa795b8`…`9d10397` + lineup | Family playtest polish: Otto's cold open de-narrated; Canon un-flattened, bottom-anchored, and rescaled (NPC rect invariant); codex reader text confined to the left page; misconception tags removed from teacher-note prose; title-screen batch-2 lineup regenerated with young Henry |

## Current rules and invariants (do not regress these)

1. **Engine / content / presentation stay separated.** Engine = `state.ts`,
   `types.ts`, `scoring.ts`. Content = `scenes.ts`, `testimony.ts`,
   `evidence.ts`, `sources.ts`, `episodes.ts`, `characters.ts`, `feedback.ts`,
   `assets.ts` registrations. Presentation = `components/*`, `styles.css`.
2. **Feedback is `FeedbackLine[]` arrays only** — the flat-string variants were
   deleted. Exception: transient reducer guards use `lastFeedback` (a string).
   In the testimony challenge phase, ONLY `lastFeedback` renders; do not
   deliver feedback there via `lastFeedbackLines`.
3. **No markdown in player-facing copy.** Dialogue and hotspot text render as
   plain text; `*emphasis*` shows literal asterisks.
4. **Score is per-episode** (`authorityScoreByEpisode`); maxima are DERIVED
   from content by `getAuthorityScoreMaxima` (contradiction `scoreDelta` sums;
   +1 Source Use per episode source document). Adding a source document or
   changing a `scoreDelta` changes the visible maxima automatically. Episode 1
   is currently 6 / 3 / 7 / 0 (Settlement Quality hidden because max 0).
5. **Any `GameState` shape change requires a `SAVE_VERSION` bump** (currently 5).
   Version 4 saves migrate; legacy settlement penalties remain unknown (`null`) when
   the old save did not preserve the refused draft.
6. **Source gate:** evidence with a `sourceDocumentId` cannot be presented
   against a contradiction until that document is marked read. All four
   Episode 1 evidence items are source-backed.
7. **Testimony is sequential** — statements unlock in authored order. Future
   free-order testimony would need a new per-scene flag; do not remove the
   guard.
8. **Hotspot geometry:** the hotspot layer uses z-index 4 with
   `pointer-events: none` on the layer and `auto` on hotspots. The
   investigation topbar is above it globally (z-index 5) so court controls
   remain clickable at every width; character hotspots have priority within
   the layer (only the middle 72% of a character's rect takes clicks, so
   objects beside them stay reachable), and exits remain accessible. At every
   width the topbar sits above the full painting, shown at its own aspect (a
   pan strip on phones), so the topbar never covers a hotspot. Above 1180px
   the exits overlay the painting's bottom edge and room notes appear in the
   evidence deck; at ≤1180px the exits and notes follow the painting in flow.
   On desktop, hotspot rects must not overlap exits — check with hit-testing
   when adding rects near the bottom edge.
9. **All hotspot rects are in PAINTING percentages** of the background
   image (every background is 1672×941), never frame percentages.
   InvestigationSceneView measures the live cover fit and converts each
   rect to canvas coordinates, so hotspots stay on their painted objects at
   every width. On phones (≤760px) the canvas takes the painting's own
   aspect inside a horizontal pan strip, so nothing is cropped; exits and
   the feedback note sit below the strip. To place a new hotspot, measure
   it on the painting image itself. (Converted from frame space in one
   mechanical pass on 2026-10-29, calibrated to the 1440×900 layout.)
   **NPC rects must be pixel-square AND bottom-anchored:**
   `heightPct = widthPct × 1672/941` (sprite cells are square and the
   sprite fills the rect exactly, so any other shape distorts it) and
   `yPct = 100 − heightPct` (waist-up busts must stand at the painting's
   bottom so their cut edge hides below the frame, as in dialogue scenes).
   Learned from Canon rendering flattened, then floating, in the archive.
   **Sanctioned exception — seated NPCs via `occluderRect`:** a hotspot
   with `occluderRect` redraws that region of the background ABOVE the
   sprite, so painted furniture hides the bust's cut edge (Matilda seated
   at her map table in the great hall). Both rects are in painting
   percentages; the rect must still be pixel-square.
10. **Reader frames:** the desktop source reader uses a painted fixed-aspect
   frame (all three current frame images are 1672×941) with edge-to-edge
   background, and `textSafeArea` percentages map 1:1 onto that artwork.
   The painted page shows the opening of the source (no inner scroll box);
   when the text runs past it, the last lines fade and a "Continue reading"
   button opens the full-text disclosure below. The codex spreads its text
   across both pages in two columns (`twoPageGapPct` covers the spine).
   When the reader panel itself is ≤700px wide (a container query, not a
   viewport query), it reflows as a plain reading panel with the full text
   and no disclosure. If a new frame image is added with different
   dimensions, the desktop mapping assumption breaks.
11. **Dialogue voice:** the player is never told the conclusion (no advocate
    lines summarizing contradictions); Historia's rulings always carry BOTH
    halves of the finding (sacred and feudal) — see the framing constraint in
    the spec, §0. Anselm keeps his dignity; he is never framed as a liar.
12. **Replay and summary records:** `REPLAY_EPISODE` clears that episode's
    evidence, findings, score, settlement, checkpoint, and feedback while retaining
    other episodes. `START_EPISODE` resumes an in-progress checkpoint and routes a
    completed episode to its summary. Summary reporting uses the actual submitted
    exhibit mapping and the sealed settlement outcome when those records exist.

## Workflow expectations for Codex sessions

- Do not commit; report changes file-by-file and leave the tree for review.
- Run `npm run build` (tsc + vite) before reporting done.
- If browser verification is unavailable, SAY SO explicitly — an unverified
  UI path is where the last display bug hid.
- Kill any dev server you start and verify port 5173 is actually free with
  netstat before reporting done.
- Player-facing copy is authored in specs/prompts and transcribed verbatim;
  do not write or paraphrase dialogue.

## Verification state (2026-09-05)

- Character layout invariants: dialogue portraits occupy a dedicated flow row
  above their panel; sprite elements honor each registered frame's aspect
  ratio; investigation NPCs remain bottom-anchored and painting-relative
  cover-fit coordinates are measured against the live object position. On
  narrow screens, the great hall and courtyard use a centered crop that keeps
  Matilda and Hugh visible, while frame-space NPCs scale above a dedicated
  navigation band and the mobile investigation header sits above hotspots.
- Root character-layout verification passed: all 23 dialogue scenes' longest
  lines at 320/390/1024/1440px (92 checks) kept portraits fully visible; all 10
  investigation rooms kept court and exit controls clickable at
  320/390/760/768/1024/1181/1440px (1,386 hit points); and five NPC face
  conversation targets passed at five widths, including Canon at 760px.
- All five phone NPC interviews returned to the correct rooms. Six testimonies
  at four widths passed centering and overflow checks (24 checks). Matilda and
  Hugh framing stayed aligned across wide-phone-wide resizing, desktop Matilda
  seating remained visually preserved, and phone Enter Testimony reached a
  centered court transition.
- Root `npm test`, `npm run build`, and `git diff --check` passed. Family
  playtest for Episodes 3 and 4 remains pending.
- Final combined-tree checks passed: `npm test` and `npm run build`.
- Browser verification passed: Reset/New Game confirmation and cancellation; resume at the exact final ruling; completed Review Case; per-episode Fresh Replay isolation; completed hearing press and in-progress testimony line surviving Open Deck and reload.
- Settlement verification passed: all 81 clause combinations scored and reached summary; all seven ending summaries render the actual final path, four sealed clauses, and penalty.
- Reporting and persistence verification passed: actual submitted partial evidence is distinct from model evidence; v4 unknown records, including `null` settlement penalty, remain unknown after reload.
- Reader/layout verification passed: codex, letter, and scroll readers at 390px; desktop full transcript; and the 390px summary layout.
- Replay semantics are explicit: a replay starts the selected episode clean, while an in-progress `START_EPISODE` resumes its checkpoint and a completed `START_EPISODE` returns to its summary. The current save version is 5.
- Family playtest: Episode 3 and Episode 4 remain pending.
- No deployment or commit is recorded.

## Remaining planned work

- **Spec §6 (failure cost): DECIDED — no mechanical penalty in Episode 1.**
  Escalation dialogue is the only failure cost; Episode 1 is the tutorial
  case. The "Court's Confidence" penalty (spec §6 Option B) is earmarked as
  an Episode 2 difficulty step-up — the engine already supports it
  (per-episode score, floor clamp); adoption is a `missPenalty` field on
  `Contradiction` plus meter copy.

- Episode 2 is implemented and playtested by the family.
- Episode 3 (Snow at Canossa) is implemented and self-verified: chained
  testimony (Henry then Gregory), dual petitions, two NPC interviews,
  the Forchheim dispatch accepted twice, partial tiers on all five
  contradictions. Summary aggregation across multiple testimony scenes
  fixed in SummarySceneView (it previously read only the first); the summary now
  separates the actual submitted exhibit from the court's model exhibit when the
  mapping exists. Historical timing and Hugh's age copy are corrected in the
  authored spec and source-backed files. Awaiting family playtest.
- Episode 4 (The Concordat Clause) is implemented and self-verified: the
  settlement builder (new scene type), press-only hearings with the
  Conclude button (TestimonySceneView), unlock gate, reaction pairs,
  fail-forward refusal, ending mapping, settlementQuality live at 12, and a
  sealed-draft summary that reports the actual final path and each clause's authored status.
  SceneRouter hoisted out of App (was remounting scene views every
  render, wiping component-local state). Episode 4 art is registered
  and verified in-scene: envoys' antechamber background, Henry V and
  Calixtus II sheets (standard six-pose grid), five pickups. The
  antechamber hotspot rects are tuned against the painting; the
  dispatch-pouches rect deliberately starts BELOW the Call Court
  button (its bottom edge is ~20.5% of the frame — a taller rect
  steals the button's lower strip; same class as the Episode 1 map
  bug). In press-only hearings the last press-exchange line's advance
  button now reads "Return to the Statement" instead of "Choose
  Evidence" (nothing to present in a hearing; the real next step is
  Conclude). An unregistered bonus pickup (two-seals-concordat) is in
  the repo if we ever want a closing flourish. Awaiting family
  playtest. ALL FOUR EPISODES ARE NOW PLAYABLE.
- Known texture note: evidence granted by an NPC interview does not
  auto-trigger the court transition (room hotspot collection does); the
  player uses the Enter Testimony / Call Court button instead. Works,
  reads fine in fiction; polish later if playtest complains.

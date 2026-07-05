# GUI Triage

Diagnosis-only notes for GUI issues observed during playtesting.

## Hotspot tooltip hidden under investigation banner
- Symptom: Reported text hidden under the banner; observed in the Royal Chapel Investigation screenshot on the donor-fresco hotspot, where the tooltip begins behind the large investigation banner and the top title/label are partially obscured. Reproduced the chapel scene in the live app and measured the donor tooltip rectangle overlapping the banner area.
- Root cause: `src/styles.css:550` sets `.investigation-topbar` to `z-index: 3`, while `src/styles.css:567` puts `.hotspot-layer` at `z-index: 2`; the tooltip itself is the child `.hotspot span` at `src/styles.css:587` and cannot paint above the topbar. The donor-fresco hotspot data at `src/game/scenes.ts:155` is high on the scene, so its tall tooltip overlaps the topbar.
- Class: PRESENTATION
- Proposed fix: Adjust the investigation hotspot tooltip presentation so active tooltip text can appear above or avoid the topbar, for example by changing the stacking/placement behavior in `src/styles.css` or moving tooltip rendering within the component presentation layer. Avoid changing hotspot data unless visual placement alone proves insufficient.
- Risk: Low; the main risk is accidentally letting tooltips cover the Call Court button, exits, or dialogue UI if stacking is raised globally.
- Effort: S

## Flavor hotspot click creates duplicate persistent feedback boxes
- Symptom: Reported that clicking the processional-carpet tooltip text creates two text boxes that stay on screen; reproduced by clicking the carpet hotspot in the Royal Chapel Investigation. The same “A woven cross runs its length...” description appears once in the Evidence Deck and once as scene feedback, while the evidence counter remains unchanged, confirming the hotspot is not collectible evidence.
- Root cause: `src/game/state.ts:342` stores non-evidence hotspot descriptions in the global `GameState.lastFeedback` field. `src/components/EvidenceDeck.tsx:17` then shows that field for every non-testimony mode, and `src/components/InvestigationSceneView.tsx:77` renders the same field again through `FeedbackExchange`; both boxes use the shared feedback styling from `src/styles.css:369` and the scene box is positioned at `src/styles.css:668`.
- Class: MIXED
- Proposed fix: Decide whether flavor hotspots should produce no click feedback or one explicit “not collectible evidence” response. The state/data part is changing how no-`evidenceId` hotspot clicks populate feedback; the presentation part is preventing the deck and scene from rendering the same global feedback simultaneously during investigation.
- Risk: Medium; changing no-evidence hotspot behavior affects all flavor hotspots and may conflict with the current data contract that hotspots without an `evidenceId` show their description on click. Reusing existing `lastFeedback` has low save risk, but adding a new feedback state field or changing `GameState` shape would require a `SAVE_VERSION` bump and matching `src/game/types.ts` updates.
- Effort: M

## Antechamber pigeonhole tooltip hidden under investigation banner
- Symptom: Reported the same hidden-text problem in the Royal Chancery Antechamber; observed in the screenshot on the “Pigeonholes of correspondence” hotspot, where the top of the tooltip is obscured by the investigation banner. Reproduced by navigating from the chapel to the antechamber and measuring the pigeonhole tooltip overlapping the banner area.
- Root cause: Same presentation root as the chapel tooltip issue: `src/styles.css:550` gives `.investigation-topbar` `z-index: 3`, while `src/styles.css:567` gives `.hotspot-layer` `z-index: 2`, so `.hotspot span` from `src/styles.css:587` paints underneath the banner. The affected hotspot is `ep1-hotspot-pigeonholes` at `src/game/scenes.ts:215`, with a high scene rect at `src/game/scenes.ts:217`.
- Class: PRESENTATION
- Proposed fix: Handle investigation tooltip placement/stacking globally so upper-scene hotspots in both rooms do not tuck under the banner. This should be solved in `src/styles.css` or the investigation component’s tooltip rendering rather than by one-off text or scene-data edits.
- Risk: Low; a global tooltip stacking or placement adjustment could affect hover readability for every investigation hotspot and should be checked against the Call Court button, room exits, and lower dialogue UI space.
- Effort: S

## Evidence reader uses out-of-world “classroom composite” source language
- Symptom: Reported that “classroom composite” does not seem right in the evidence/source reader. Reproduced in the live Evidence Deck by opening Royal Service Ledger: the detail view shows “Composite classroom ledger...” and the reader shows “This classroom source...” plus “Classroom composite...”; the Map of Bishopric Lands reader similarly shows “Composite, 11th century context” and “This classroom source...”.
- Root cause: The wording comes directly from player-facing data. `src/game/evidence.ts:67` sets the ledger `sourceNote` to “Composite classroom ledger...”, and `src/game/sources.ts:67` through `src/game/sources.ts:70` set the ledger reader date/note/citation to “Composite...” and “classroom source/composite” language; the lands source has the same pattern at `src/game/sources.ts:39` through `src/game/sources.ts:42`. `src/components/EvidenceInventory.tsx:162`, `src/components/EvidenceInventory.tsx:200`, `src/components/EvidenceInventory.tsx:202`, and `src/components/EvidenceInventory.tsx:210` simply render those fields.
- Class: STATE/DATA
- Proposed fix: Reword the affected `evidence.ts` and `sources.ts` player-facing fields so they stay in-world or court-record-facing, while preserving any needed teacher/provenance meaning elsewhere. If provenance must remain available, consider a separate teacher-only metadata/display path rather than putting “classroom source” in the diegetic reader.
- Risk: Low for copy-only edits in `src/game/evidence.ts` and `src/game/sources.ts`. Medium if the fix adds new source metadata fields or changes `SourceDocument`/`Evidence` in `src/game/types.ts`; that would require schema review, though not necessarily a save-version bump unless `GameState` changes.
- Effort: S

## Ring and Staff has no source-read button
- Symptom: Reported that Oath of Fealty, Map of Bishopric Lands, and Royal Service Ledger have a Source Read / Mark Source Read button, but Ring and Staff does not. Reproduced in the live Evidence Deck after selecting Ring and Staff: it shows an “Artifact Note” section, has no `.source-reader-panel`, and no source-read button, while Oath of Fealty shows the source reader and button.
- Root cause: `src/game/evidence.ts:5` through `src/game/evidence.ts:17` define Ring and Staff without a `sourceDocumentId`; the other three evidence items define `sourceDocumentId` at `src/game/evidence.ts:28`, `src/game/evidence.ts:47`, and `src/game/evidence.ts:66`. `src/components/EvidenceInventory.tsx:28` only looks up a source when the selected evidence has `sourceDocumentId`, and `src/components/EvidenceInventory.tsx:165` through `src/components/EvidenceInventory.tsx:171` renders `SourceReaderPanel` with the button only when that source exists, otherwise falling back to `Artifact Note`.
- Class: STATE/DATA
- Proposed fix: Decide whether Ring and Staff should be a source-backed evidence item like the other three. If yes, add a Ring and Staff `SourceDocument` in `src/game/sources.ts` and link it from `src/game/evidence.ts`; if no, make the artifact-only status explicit in data/copy so the absence of a source-read action feels intentional.
- Risk: Medium; adding a fourth Episode 1 source document changes derived Source Use maxima because scoring counts episode source documents, so score expectations and playthrough balance would need review. A GameState shape change is not needed for a plain data-only source addition, but any new “artifact read” state separate from source documents would touch `src/game/types.ts` and require SAVE_VERSION review.
- Effort: M

## Compact evidence deck titles wrap awkwardly in cross-examination
- Symptom: Reported odd text positioning in the cross-examination side Evidence Deck, especially for “Map of Bishopric Lands” and “Royal Service Ledger.” Reproduced on the live cross-examination screen with all four evidence items visible; the longer titles wrap into two centered lines that sit awkwardly over the decorative card art compared with shorter titles.
- Root cause: `src/components/EvidenceDeck.tsx:65` renders the raw `item.title` into `.mini-evidence-title` for every compact card. `src/styles.css:326` through `src/styles.css:348` absolutely positions `.mini-evidence-title` at `top: 50%` with fixed `left: 24%` and `right: 21%`, `min-height: 2.18em`, tight `line-height: 1.06`, and `text-wrap: balance`; longer evidence titles from `src/game/evidence.ts:40` and `src/game/evidence.ts:59` have to wrap inside that fixed decorative safe area.
- Class: PRESENTATION
- Proposed fix: Make the compact deck card layout more robust in `src/styles.css` and/or `src/components/EvidenceDeck.tsx`, such as by defining an explicit title safe area that matches the card art, adjusting font/wrap rules for longer titles, or moving the mini-card content to a real grid/flex layout instead of absolute centering. Avoid shortening evidence titles as the primary fix.
- Risk: Low to medium; changes affect every compact Evidence Deck card and should be checked in investigation, testimony, selected/unselected states, and responsive layouts. No save-state or game schema risk if kept to CSS/component presentation.
- Effort: M

## Recommended fix order

1. Presentation-only batch:
   - Fix investigation hotspot tooltip placement/stacking once for both banner-overlap issues: chapel donor fresco and antechamber pigeonholes. Primary files: `src/styles.css`, possibly `src/components/InvestigationSceneView.tsx`.
   - Fix compact Evidence Deck mini-card title layout for long evidence names. Primary files: `src/styles.css`, possibly `src/components/EvidenceDeck.tsx`.

2. Mixed investigation feedback cleanup:
   - Resolve flavor hotspot click behavior so non-evidence hotspots do not create duplicate persistent feedback boxes. Presentation side: `src/components/EvidenceDeck.tsx`, `src/components/InvestigationSceneView.tsx`, `src/styles.css`. State/data side: `src/game/state.ts` and possibly `src/game/types.ts` if a new feedback category or field is introduced. If `GameState` shape changes, bump `SAVE_VERSION`.

3. State/data copy cleanup grouped by content files:
   - Reword out-of-world “classroom composite/classroom source” player-facing copy in `src/game/evidence.ts` and `src/game/sources.ts`. This is safest as copy-only data work with no type or save migration.
   - Decide whether Ring and Staff should gain a real source document. If yes, add/link content in `src/game/sources.ts` and `src/game/evidence.ts`, then review score expectations because derived Source Use maxima count episode source documents. If no, clarify artifact-only copy in `src/game/evidence.ts` so the missing source-read button feels intentional.

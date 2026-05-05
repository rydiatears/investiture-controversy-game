# Codex Handoff Prompt: The Ring, the Staff, and the Crown

Build the MVP for **The Ring, the Staff, and the Crown**, a browser-based educational courtroom visual novel about the Investiture Controversy for high school sophomores.

## Source-of-Truth Order

When documents conflict, use this order:

1. `GAME_PLAN.md` controls game design, historical framing, mechanics, episode order, and implementation priorities.
2. `ASSET_PLAN.md` controls approved art direction, completed asset paths, asset guardrails, and future asset batches.
3. This `CODEX_HANDOFF_PROMPT.md` is the implementation prompt for the next coding pass and should be treated as a concise task brief derived from those two documents.

## Core Goal

Create a historically accurate classroom game in original medieval courtroom anime visual novel styling.

The player is a junior advocate in the fictional **Court of Historical Memory**. The court reviews evidence and testimony to decide how spiritual authority and secular authority became entangled during the Investiture Controversy, and what kind of settlement could resolve the dispute.

The core historical question is:

> Who has rightful authority to invest bishops: the Church, the emperor, or both in different ways?

## Legal and Art Guardrails

Do not copy or imitate Phoenix Wright, Ace Attorney, Capcom characters, Capcom UI, screenshots, logos, poses, sound effects, typography, or other franchise-specific presentation.

Use original medieval courtroom visual novel styling.

Do not bake readable text into generated images. Render all readable game text, source excerpts, evidence titles, UI labels, glossary entries, and final summaries as real HTML/CSS text from editable data files.

Use generated raster assets for:

- characters,
- backgrounds,
- evidence objects,
- source-reader frames,
- seals,
- texture art.

Use React/CSS for:

- functional UI panels,
- buttons,
- readable text,
- layout,
- responsive behavior,
- accessibility states.

## Current Repo State

Assume the project root currently contains:

- `.git/` initialized,
- `investiture_court_codex_package.zip` retained as the original starter package,
- `.asset-source/` containing extracted starter/reference material,
- `src/assets/` containing approved generated assets.

The root app may not yet contain the full React/Vite game implementation. The next implementation pass should inspect the repo, then extract, adapt, or recreate the React + TypeScript + Vite scaffold at the project root.

Build in the root project unless repo inspection proves a different current structure is already in use.

Do **not** assume the current working path is `starter/`. Do **not** place new final code or new final assets under `starter/src/...` unless the inspected repo structure proves that `starter/` is the actual app root.

## Tech Requirements

Use:

- React,
- TypeScript,
- Vite,
- plain CSS for styling,
- localStorage for v1 save/load,
- editable TypeScript data files under `src/game/` for story, evidence, sources, testimony, settlement clauses, scoring, and feedback.

No backend is required for v1.

Keep historical content out of React component logic.

Use a reducer or similarly centralized state transition layer. Avoid scattering game-state mutations across components.

Include save versioning for localStorage so future data-model changes can migrate or reset old saves safely.

## Existing Approved Assets

Use existing approved generated assets from `src/assets/`.

Do not regenerate completed approved character, background, or source-reader assets during this implementation pass.

Known completed asset groups:

- approved cast lineups under `src/assets/characters/approval/`,
- reference sheets under `src/assets/characters/<character_id>/`,
- transparent sprite sheets under `src/assets/characters/<character_id>/sprites/`,
- scene backgrounds under `src/assets/backgrounds/`,
- source-reader frames and overlays under `src/assets/ui/source-reader/`.

Current completed background files include:

- `src/assets/backgrounds/court-of-historical-memory.png`,
- `src/assets/backgrounds/royal-chapel-investiture.png`,
- `src/assets/backgrounds/worms-imperial-assembly.png`,
- `src/assets/backgrounds/canossa-snowy-courtyard.png`,
- `src/assets/backgrounds/worms-settlement-chamber.png`,
- `src/assets/backgrounds/archive-library-investigation.png`.

Current completed source-reader files include:

- `src/assets/ui/source-reader/reader-open-codex-frame.png`,
- `src/assets/ui/source-reader/reader-imperial-letter-frame.png`,
- `src/assets/ui/source-reader/reader-scroll-frame.png`,
- `src/assets/ui/source-reader/reader-marginalia-highlight.png`,
- `src/assets/ui/source-reader/reader-source-seal-papal.png`,
- `src/assets/ui/source-reader/reader-source-seal-imperial.png`.

Future missing evidence/inventory assets may be stubbed with CSS placeholders or simple temporary panels if needed. Do not block the MVP on missing art.

## Recommended Next Asset Batch

The next art-production batch should be:

**Batch 5: Investigation Pickups + MVP Evidence Icons**

For each MVP evidence item, produce:

- transparent pickup object for investigation scenes,
- 256x256 inventory icon,
- 1024px-wide inspection image or reusable frame-compatible object art,
- no readable text inside the image,
- alt-text description,
- associated `evidenceId` in `src/game/evidence.ts`.

Episode 1 priority evidence:

- Ring and Staff,
- Oath of Fealty,
- Map of Bishopric Lands,
- Royal Service Ledger.

Episode 4 priority evidence or symbolic objects:

- Concordat Draft Scroll,
- Secular Regalia Token or Chest.

## MVP Priority

Build **Episode 1** and **Episode 4** first.

Episodes 2 and 3 may be represented in the episode select screen as locked, planned, or scaffolded, but they should not consume the first implementation pass unless Episodes 1 and 4 are already working.

## MVP Definition of Done

### Episode 1: The Bishop's Ring

Episode 1 is done when:

- Player can start Episode 1 from the title screen or episode select screen.
- Player can investigate and collect:
  - Ring and Staff,
  - Oath of Fealty,
  - Map of Bishopric Lands,
  - Royal Service Ledger.
- Collected evidence appears in the evidence deck with:
  - title,
  - icon or placeholder,
  - short description,
  - inspection text.
- Player can press testimony statements.
- Player can present **Oath of Fealty** or **Map of Bishopric Lands** against the claim that the ceremony is only symbolic.
- Player can present **Royal Service Ledger** or **Map of Bishopric Lands** against the claim that bishopric lands are not useful to royal power.
- Correct evidence advances the scene and updates the Authority Meter.
- Incorrect evidence gives clear feedback without soft-locking the player.
- Episode ends with a reflection card explaining that bishops held both spiritual office and secular power.
- Episode progress persists in localStorage.

### Episode 4: The Concordat Clause

Episode 4 is done when:

- Player can start Episode 4 from the title screen or episode select screen.
- Player can enter the settlement-builder screen.
- Player can select proposed Concordat clauses.
- Correct, imperial-overreach, papal-overreach, partial, and chaos outcomes are reachable.
- Final summary explains the player's outcome in teacher-friendly language.
- Settlement score and result persist in localStorage.

Correct settlement clauses:

- Emperor renounces investiture through ring and staff.
- Bishops and abbots receive canonical election and free consecration.
- Elections in the German kingdom may occur in the ruler's presence.
- Elected bishops may receive secular regalia from the ruler.

Incorrect or overreach clauses:

- Emperor may still invest bishops with ring and staff.
- Pope appoints every bishop directly without local election.
- Emperor has no role at all in bishoprics.
- Local clergy elect bishops with no recognition of secular regalia or political obligations.
- Any settlement that collapses the spiritual/secular distinction should score poorly.

Possible Episode 4 endings:

- Concordat Reached,
- Imperial Overreach,
- Papal Overreach,
- Partial Settlement,
- Chaos Continues.

### Technical MVP Checks

The MVP is technically done when:

- `npm run build` passes.
- TypeScript has no errors.
- Story/history text is in `src/game/` data files, not embedded in React component logic.
- All readable UI/source/evidence text is HTML/CSS text, not baked into images.
- Meaningful images have alt text or are marked decorative when appropriate.
- Core controls are keyboard accessible.
- Save/load is versioned.

## Gameplay Modes

Implement or scaffold these scene modes:

- title,
- episode select,
- dialogue,
- investigation,
- source reader,
- evidence inventory,
- testimony / cross-examination,
- reflection,
- settlement builder,
- final summary.

Core mechanics:

- investigation scenes with clickable hotspots,
- evidence collection,
- reading primary-source excerpts,
- pressing testimony statements,
- presenting evidence to expose contradictions,
- reflection after each completed episode,
- final Concordat settlement builder.

## Core Components

Keep, recreate, or improve the starter component ideas as needed:

- `App`,
- `CourtHeader`,
- `DialogueBox`,
- `EvidencePanel`,
- `TestimonyView`,
- `ChoicePanel`,
- `ReflectionCard`.

Add components as needed for:

- `TitleScreen`,
- `EpisodeSelect`,
- `InvestigationScene`,
- `SourceReader`,
- `SettlementBuilder`,
- `FinalSummary`,
- `AuthorityMeter`.

## Data Model Requirements

Create the expanded game data model under `src/game/`.

At minimum, define and use these concepts:

- `Episode`,
- `Scene`,
- `Character`,
- `Evidence`,
- `SourceDocument`,
- `DialogueLine`,
- `TestimonyStatement`,
- `SettlementClause`,
- `AuthorityScore`,
- `GameState`.

Use discriminated scene types rather than one loose scene object.

Example minimum shape:

```ts
export type SceneMode =
  | "title"
  | "episodeSelect"
  | "dialogue"
  | "investigation"
  | "sourceReader"
  | "evidenceInventory"
  | "testimony"
  | "reflection"
  | "settlement"
  | "summary";

export type Scene =
  | DialogueScene
  | InvestigationScene
  | TestimonyScene
  | ReflectionScene
  | SettlementScene
  | SummaryScene;
```

Track solved testimony and evidence state per episode so progress does not leak between episodes.

Recommended `GameState` responsibilities:

- current episode id,
- current scene id,
- current dialogue line index,
- unlocked evidence ids by episode,
- selected evidence id,
- solved contradictions by episode,
- completed episodes,
- authority score,
- settlement result,
- source documents read by episode,
- source documents marked important by episode,
- misconception feedback records.

## Contradiction Contract

Implement testimony contradictions as data, not component-specific conditionals.

Example shape:

```ts
export type Contradiction = {
  id: string;
  statementId: string;
  acceptedEvidenceIds: string[];
  successFeedback: string;
  failureFeedback: string;
  unlocks?: {
    evidenceIds?: string[];
    sceneIds?: string[];
    sourceDocumentIds?: string[];
  };
  scoreDelta: Partial<AuthorityScore>;
};
```

## Investigation Hotspot Contract

Implement investigation hotspots as data.

Example shape:

```ts
export type Hotspot = {
  id: string;
  label: string;
  rect: {
    xPct: number;
    yPct: number;
    widthPct: number;
    heightPct: number;
  };
  evidenceId?: string;
  sourceDocumentId?: string;
  description: string;
  availableIf?: string[];
};
```

Use percentage-based hotspot rectangles so investigation scenes can remain responsive.

## Source Reader Contract

Students should read at least excerpts from:

- **Dictatus Papae**,
- **Henry IV's letter**.

These should be part of investigation or evidence progression, not merely optional static notes.

Use source-reader assets as decorative frames. Render actual excerpts as selectable HTML text over blank page, scroll, or letter regions.

The reader should support:

- title,
- short source note,
- citation,
- excerpt lines,
- highlighted key lines,
- glossary popovers or side notes,
- `Add to Evidence` or `Mark Important` action.

Use line IDs for source excerpts rather than relying on raw string matching.

Example shape:

```ts
export type SourceLine = {
  id: string;
  text: string;
  isKey?: boolean;
  glossaryTerms?: string[];
};

export type SourceDocument = {
  id: string;
  title: string;
  artifactType: "codex" | "letter" | "scroll";
  episodeId: string;
  historicalDate?: string;
  sourceNote: string;
  citation: string;
  excerpt: SourceLine[];
  glossary?: Record<string, string>;
  keyIdea: string;
  teacherNote?: string;
  readingLevelNote?: string;
  evidenceId?: string;
  requiredForProgress?: boolean;
};
```

## Asset Manifest Contract

Create asset manifest files so components import assets through stable IDs rather than scattered path strings.

Recommended files:

- `src/game/assets.ts`,
- `src/game/characters.ts`,
- `src/game/evidence.ts`,
- `src/game/episodes.ts`,
- `src/game/sources.ts`,
- `src/game/settlement.ts`,
- `src/game/types.ts`.

Example asset manifest types:

```ts
export type AssetId = string;

export type CharacterSpriteAsset = {
  id: AssetId;
  characterId: string;
  sheetPath: string;
  referencePath?: string;
  frameWidth: number;
  frameHeight: number;
  frames: Record<
    string,
    {
      x: number;
      y: number;
      width: number;
      height: number;
      anchorX: number;
      anchorY: number;
      alt: string;
    }
  >;
};

export type BackgroundAsset = {
  id: AssetId;
  path: string;
  sceneUse: string[];
  alt: string;
};

export type EvidenceAsset = {
  id: AssetId;
  iconPath?: string;
  inspectPath?: string;
  pickupPath?: string;
  alt: string;
};

export type SourceReaderFrameAsset = {
  artifactType: "codex" | "letter" | "scroll";
  path: string;
  textSafeArea: {
    leftPct: number;
    topPct: number;
    widthPct: number;
    heightPct: number;
  };
};
```

Use `frameWidth`, `frameHeight`, `anchorX`, `anchorY`, and `textSafeArea` rather than guessing sprite crops or source-text placement inside UI components.

If exact sprite-sheet frame dimensions are not yet documented, define conservative placeholder values in the manifest and leave a clear `TODO` comment near the manifest entry, not inside component rendering logic.

## Scoring Contract

Use an **Authority Meter** instead of a health bar.

Score categories:

- `historicalClarity`: correct contradictions and accurate explanation,
- `nuance`: avoids simplistic Church-good/king-bad or king-good/Church-bad framing,
- `sourceUse`: uses evidence and primary-source excerpts appropriately,
- `settlementQuality`: final Concordat clause accuracy.

Example:

```ts
export type AuthorityScore = {
  historicalClarity: number;
  nuance: number;
  sourceUse: number;
  settlementQuality: number;
};
```

Keep scoring transparent and teacher-friendly. Avoid punitive dead ends. Wrong answers should teach and allow recovery.

## Misconception Map

Map common wrong choices to specific historical misconceptions so final feedback can be useful.

Example shape:

```ts
export type Misconception =
  | "bishops_only_religious"
  | "investiture_only_symbolic"
  | "pope_total_control"
  | "king_total_control"
  | "canossa_solved_everything"
  | "concordat_removed_all_secular_power";

export type FeedbackRecord = {
  misconception: Misconception;
  evidenceUsed?: string[];
  feedback: string;
};
```

Example feedback:

```ts
{
  misconception: "concordat_removed_all_secular_power",
  feedback:
    "The Concordat limited royal investiture with ring and staff, but it did not erase the ruler's role in secular regalia or disputed elections."
}
```

## Historical Framing Rules

Keep the course-level framing clear and sophomore-appropriate:

- Lay investiture was the practice by which secular rulers invested bishops or abbots with symbols of office, especially ring and staff.
- Bishops were spiritual officials, but they also controlled land, income, rights, and political obligations.
- Gregory VII objected to secular control of spiritual appointments as part of reform.
- Henry IV resisted because bishops were central to royal administration and imperial power.
- In 1076 Henry denounced Gregory, and Gregory excommunicated/deposed Henry.
- In January 1077 Henry went to Canossa seeking absolution.
- Canossa did not end the conflict.
- The Concordat of Worms in 1122 separated spiritual investiture from secular regalia.

Avoid simplistic framing:

- Not "Church good, king bad."
- Not "king good, Church bad."
- The central teaching point is the dual role of bishops.

Terminology guardrail:

- In Episodes 2 and 3, prefer **King Henry IV**, **the German king**, or **Henry's royal/imperial side**.
- Use **emperor** for the broader imperial office, later framing, and Concordat/Empire-level explanation.
- Avoid implying Henry had already been crowned emperor at Canossa in January 1077.

## Classroom Pacing Targets

Aim for:

- MVP total: 20-30 minutes,
- Episode 1: 8-12 minutes,
- Episode 4: 8-12 minutes,
- optional teacher discussion: 5-10 minutes,
- each source excerpt readable in under 90 seconds.

Favor concise scenes and clear evidence interactions over long visual-novel dialogue.

## Episode Outline

### Episode 1: The Bishop's Ring

Question: why did kings care so much about appointing bishops?

Main lesson: bishops held both spiritual office and secular power.

Likely settings/assets:

- Court of Historical Memory,
- Royal Chapel / Investiture setting,
- Bishop Anselm,
- Chancellor Otto.

Evidence:

- Ring and Staff,
- Oath of Fealty,
- Map of Bishopric Lands,
- Royal Service Ledger.

Contradictions:

- Witness claims the investiture ceremony is only symbolic.
  - Correct evidence: Oath of Fealty or Map of Bishopric Lands.
- Witness claims bishopric lands are not useful to royal power.
  - Correct evidence: Royal Service Ledger or Map of Bishopric Lands.

Reflection:

A bishop was not merely a private religious teacher; bishoprics could involve land, income, legal rights, loyalty, and political obligations.

### Episode 2: False Monk, False King

Question: could Henry IV reject Gregory VII's authority?

Main lesson: both sides claimed sacred legitimacy and institutional authority.

Status for MVP: scaffold only unless Episode 1 and Episode 4 are already complete.

Required future source reading:

- Dictatus Papae excerpt in codex reader,
- Henry IV's letter excerpt in imperial letter reader.

### Episode 3: Snow at Canossa

Question: was Canossa repentance, politics, or both?

Main lesson: medieval politics and religious authority were intertwined.

Status for MVP: scaffold only unless Episode 1 and Episode 4 are already complete.

### Episode 4: The Concordat Clause

Question: what compromise actually solves the dispute?

Main lesson: the Concordat of Worms split the issue. The Church handled canonical election and spiritual consecration, while the ruler retained a limited role in elections and secular regalia.

Likely settings/assets:

- Worms settlement chamber,
- Judge Historia,
- Magister Canon,
- Chancellor Otto.

Core mechanic: settlement builder.

Reflection:

The settlement worked because it admitted that bishops stood in both worlds: spiritual office and secular power.

## Implementation Order for the Next Codex Pass

1. Inspect the repo and identify the active app root.
2. Extract, adapt, or recreate the Vite React scaffold at the project root.
3. Create `src/game/types.ts` and the core data files.
4. Create asset manifest files for backgrounds, characters, evidence placeholders, and source-reader frames.
5. Implement centralized state management and versioned localStorage save/load.
6. Implement title screen and episode select.
7. Implement dialogue scene rendering with backgrounds and sprite manifest lookups.
8. Implement Episode 1 investigation hotspots and evidence collection.
9. Implement evidence inventory / evidence deck.
10. Implement testimony pressing and evidence presentation for Episode 1.
11. Implement Episode 1 reflection card.
12. Implement Episode 4 settlement-builder.
13. Implement final summary and misconception feedback.
14. Run typecheck/build and fix errors.
15. Keep Episodes 2 and 3 scaffolded or locked unless MVP is complete.

## Final Acceptance Checks

Before stopping, verify:

- `npm run build` passes.
- TypeScript passes.
- Episode 1 is playable from start to reflection.
- Episode 4 settlement builder is playable from start to ending.
- Evidence deck is visible and functional.
- Testimony pressing and evidence presentation work.
- Wrong answers give feedback and do not soft-lock progress.
- Settlement builder can produce all expected ending categories.
- Historical text lives in `src/game/` data files.
- Components do not contain long hard-coded historical text.
- Source/evidence/game text is rendered as HTML/CSS text, not baked into images.
- Components import assets through manifests rather than scattered path strings.
- Meaningful images have alt text or accessible labels.
- localStorage save/load is versioned.
- Final teacher-friendly summary explains what the student understood or missed.

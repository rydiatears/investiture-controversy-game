# Game Plan And Handoff

This document summarizes the current game design and implementation decisions for **The Ring, the Staff, and the Crown** so a new chat can continue without reconstructing the prior conversation.

## Project Summary

**The Ring, the Staff, and the Crown** is a browser-based educational courtroom visual novel about the Investiture Controversy.

Premise: the player is a junior advocate in the fictional **Court of Historical Memory**. The court reviews evidence and testimony to decide how spiritual authority and secular authority became entangled, and what kind of settlement could resolve the dispute.

Target audience: high school sophomores studying World History.

Core historical question: who has rightful authority to invest bishops: the Church, the emperor, or both in different ways?

The starter ZIP in the root of this project contains a React + TypeScript + Vite scaffold and design docs. Treat it as the starting point, not a ceiling. The current working project has focused first on generating approved assets before building the full engine.

## Current Repo State

Current root items:

- `.git/` initialized.
- `investiture_court_codex_package.zip` retained as the original starter package.
- `.asset-source/` contains the extracted starter/reference package.
- `src/assets/` contains generated approved assets.

No full game implementation has been built yet in the root app. The next implementation pass should extract/adapt the starter React/Vite scaffold and wire it to the generated assets and expanded episode engine.

## Tech Decisions

- Use React + TypeScript + Vite.
- Store story content in editable TypeScript data files under `src/game/`.
- Keep historical content out of React components.
- Use localStorage for simple save/load in v1.
- No backend is required for v1.
- Render all readable game text as HTML/CSS, not baked into generated images.
- Use CSS for interface layout and state styling.
- Use generated raster images for characters, backgrounds, evidence objects, source-reader frames, seals, and texture art.

## Engine Direction

The starter package has a simple linear `scenes` array. Replace this with an episode-based game model.

Recommended core types:

- `Episode`
- `Scene`
- `Character`
- `Evidence`
- `SourceDocument`
- `DialogueLine`
- `TestimonyStatement`
- `SettlementClause`
- `AuthorityScore`
- `GameState`

Recommended `GameState` responsibilities:

- current episode id,
- current scene id or index,
- current dialogue line index,
- unlocked evidence ids,
- selected evidence id,
- solved contradictions by episode,
- completed episodes,
- authority score,
- settlement result,
- source documents read/marked important.

Important engine decision: solved testimony and evidence state should be tracked per episode so progress does not leak between episodes.

## Core Gameplay Modes

The engine should support these scene modes:

- Title / continue screen.
- Episode select.
- Dialogue scene.
- Investigation scene with clickable hotspots.
- Source reader modal.
- Evidence inventory.
- Testimony / cross-examination.
- Reflection card.
- Settlement builder.
- Final teacher/student summary.

Core mechanics:

- Investigation scenes.
- Evidence collection.
- Reading primary-source excerpts.
- Pressing testimony statements.
- Presenting evidence to expose contradictions.
- Reflection after each episode.
- Final Concordat settlement builder.

## Source Reading Decision

Students should have to read at least excerpts from:

- **Dictatus Papae**
- **Henry IV's letter**

These should be part of investigation, not just static optional notes.

Reader presentation:

- Dictatus Papae opens in an open codex/manuscript frame.
- Henry IV's letter opens in an imperial letter/parchment frame.
- Decrees, notices, and settlement clauses can use a scroll frame.
- Actual excerpt text must be loaded from data files and rendered as selectable HTML text over the blank reader frame.
- The reader should support:
  - title,
  - short source note,
  - excerpt,
  - highlighted key lines,
  - glossary popovers or side notes,
  - "Add to Evidence" or "Mark Important" action.

The source-reader assets are already generated under `src/assets/ui/source-reader/`.

Possible data shape:

```ts
export type SourceDocument = {
  id: string;
  title: string;
  artifactType: "codex" | "letter" | "scroll";
  episodeId: string;
  sourceNote: string;
  excerpt: string[];
  keyLines: string[];
  glossary?: Record<string, string>;
  keyIdea: string;
  evidenceId?: string;
};
```

## Scoring

Use an **Authority Meter** instead of a health bar.

Score categories:

- Historical Clarity: correct contradictions and accurate explanation.
- Nuance: avoids simplistic Church-good/king-bad or king-good/Church-bad framing.
- Source Use: uses evidence and primary-source excerpts appropriately.
- Settlement Quality: final Concordat clause accuracy.

The final summary should be teacher-friendly and explain what the student got right or missed.

## Episode Plan

### Episode 1: The Bishop's Ring

Question: why did kings care so much about appointing bishops?

Main lesson: bishops held both spiritual office and secular power.

Likely setting/assets:

- Court of Historical Memory.
- Royal chapel / investiture setting.
- Bishop Anselm.
- Chancellor Otto.

Evidence:

- Ring and Staff.
- Oath of Fealty.
- Map of Bishopric Lands.
- Royal Service Ledger.

Contradictions:

- Witness claims the investiture ceremony is only symbolic.
  - Correct evidence: Oath of Fealty or Map of Bishopric Lands.
- Witness claims bishopric lands are not useful to royal power.
  - Correct evidence: Royal Service Ledger or Map of Bishopric Lands.

Reflection: a bishop was not merely a private religious teacher; bishoprics could involve land, income, legal rights, loyalty, and political obligations.

### Episode 2: False Monk, False King

Question: could Henry IV reject Gregory VII's authority?

Main lesson: both sides claimed sacred legitimacy and institutional authority.

Likely setting/assets:

- Archive/library investigation.
- Worms imperial assembly.
- Henry IV.
- Gregory VII.
- Chancellor Otto.
- Magister Canon.

Required source reading:

- Dictatus Papae excerpt in codex reader.
- Henry IV's letter excerpt in imperial letter reader.

Evidence:

- Dictatus Papae excerpt / Papal Claims Card.
- Henry IV's denunciation or letter.
- Excommunication Decree.
- List of Bishops at Worms.
- Oath of Fealty.

Contradictions:

- A bishop or imperial-side witness claims Henry's bishops had no self-interest.
  - Correct evidence: List of Bishops at Worms or Oath of Fealty.
- A witness claims Gregory had no institutional argument.
  - Correct evidence: Dictatus Papae / Papal Claims Card.

Reflection: the dispute was not just personality conflict; pope and emperor both claimed authority through offices, institutions, and sacred legitimacy.

### Episode 3: Snow at Canossa

Question: was Canossa repentance, politics, or both?

Main lesson: medieval politics and religious authority were intertwined.

Likely setting/assets:

- Snowy Canossa courtyard.
- Henry IV.
- Gregory VII.
- Countess Matilda.
- Abbot Hugh.

Evidence:

- Augsburg Assembly Notice.
- Excommunication Decree.
- Canossa Penance Account.
- Rudolf Elected Anti-King.

Contradictions:

- Henry says he came only from private repentance.
  - Correct evidence: Augsburg Assembly Notice.
- A papal messenger or witness says Canossa solved everything.
  - Correct evidence: Rudolf Elected Anti-King.

Reflection: Canossa was both religious and political, and it did not end the conflict.

### Episode 4: The Concordat Clause

Question: what compromise actually solves the dispute?

Main lesson: the Concordat of Worms split the issue. The Church handled canonical election and spiritual consecration, while the emperor retained a limited role in elections and secular regalia.

Likely setting/assets:

- Worms settlement chamber.
- Judge Historia.
- Magister Canon.
- Chancellor Otto.

Core mechanic: settlement builder.

Correct clauses:

- Emperor renounces investiture through ring and staff.
- Bishops and abbots receive canonical election and free consecration.
- Elections in the German kingdom may occur in the emperor's presence.
- Elected bishops may receive secular regalia from the emperor.

Incorrect/overreach clauses:

- Emperor may still invest bishops with ring and staff.
- Pope appoints every bishop directly without local election.
- Emperor has no role at all in bishoprics.

Endings:

- Concordat Reached.
- Imperial Overreach.
- Papal Overreach.
- Partial Settlement.
- Chaos Continues.

Reflection: the settlement worked because it admitted that bishops stood in both worlds: spiritual office and secular power.

## Characters

Core cast and functions:

- Junior Advocate: player role.
- Judge Historia: guide, judge, referee, dry but serious voice.
- Bishop Anselm of Fictionalburg: tutorial/composite bishop showing dual spiritual and secular role.
- Chancellor Otto: imperial-side advocate; argues bishops matter to royal administration.
- Magister Canon: papal-side advocate; argues spiritual office must be free from secular control.
- Henry IV: proud ruler, defensive and politically cornered.
- Gregory VII: reform pope, stern and uncompromising.
- Countess Matilda of Tuscany: mediator figure for Canossa.
- Abbot Hugh of Cluny: mediator/witness for Canossa.

Approved character assets exist under `src/assets/characters/`.

## Historical Framing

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

## Starter Package Notes

The original starter package includes:

- design docs,
- historical notes,
- legal/art guardrails,
- React + TypeScript + Vite scaffold,
- early game data/types/components,
- Bishop Anselm concept/reference images.

Useful starter components to keep or evolve:

- `App`
- `CourtHeader`
- `DialogueBox`
- `EvidencePanel`
- `TestimonyView`
- `ChoicePanel`
- `ReflectionCard`

Useful starter data concepts:

- `Evidence`
- `DialogueLine`
- `TestimonyStatement`
- `Scene`
- `Choice`
- `Character`
- `GameState`

## Implementation Priorities

Recommended next steps:

1. Extract or recreate the Vite React scaffold at the project root.
2. Create the expanded `src/game/` data model.
3. Register generated assets in asset manifest files.
4. Implement title screen and episode select.
5. Implement dialogue scene rendering with generated backgrounds and sprites.
6. Implement investigation hotspots and evidence collection.
7. Implement source-reader modal using the Batch 6 frames and HTML text overlays.
8. Implement evidence inventory.
9. Implement testimony/cross-examination.
10. Implement settlement builder.
11. Implement final teacher-friendly summary.

Recommended next asset batch before or during implementation:

- Batch 5: investigation pickup/evidence objects.


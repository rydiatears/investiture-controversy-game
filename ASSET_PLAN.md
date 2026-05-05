# Asset Plan And Handoff

This project is using an asset-first workflow for **The Ring, the Staff, and the Crown**, a browser-based educational courtroom visual novel about the Investiture Controversy.

The ZIP file in this directory is the starter idea and scaffold, not a hard limit. The generated art direction now comes from the approved Bishop Anselm style and the approved cast lineups.

## Core Art Direction

- Style: original medieval courtroom anime visual novel.
- Visual anchor: Bishop Anselm concept/reference style from the starter package.
- Finish: clean cel shading, strong ink outlines, readable silhouettes, expressive but classroom-appropriate faces.
- Palette: parchment, cream, burgundy, dark brown, dark wood, stone gray, dull gold, candle amber, with winter blues for Canossa.
- Mood: dramatic courtroom/history game, but not parody or franchise imitation.
- Guardrails:
  - Do not copy Phoenix Wright, Ace Attorney, Capcom UI, logos, typography, poses, screenshots, or sound effects.
  - Do not use generated readable text in images.
  - Render all game text, source excerpts, evidence titles, and UI labels as real HTML/CSS text from data files.
  - Use generated raster art for characters, backgrounds, evidence objects, source-reader frames, seals, and textures.
  - Use React/CSS for functional UI panels, buttons, readable text, layout, accessibility, and responsive behavior.

## Current Asset Folder Structure

Assets currently live under:

- `src/assets/characters/`
- `src/assets/backgrounds/`
- `src/assets/evidence/cards/`
- `src/assets/evidence/icons/`
- `src/assets/evidence/pickups/`
- `src/assets/ui/source-reader/`
- `src/assets/ui/style-frames/`

Planned folders for future batches:

- `src/assets/evidence/inspect/`
- `src/assets/title/`
- `src/assets/ui/`

## Completed Character Assets

Character approval and production sheets are complete for the first cast.

Approval lineups:

- `src/assets/characters/approval/batch-1-lineup.png`
- `src/assets/characters/approval/batch-2-lineup.png`

Reference sheets:

- `src/assets/characters/bishop_anselm/bishop-anselm-reference-sheet.png`
- `src/assets/characters/judge_historia/judge-historia-reference-sheet.png`
- `src/assets/characters/chancellor_otto/chancellor-otto-reference-sheet.png`
- `src/assets/characters/magister_canon/magister-canon-reference-sheet.png`
- `src/assets/characters/henry_iv/henry-iv-reference-sheet.png`
- `src/assets/characters/gregory_vii/gregory-vii-reference-sheet.png`
- `src/assets/characters/countess_matilda/countess-matilda-reference-sheet.png`
- `src/assets/characters/abbot_hugh/abbot-hugh-reference-sheet.png`

Transparent sprite sheets:

- `src/assets/characters/bishop_anselm/sprites/bishop-anselm-sprite-sheet.png`
- `src/assets/characters/judge_historia/sprites/judge-historia-sprite-sheet.png`
- `src/assets/characters/chancellor_otto/sprites/chancellor-otto-sprite-sheet.png`
- `src/assets/characters/magister_canon/sprites/magister-canon-sprite-sheet.png`
- `src/assets/characters/henry_iv/sprites/henry-iv-sprite-sheet.png`
- `src/assets/characters/gregory_vii/sprites/gregory-vii-sprite-sheet.png`
- `src/assets/characters/countess_matilda/sprites/countess-matilda-sprite-sheet.png`
- `src/assets/characters/abbot_hugh/sprites/abbot-hugh-sprite-sheet.png`

Each transparent sprite sheet also has a `-keyed.png` source file beside it. The keyed versions were generated on a flat green background and converted locally to alpha PNGs.

## Character Design Decisions

- Bishop Anselm: dignified, cautious, morally complicated older bishop; gray beard, mitre, cream outer garment, dark robe, burgundy accents, dull gold trim, pectoral cross, visible ring, crozier in formal pose.
- Judge Historia: severe but fair medieval judge; calm authority, dark veil/hood, cream under-veil, parchment/stone/dark navy palette, not comedic.
- Chancellor Otto: confident imperial administrator and advocate; dark wavy hair, trimmed beard, burgundy and black garments, fur-trimmed mantle, dull gold chain, scroll/ledger props.
- Magister Canon: papal legal scholar; lean older face, round spectacles, burgundy cap, cream shoulder cape, book prop, sharp and composed.
- Henry IV: proud but politically cornered ruler; dark hair, trimmed beard, ornate crown, imperial burgundy/black garments, eagle motif, black fur mantle.
- Gregory VII: older reform pope; stern, spiritually intense, cream/white papal-inspired vestments, gold-banded headwear, not villainous.
- Countess Matilda: noble mediator; composed, intelligent, dark cloak, fur collar, cream/burgundy dress, veil/headband, winter-compatible.
- Abbot Hugh: gentle monastic mediator; older monk, kind tired eyes, short gray beard, dark habit, cream cloak, wooden cross, small book.

## Completed Background Assets

Batch 4 scene backgrounds are complete:

- `src/assets/backgrounds/court-of-historical-memory.png`
- `src/assets/backgrounds/royal-chapel-investiture.png`
- `src/assets/backgrounds/worms-imperial-assembly.png`
- `src/assets/backgrounds/canossa-snowy-courtyard.png`
- `src/assets/backgrounds/worms-settlement-chamber.png`
- `src/assets/backgrounds/archive-library-investigation.png`

Background decisions:

- These are 16:9-ish concept/production backgrounds.
- They intentionally avoid readable text.
- They leave playable space for character sprites and lower-screen dialogue UI.
- They should be used as scene backgrounds in dialogue, investigation, cross-examination, and source-reading flows.

## Completed Source Reader Assets

Batch 6 source-reader assets are complete:

- `src/assets/ui/source-reader/reader-open-codex-frame.png`
- `src/assets/ui/source-reader/reader-imperial-letter-frame.png`
- `src/assets/ui/source-reader/reader-scroll-frame.png`
- `src/assets/ui/source-reader/reader-marginalia-highlight.png`
- `src/assets/ui/source-reader/reader-source-seal-papal.png`
- `src/assets/ui/source-reader/reader-source-seal-imperial.png`

Keyed source/support files are also preserved:

- `src/assets/ui/source-reader/reader-marginalia-highlight-keyed.png`
- `src/assets/ui/source-reader/reader-marginalia-highlight-checkerboard-reference.png`
- `src/assets/ui/source-reader/reader-source-seal-papal-keyed.png`
- `src/assets/ui/source-reader/reader-source-seal-imperial-keyed.png`

Source reader decisions:

- `reader-open-codex-frame.png` is for manuscript/book sources such as **Dictatus Papae**.
- `reader-imperial-letter-frame.png` is for Henry IV's letter.
- `reader-scroll-frame.png` is for decrees, notices, and settlement clauses.
- Actual source excerpts must be loaded from data files and rendered as real HTML text over the blank page/scroll/letter regions.
- The highlight sheet and seals are transparent overlays for source-reader UI, evidence source badges, or "mark important" interactions.

## Completed Evidence Pickup Assets

Batch 5 investigation pickup assets are complete. Each final PNG is transparent and has a preserved `-keyed.png` source beside it.

- Approval/contact preview: `src/assets/evidence/pickups/batch-5-pickups-preview.png`
- `src/assets/evidence/pickups/dictatus-papae-codex.png`
- `src/assets/evidence/pickups/henry-iv-sealed-letter.png`
- `src/assets/evidence/pickups/ring-and-staff-display.png`
- `src/assets/evidence/pickups/oath-of-fealty-parchment.png`
- `src/assets/evidence/pickups/bishopric-lands-map.png`
- `src/assets/evidence/pickups/royal-service-ledger.png`
- `src/assets/evidence/pickups/excommunication-decree.png`
- `src/assets/evidence/pickups/augsburg-assembly-notice.png`
- `src/assets/evidence/pickups/rudolf-anti-king-notice.png`
- `src/assets/evidence/pickups/concordat-draft-scroll.png`

Evidence pickup decisions:

- These are clickable scene objects and inventory previews, not final readable documents.
- They intentionally contain no readable text.
- The final engine should attach titles, summaries, excerpts, questions, and source metadata from TypeScript data files.
- The `-keyed.png` files are retained as the green-screen source assets for future cleanup or regeneration reference.

## Completed Evidence Inventory Assets

Batch 7 evidence inventory card art and icons are complete. Each final PNG is transparent and has a preserved `-keyed.png` source beside it.

Card and panel assets:

- Approval/contact preview: `src/assets/evidence/cards/batch-7-card-frames-preview.png`
- `src/assets/evidence/cards/inventory-panel-frame.png`
- `src/assets/evidence/cards/evidence-card-neutral.png`
- `src/assets/evidence/cards/evidence-card-selected.png`
- `src/assets/evidence/cards/evidence-card-locked.png`

Icon and marker assets:

- Approval/contact preview: `src/assets/evidence/icons/batch-7-icons-preview.png`
- `src/assets/evidence/icons/source-badge-papal.png`
- `src/assets/evidence/icons/source-badge-imperial.png`
- `src/assets/evidence/icons/source-badge-archive.png`
- `src/assets/evidence/icons/marker-contradiction.png`
- `src/assets/evidence/icons/marker-read-required.png`
- `src/assets/evidence/icons/marker-important.png`

Inventory UI decisions:

- These images are skins and badges only; they should not carry evidence titles, source names, or gameplay text.
- The React UI should place real HTML text over/near these frames and use the Batch 5 pickup objects as the actual evidence thumbnails.
- `evidence-card-neutral.png` is the normal discovered evidence card.
- `evidence-card-selected.png` is the active or currently inspected evidence card.
- `evidence-card-locked.png` is for undiscovered/hidden evidence slots when the episode wants to show incomplete progress.
- Source badges distinguish papal, imperial, and archive/neutral evidence.
- Marker icons support gameplay states such as contradiction found, required reading, and marked important.

## Remaining Evidence And Inventory Assets

The player should investigate scenes and pick up source/evidence objects. Each evidence item should ideally have:

- a small inventory icon,
- a larger inspection image,
- text/data in source files, not in the image.

Planned evidence/inventory assets:

- Papal claims card / reform manuscript.
- Henry's denunciation.
- List of bishops at Worms.
- Secular regalia token or chest.

Important implementation note: generated images should not contain the readable excerpts. The game should render evidence titles, descriptions, source notes, and excerpts from TypeScript data files.

## Completed UX Style Frames

Batch 8 UX style frames are complete. These are full-screen visual targets for implementation, not final functional UI.

- Approval/contact preview: `src/assets/ui/style-frames/batch-8-style-frames-preview.png`
- `src/assets/ui/style-frames/title-screen-style-frame.png`
- `src/assets/ui/style-frames/episode-select-style-frame.png`
- `src/assets/ui/style-frames/dialogue-courtroom-style-frame.png`
- `src/assets/ui/style-frames/investigation-hotspots-style-frame.png`
- `src/assets/ui/style-frames/evidence-inventory-style-frame.png`
- `src/assets/ui/style-frames/source-reader-style-frame.png`
- `src/assets/ui/style-frames/source-reader-imperial-letter-style-frame.png`
- `src/assets/ui/style-frames/cross-examination-style-frame.png`
- `src/assets/ui/style-frames/settlement-builder-style-frame.png`
- `src/assets/ui/style-frames/final-summary-style-frame.png`

UX style frame decisions:

- Treat these as visual direction and layout targets, not as baked UI screens.
- The React implementation should recreate the layout with components, responsive CSS, accessible controls, and real HTML text.
- The title screen frame uses the approved cast-lineup idea from the earlier character batches.
- The source-reader frames show the intended distinction between the codex/book source and Henry IV's imperial letter source.
- The evidence inventory frame shows how Batch 5 pickup objects, Batch 7 cards, and Batch 7 badges can work together.
- All generated text areas should remain blank in-game art; source excerpts, episode names, evidence titles, testimony, buttons, and summaries belong in TypeScript data and React-rendered text.

## Remaining UX Assets And Mockups

Possible future UX refinements:

- Responsive/mobile variants of the main screens.
- Hover/focus/selected state references for accessible controls.
- Teacher-facing printable/export summary styling.
- Loading/save-state screens if needed.

Most of these should be visual mockups only. The final working UI should be implemented in React/CSS with crisp accessible text.

## Recommended Next Asset Batches

Next recommended batch: **Batch 9: Reusable UI Texture Kit**, because the major character, scene, evidence, reader, inventory, and style-frame assets now exist.

After that:

- Begin registering assets in code and building the React/Vite game engine.

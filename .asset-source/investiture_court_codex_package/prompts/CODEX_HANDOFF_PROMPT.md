Build a browser-based educational courtroom visual novel called "The Ring, the Staff, and the Crown."

Goal:
Create a historically accurate classroom game about the Investiture Controversy for high school sophomores. It should use original medieval courtroom visual novel styling. Do not copy Phoenix Wright, Ace Attorney, Capcom characters, Capcom UI, screenshots, logos, poses, sound effects, typography, or other copyrighted franchise-specific material.

Tech:
Use React + TypeScript + Vite. Store story content in data files, not hard-coded component logic. Use CSS only for styling. Use localStorage for simple save/load.

Current package:
- `starter/` contains a playable scaffold.
- `docs/` contains design, history, visual, and teacher guidance.
- `assets/reference/bishop_anselm/` contains a concept sheet and cropped reference panels for Bishop Anselm.

Gameplay:
The player is a junior advocate in the fictional Court of Historical Memory. The game has four planned episodes:
1. The Bishop's Ring
2. False Monk, False King
3. Snow at Canossa
4. The Concordat Clause

MVP priority:
Make Episode 1 and Episode 4 fully playable first.

Episode 1:
Teach why bishops mattered politically. Contradiction: witness says the ceremony is only symbolic. Correct evidence: Oath of Fealty or Map of Bishopric Lands.

Episode 4:
Create a settlement-builder. Correct clauses:
- Emperor renounces investiture through ring and staff.
- Bishops and abbots receive canonical election and free consecration.
- Elections in the German kingdom may occur in the emperor's presence.
- Elected bishops may receive secular regalia from the emperor.

Components to keep or improve:
- App
- CourtHeader
- DialogueBox
- EvidencePanel
- TestimonyView
- ChoicePanel
- ReflectionCard

Data types to preserve:
Evidence, DialogueLine, TestimonyStatement, Scene, Choice, Character, GameState.

Art:
Use the Bishop Anselm reference images as concept guidance. Generate or place final transparent sprite PNGs in `starter/src/assets/characters/bishop_anselm/`. Keep the character consistent across expressions.

Expected outcome:
A working browser game with editable scene data, a visible evidence deck, cross-examination mechanics, settlement-builder scoring, and a teacher-friendly final summary.

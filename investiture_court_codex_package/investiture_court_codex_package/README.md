# The Ring, the Staff, and the Crown

Codex starter bundle for a classroom courtroom visual novel about the Investiture Controversy.

## Contents

- `docs/` - game design brief, historical notes, visual style bible, teacher debrief, and guardrails
- `prompts/` - copyable Codex prompts for code and image asset generation
- `assets/reference/bishop_anselm/` - Bishop Anselm concept sheet and cropped reference panels
- `starter/` - React + TypeScript + Vite starter game scaffold

## Recommended Codex workflow

1. Paste `prompts/CODEX_HANDOFF_PROMPT.md` into Codex.
2. Ask Codex to inspect the `starter/` folder and make the MVP playable.
3. Use the Bishop Anselm concept sheet as a reference, not as a final sprite set.
4. Ask Codex to generate or place final transparent PNG sprites in:
   `starter/src/assets/characters/bishop_anselm/`
5. Keep all game content editable in `starter/src/game/`.

## Running the starter locally

```bash
cd starter
npm install
npm run dev
```

## Important art rule

The game may use courtroom visual novel conventions: testimony, objections, evidence panels, dramatic poses, and bold expressions. It must not copy Phoenix Wright, Ace Attorney, Capcom characters, Capcom UI, logos, screenshots, typography, sound effects, or exact poses.

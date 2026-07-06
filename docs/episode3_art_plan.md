# Episode 3 Art Plan

Generation checklist for "Snow at Canossa." Backgrounds first (hotspot
rects and flavor text finalize against painted props). Every hotspot in
spec §2 needs a distinct painted anchor; both NPC rooms need clear floor
space for a standing sprite (bottom-anchored, waist-up bust).

Shared style block (prepend to every prompt):

> Style: original medieval courtroom visual novel. 16:9 for backgrounds,
> same dimensions as existing background files. Clean linework, strong
> outlines, cel shading, muted medieval palette (cream, burgundy, dark
> brown, dull gold, stone gray, parchment tan, candle amber) — this
> episode adds winter: snow whites, cold blue-gray shadow, low January
> light. Original art only — do not copy or imitate Phoenix Wright, Ace
> Attorney, or any Capcom imagery. No readable text anywhere —
> suggestive script marks only. Leave the lower quarter uncluttered for
> dialogue UI.

---

## 1. Backgrounds

### 1a. The Gatehouse at Canossa — NEW

```
Asset: canossa-gatehouse.png
Location: src/assets/backgrounds/canossa-gatehouse.png (new file)
Task: a new exterior location — the famous gate of Canossa seen from
OUTSIDE, from the vantage of the man kept waiting: snow drifted against
a massive iron-studded gate, the wall rising above it, glimpses of two
higher wall-rings behind (Canossa's triple wall), gray January light.

Include, clearly and separately visible:
- The great gate itself, shut
- A worn threshold stone before the gate, dished by centuries of feet,
  swept of snow
- Narrow arrow loops in the wall flanking the gate
- A guards' brazier near the gate, cold and full of ash
- A leather courier's satchel slumped against the wall by the gate,
  buckled, weather-stained (this is an evidence pickup anchor)
- A rigid document case on a stone ledge, finer than its surroundings,
  ribboned (the petition case — second evidence anchor)

Mood: patient cruelty. The gate is architecture doing diplomacy.
Composition: mid-shot, eye level, gate slightly right of center so the
left field holds the wall props.
```

### 1b. The Great Hall of Countess Matilda — NEW

```
Asset: canossa-great-hall.png
Location: src/assets/backgrounds/canossa-great-hall.png (new file)
Task: a new interior — the hall of a Tuscan castle in winter, warm
against the snow outside: a long stone hearth blazing, tapestries,
a heavy table, and unmistakably a working room, not a throne room.

Include, clearly and separately visible:
- A long hearth with a substantial fire (flavor anchor)
- A table spread with maps of roads and mountain passes (flavor anchor)
- A woman's high-backed seat at the table's head, distinct but not a
  throne
- A signet seal and wax at a writing station (flavor anchor)
- A correspondence chest with labeled letter-slots (flavor anchor)
- A separate correspondence TABLE with sorted document bundles — one
  bundle prominent and sealed (evidence anchor: the princes' resolution)
- Clear floor space at one side for a standing character sprite
  (Countess Matilda works in this room)

Composition: mid-shot, eye level; hearth-warm palette against cold
window light to contrast with the exterior rooms.
```

### 1c. The Inner Courtyard — prop-insertion EDIT of existing art

```
Asset: canossa-snowy-courtyard.png
Location: src/assets/backgrounds/canossa-snowy-courtyard.png
Task: revise this existing background by adding props. Keep the
composition, walls, snow, and lighting unchanged.

ADD, clearly and separately visible:
- A small plain chapel door in one wall, humble against the fortress
  stonework (flavor anchor — the destination of the whole affair)
- A patch of courtyard ground swept clear of snow near the wall
  (flavor anchor)
- A portable traveling altar, packed/folded for a journey, straps and
  cases, set under an overhang (flavor anchor)
- A patient saddled mule tethered near the gate end (flavor anchor)
- A writing desk under a lean-to or overhang by the chapel, with
  drafting materials (evidence anchor: the pope's letter)
- A dispatch rider's pouch or tube resting on a bench or hook, road-
  worn, distinct from the writing desk (evidence anchor: the Forchheim
  dispatch)
- Clear floor space for a standing character sprite (Abbot Hugh)

Generate, inspect, and only then overwrite (tree is committed).
```

---

## 2. Evidence pickups (transparent-keyed like prior pickups; single
object, centered, reads clearly at ~64px)

### 2a. The Oath at Canossa (`canossaOath`)
```
A short formal parchment, unrolled, few lines of script-like marks,
with TWO wax seals side by side on ribbons at its foot (the sureties)
plus a third smaller seal. Compact, heavy, official — a document that
ended a siege. No readable text.
```

### 2b. The Pope's Letter to the Princes (`gregoryLetter`)
```
A letter with papal dressing: cream parchment, a lead or red papal
seal (bulla) hanging on cords, script-like lines in a disciplined hand.
Sober and unornamented — this is the honest document in the episode.
No readable text.
```

### 2c. Deposition of Abbot Hugh (`hughDeposition`)
```
A modest scroll in a plain monk's hand, slightly uneven lines, one
simple wax seal, a worn leather tie. Humble materials, careful work.
No readable text.
```

### 2d. A Chronicler's Account (`chronicleLeaf`)
```
A single manuscript leaf of extraordinary beauty: gold-touched
illuminated capital, a small vivid miniature of a crowned figure
kneeling in stylized snow, ornate border vines. Deliberately the most
beautiful document in the entire game — more beautiful than any honest
document in the deck. That contrast is the point. No readable text.
```

---

## 3. Character sheet verification (no generation unless a check fails)

- **Gregory VII** (`gregory-vii-sprite-sheet.png`): his Episode 3
  registers are calm, stern, quiet — aliased to neutral, stern, humbled
  cells. Verify those three cells read as a reform pope who could
  plausibly agonize: the "humbled" cell especially must work as "quiet"
  (inward, not defeated). If it reads wrong, flag for an expressive
  sheet rather than regenerating in place.
- **Countess Matilda**: registers dry, formal, amused → thoughtful,
  formal(=confident cell), thoughtful. Verify she reads composed and
  intelligent in those cells.
- **Abbot Hugh**: registers warm, gentle, firm → thoughtful, humbled,
  stern. Verify "stern" on Hugh reads as firm-kindly, not angry.
- **Optional, nice-to-have (not required by any spec line):** penitent
  young Henry variant — wool robe, bare head, no crown — single 3x2
  expressive-style sheet for possible use in the gatehouse or closing
  beats. Skip unless the mood strikes; nothing references it yet.

---

## 4. Explicitly NOT needed

- Courtroom, archive, Worms hall backgrounds (existing)
- Augsburg notice, excommunication decree, Rudolf notice pickups
  (existing — the resolution reuses the Augsburg notice art)
- Otto, Canon, Historia, Advocate, Anselm sheets (existing)
- Reader frames (codex/letter/scroll cover all seven sources)

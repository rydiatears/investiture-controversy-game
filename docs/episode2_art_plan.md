# Episode 2 Art Plan

Generation checklist for "False Monk, False King." Codex generates art
reliably, so nothing here hedges toward reuse: every room gets the props
its hotspots need, every evidence item gets real pickup art. Order
matters only for the backgrounds (hotspot rects and flavor text get
finalized against the painted props, per the Episode 1 chapel lesson).
Evidence pickups and the Henry sheet can land any time before ship.

Shared style block (prepend to every prompt):

> Style: original medieval courtroom visual novel. 16:9 for backgrounds.
> Clean linework, strong outlines, cel shading, muted medieval palette
> (cream, burgundy, dark brown, dull gold, stone gray, parchment tan,
> candle amber). Original art only — do not copy or imitate Phoenix
> Wright, Ace Attorney, or any Capcom courtroom imagery. No readable
> text anywhere — suggestive script-like marks only. Leave the lower
> quarter uncluttered for dialogue UI.

---

## 1. Backgrounds (do these first)

### 1a. Worms assembly hall — prop-insertion EDIT

```
Asset: worms-imperial-assembly.png
Location: src/assets/backgrounds/worms-imperial-assembly.png
Task: revise this existing background by adding two props. Keep the
overall composition, camera angle, lighting, banners, and dais unchanged.

ADD:
- A long subscription table in the mid-foreground, angled, with a large
  unrolled parchment roll bearing many small wax seals and script-like
  signature marks (NO readable text), an inkhorn, and quills
- A sturdy iron-banded dispatch chest, lid ajar, near one end of the
  table, with a sealed letter visible inside

Both props must read clearly as clickable objects at game resolution.
Output: overwrite the same file, same dimensions.
```

### 1b. Court records annex — NEW background (replaces the "crop" idea)

```
Asset: court-records-annex.png
Location: src/assets/backgrounds/court-records-annex.png (new file)
Task: a new room in the same building as the Court of Historical Memory
(see court-of-historical-memory.png for the architecture, stone, and
candlelight language — this is a working back office of that court).

A candlelit records office. Include, clearly and separately visible:
- A large open petition ledger on a stand (left side)
- A heavy brass seal press on a small locked cabinet
- A wall shelf of ribboned, sealed verdict rolls
- A posted placard with ruled script-like lines (no readable text)
- A florid, oversized proclamation document with a large red wax seal,
  displayed prominently — deliberately the fanciest object in the room
- A plain parchment with a small seal (the oath) filed in an open
  pigeonhole, modest by contrast

Composition: props distributed left/center/right so six distinct click
targets do not overlap; mid-shot, eye level, like the other
investigation rooms.
```

### 1c. Archive — prop-insertion EDIT (guarantee every hotspot an anchor)

```
Asset: archive-library-investigation.png
Location: src/assets/backgrounds/archive-library-investigation.png
Task: revise this existing background by adding props. Keep the overall
composition, shelving, camera angle, and lighting unchanged.

ADD, clearly and separately visible:
- A reading stand holding a large closed codex with metal clasps,
  prominent (this is the room's key evidence object)
- A posted/pinned document with a hanging seal on a ribbon (a copy of
  a papal decree), on a wall or board
- A thin, rough pamphlet lying apart from the fine bound volumes
- One shelf section where the books are visibly chained to the wood
- A small labeled shelf run of uniform record volumes (the synod
  records), distinct from the general collection

Also leave clear floor space at one side for a standing character
sprite (a scholar works in this room).
Output: overwrite the same file, same dimensions.
```

---

## 2. Evidence pickups (any time; transparent-keyed like Ep1 pickups)

Format for all: single object, centered, plain background for keying,
matching the rendering style of the existing evidence pickups.

### 2a. Worms Subscription Roll (`ep2-ev-roll`)
```
A wide parchment roll, partially unrolled, dense with script-like
signature marks in two columns and a row of many small red wax seals
along the bottom edge. Official, crowded, heavy with names.
No readable text.
```

### 2b. Attestation of the Reform Synods (`ep2-ev-attestation`)
```
A neat scholar's scroll, tightly written script-like lines with dated
margin notations, one modest seal on a plain ribbon. Precise and
unglamorous — a working document, not a display piece.
No readable text.
```

### 2c. Proclamation of the Assembly's Righteousness (`ep2-ev-proclamation`)
```
An ornate proclamation on fine parchment: oversized red wax seal,
gold-touched border flourishes, elaborate opening capital. It should
look MORE official and more expensive than any other document in the
game — all dress, no substance is the joke. No readable text.
```

---

## 3. Character sheet (any time before testimony ships)

### 3a. Henry IV expressive sheet — see prompt already provided in chat
New file: src/assets/characters/henry_iv/sprites/henry-iv-expressive-sprite-sheet.png
3x2 grid, 1536x1024: PROUD / DISMISSIVE / AMUSED // SHAKEN / COMPOSED /
ANGRY. Matches existing Henry sheet framing and likeness (use his
reference sheet). Until it lands, these frameIds alias to the nearest
existing cells — content is not blocked.

---

## 4. Explicitly NOT needed

- Archive background (exists; verify only)
- Gregory VII art (absent this episode by design; Episode 3)
- Excommunication decree, Augsburg notice, Rudolf notice pickups
  (exist; decree is a static archive prop this episode)
- Oath of Fealty pickup (Episode 1 art returns)
- New reader frames (codex/letter/scroll frames cover all six sources)

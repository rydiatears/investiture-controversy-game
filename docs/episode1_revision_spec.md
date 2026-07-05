# Episode 1 Revision Spec — "The Bishop's Ring"

**Status:** Draft for review. No code or content has been changed.
**Basis:** Architecture review (engine sound, keep it) + full playthrough critique (verdict: "guided worksheet wearing Phoenix Wright's suit" — no stakes, brute-forceable contradictions, answer-narrating dialogue, skippable sources).
**Scope:** Content rewrite for Episode 1, plus the minimal engine changes the content depends on. Each section separates **Content (data only)** from **Engine (code)**.

---

## 0. The stakes frame (governs everything below)

**The client is the historical record itself.** The Court of Historical Memory is ruling on what the official account of the investiture ceremony will say. Bishop Anselm has petitioned for the account to read: *the ceremony was purely spiritual; the king's role was ceremonial courtesy.* If the Advocate fails, that partial account is sealed into the record and becomes what every chronicle repeats. Chancellor Otto has retained the Advocate to prevent a half-truth from becoming history.

**Framing constraint (non-negotiable, applies to every new line):** The player is NOT proving the Church wrong or the king right. The finding the player fights for is that investiture carried **both sacred and feudal meaning simultaneously** — the dual character that the Concordat of Worms later formalizes. Anselm's half is *true*; it is *incomplete*. No new dialogue may frame the Church's position as an error corrected by secular clarity, and Historia's rulings must always reaffirm the sacred half while adding the feudal half. Anselm keeps his dignity throughout — he is a sincere man protecting his self-image, never a caught liar. (Otto's existing line is the thesis and the tone bar: *"The bishop is not lying. He is telling you the truth as he sees it. Your task is to show this court what he is leaving out."*)

---

## 1. New opening and closing

### 1a. Cold open — rewrite of `ep1-opening-court` (Content, data only)

Replaces the current 5 lines (which pose a seminar question — "why kings cared" — and give the player nothing to protect). New scene is 7 lines; establishes what is being decided, what happens if the Advocate fails, and why Otto hired them. Same scene ID, background, and placements; `characterPlacements` gains the Junior Advocate implicitly via `focusSpeakerOnly`.

> **Historia** (stern): "This court does not try men. It tries accounts. Today it rules on what the record will say about the investiture of bishops — and what this record says, every chronicle and schoolroom will repeat."
>
> **Otto** (formal): "Bishop Anselm has petitioned the court. He asks the record to state that investiture was a purely spiritual rite — ring, staff, prayer — and that the king's part in it was courtesy. Nothing more."
>
> **Advocate:** "And if the court grants the petition?"
>
> **Otto** (confident): "Then that is what happened, Advocate. Forever. I have retained you because half the truth, once sealed, is worse than a lie — it cannot even be argued with."
>
> **Historia** (stern): "Mind your tone, Chancellor. The bishop's half is true. The ring and the staff are sacred, and no finding of this court will make them less so."
>
> **Otto** (thoughtful): "I do not ask the court to make them less. I ask it to notice what else a man was handed when he was handed the staff."
>
> **Historia** (stern): "Then bring evidence. The record keeps what is proven — not what is argued loudly. Advocate, the investiture chapel has been preserved for examination. Begin there."

Design notes:
- Line 5 plants the framing constraint in the fiction itself: the court *starts* committed to the sacred half. The player's job is addition, not refutation.
- Otto's "what else a man was handed" is the episode's question, phrased without naming any evidence (the current opening has Otto list "Lands, income, rights, counsel, service" — cut; it pre-announces the entire evidence set).
- Otto's existing court-transition advice line ("The bishop is not lying…") is **kept verbatim** where it is (`ep1-investigation-complete-otto-1`); the cold open is built to make that line land as a reminder of the retainer, not a non sequitur.

### 1b. Closing — new dialogue scene `ep1-closing-court` (Content + one Engine touch)

Currently testimony jumps straight to the Reflection worksheet. Insert a closing dialogue scene between `ep1-cross-examination` and `ep1-reflection` where the verdict visibly enters the record. Two variants.

**Strong performance** (≤ 2 failed presentations across the episode) — `ep1-closing-strong`:

> **Historia** (formal): "The court finds as follows, and the record will carry it: the ring and the staff are sacred signs, and the ceremony that bestows them is a sacred rite. The court further finds that the same ceremony bound office to land, land to service, and service to the king. Both findings are true. Neither is complete without the other."
>
> **Anselm** (humbled): "Then write also that we prayed, Judge. That the men who held these lands also kept vigils, fed the poor, and buried the dead. If the record must keep both, let it keep both."
>
> **Historia** (thoughtful): "It will, Bishop. That is the only kind of record worth sealing."
>
> **Otto** (confident): "A clean day's work, Advocate. Half-truths die quietly when someone makes them answer questions. Remember how this felt — the next case will not be so gentle."

**Weak performance** (≥ 3 failed presentations) — `ep1-closing-weak`:

> **Historia** (stern): "The court finds that investiture carried both sacred and feudal meaning. The record will carry the finding — though it will not note how narrowly the court arrived at it, nor how often the Advocate asked the evidence to say things it did not say."
>
> **Anselm** (neutral): "The finding is fair. I confess I hoped, once or twice today, that it would go otherwise. Your missteps were… encouraging."
>
> **Otto** (stern): "The Chancellery's confidence in you was expensive today, Advocate. The record is safe. Spend my confidence more carefully in the next case."

Design notes:
- Anselm gets the last dignified word in the strong variant — the record keeps his half too. This is the non-Whig close.
- The weak variant costs the player nothing mechanically; the cost is being *seen* missing, by all three characters.

**Engine (code) for 1b:**
- `COMPLETE_TESTIMONY` must branch on performance. Add to `TestimonyScene`:
  ```ts
  nextSceneIdByPerformance?: { strong: string; weak: string; maxMissesForStrong: number };
  ```
  Miss count is derivable from existing state — `feedbackRecords.filter(r => r.episodeId === ep && r.kind === "misconception").length` — so **no new state field** is needed. Reducer change is one branch in `COMPLETE_TESTIMONY` (state.ts:618). Keep plain `nextSceneId` as fallback so other episodes need not use it.
- No other engine change: the closing scenes themselves are ordinary `DialogueScene` data.

---

## 2. Escalation arc across the three statements

All dialogue data; no engine changes. The mechanism: failure exchanges are per-contradiction data (`failureFeedbackLinesByEvidenceId`), so escalation is written *across statements* — statement 1 failures are patient, statement 2 brisker, statement 3 sharp. Within-statement escalation (2nd failure on the same statement harsher than the 1st) would need an attempt counter in state; **deferred** — the across-statement arc gives the feel at zero engine cost.

### Pacing rule for all failure exchanges (governs 2a–2b)

Every failure exchange in `failureFeedbackLinesByEvidenceId` is exactly **three lines**:

1. **Historia's rebuke** — temperature set by the statement (patient → brisk → sharp), graded near-misses acknowledged with "Close" (§3d).
2. **One character beat** — Anselm's growing confidence, or Otto's displeasure (statement 2 only).
3. **Historia's Socratic hint** — the existing "Judge's question:" line, kept **byte-identical** in all nine exchanges. It stays last so a struggling player always exits on the teaching line.

The playthrough critique flagged the failure loop as the episode's drag point; three lines is the ceiling, not a target to exceed later.

### 2a–2b. The nine failure exchanges (Content — FINAL COPY)

All rebukes and beats below are final; hints are the current build's judge-2 lines, unchanged.

**Contradiction 1 (statement 1, ceremony — patient).** Beat for all three (Anselm, `neutral`): *"If it please the court — the Advocate's own evidence seems to say what I have said all along."*

| Presented | Historia's rebuke (line 1, `stern`) |
|---|---|
| Ring & Staff | "Advocate, the bishop just told you the ring and staff are sacred symbols. You are confirming his claim, not challenging it. Try again." *(kept from current build)* |
| Map | "The map shows what the bishopric controls. The bishop's claim is about the ceremony itself." |
| Ledger *(near-miss)* | "Close, Advocate — the ledger proves the office owed the crown service. But the bishop's claim is about the ceremony. What was sworn in the chapel, not what was collected after?" |

**Contradiction 2 (statement 2, lands — brisk).**

| Presented | Historia's rebuke (line 1, `stern`) | Beat (line 2) |
|---|---|---|
| Ring & Staff | "The court has seen the ring and staff. The bishop is discussing his lands. Match the evidence to the claim." | Otto, `stern`: "Advocate. I did not retain you to strengthen the petition." |
| Oath *(near-miss)* | "Close — the oath binds the man. But the bishop has just conceded the man is loyal. His claim is that the bishopric owes nothing. What names the office, not the person?" | Anselm, `confident`: "I begin to think the record may be sealed as I petitioned it, Judge." |
| Map | "The bishop does not deny his holdings, Advocate — he is proud of them. Extent is not the question. Obligation is." | Anselm, `confident`: "I begin to think the record may be sealed as I petitioned it, Judge." |

**Contradiction 3 (statement 3, "everything else is secondary" — sharp).** Beat for all three (Anselm, `confident`): *"Perhaps the difficulty, Advocate, is that there is nothing to find."*

| Presented | Historia's rebuke (line 1, `stern`) |
|---|---|
| Ring & Staff | "Advocate. The record is one careless afternoon away from being sealed half-empty. Read the claim. Then choose." |
| Oath | "The oath is answered and entered. The bishop now claims his worldly role is small. You are re-arguing a finding this court has already made." |
| Ledger *(near-miss)* | "Close — the ledger shows what the office owed. But the bishop calls all of it secondary. Show the court the scale of what he governs, or concede the point." |

The generic `failureFeedbackLines` fallback on each contradiction (added in the engine batch) is unchanged — it never fires in Episode 1 and needs no escalation.

### 2c. The flash of anger — Anselm at contradiction 3 (Content)

The current success exchange for contradiction 3 already contains Anselm's best line ("I do not deny the map. I deny that it defines me"). Precede it with one beat of temper — the only one in the episode, so it lands:

> **Anselm** (startled): "Towns and tolls — is a man to be inventoried? Is that what this court calls memory?"
>
> **Anselm** (defensive): "…I do not deny the map. I deny that it defines me."

The existing Otto reply ("No one says it defines you, Bishop…") and Historia ruling follow unchanged in position (ruling rewritten per §3).

### 2d. Otto reacts to performance (Content)

- After the **first solved contradiction** (append to the END of success exchange 1, after Historia's ruling): **Otto** (`confident`): "There it is. The court remembers what petitions omit."
- Otto's statement-2 failure line is folded into the §2a–2b table (ring-and-staff row) to respect the three-line pacing rule.
- Otto's closing reactions are handled by the §1b variants.

---

## 3. De-narration pass

Every line where the Advocate or Historia announces the conclusion the player should be forming, with replacements. Rule applied throughout: **characters may react, evade, and prompt; only the player connects claim to evidence.**

### 3a. The Advocate's summarizing press-final lines (all three cut/replaced)

| ID | Current line | Problem | Replacement |
|---|---|---|---|
| `ep1-press-ceremony-advocate-2` | 'The bishop acknowledges "oaths of various kinds" but calls them formalities. The evidence may tell a different story.' | Names the contradiction and points at the evidence. | **Historia** (stern): "The witness says no one remembers the old words. The record remembers, Advocate. Consult it before you make claims in this court." *(Speaker changes to Historia; doubles as the in-fiction source prompt for §5.)* |
| `ep1-press-lands-advocate-3` | "The bishop insists his obligations to the crown are personal, not institutional. The evidence may show otherwise." | States the exact gap to attack. | **Anselm** (neutral): "Write it as I said it, clerk: the bishopric serves God. What I owe anyone else, I owe as one man among many." *(He restates his claim more absolutely — sharpening the target without labeling it.)* |
| `ep1-press-secondary-advocate-2` | 'The bishop says the secular obligations "came with the office." That is precisely the point. They are not separate from the office - they are built into it.' | Announces the episode's thesis before the player presents. | **Historia** (thoughtful): "'Came with the office.' The court will weigh how much came with it. Proceed, Advocate." *(Repeats his words back neutrally; "how much" gestures at scale without naming the map.)* |

### 3b. Keyword collisions (contradictions 1–2)

| ID | Current line | Problem | Replacement |
|---|---|---|---|
| `ep1-press-ceremony-bishop-1` | "There are... formalities. Oaths of various kinds. Administrative details. But the heart of the ceremony is the bestowal of the ring and the staff." | Says "oaths"; correct evidence is titled "Oath of Fealty" — solvable by word-match. | **Anselm** (defensive): "The king places the ring on my hand, and the staff in it. There are words spoken — old words, about the lands, because a bishop must eat like other men. No one remembers the words. They remember the ring." *(Evasion preserved — he waves at "old words about the lands" without naming what kind of words. The player must recall, or consult, what was sworn.)* |
| `ep1-press-lands-advocate-2` | "And does the bishopric owe anything to anyone outside the Church? Any obligations that flow not to God but to the crown?" | "Owe/crown" points straight at the "Royal Service Ledger" card. | **Advocate:** "A generous accounting, Bishop. And is the diocese's account settled once God is served — or does anyone else keep a ledger of their own?" → *revised:* "A generous accounting, Bishop. And is the diocese's account settled once God is served — or does anyone else have a claim on it?" *(Cut "ledger" from the Advocate's mouth; "claim" is generic.)* |

Also cut from the current press-1 Advocate opener the phrase "Does nothing else happen during investiture?" → keep; it is a legitimate open question, not an answer.

### 3c. Historia's echo rulings (all three rewritten)

Pattern: currently each success ruling restates the Advocate's presentation line from two lines earlier. Replacement pattern: **"Accepted" + the finding entering the record + one sentence of consequence or context the player hasn't heard yet** — the ruling must *add*, and must always carry both halves (framing constraint).

| ID | Current line (abridged) | Replacement |
|---|---|---|
| `ep1-success-ceremony-judge-1` | "Accepted. The ceremony was not merely a bestowal of sacred symbols. It also bound the bishop to the king through an oath of fealty - a political obligation, not a spiritual one." | "Accepted, and entered: the rite that made a man a shepherd of souls made him, in the same hour, a sworn man of the king. Two promises, one ceremony. The court begins to see why men would one day fight over who may hold it." |
| `ep1-success-lands-judge-1` | "Accepted. The bishopric's lands did not serve the Church alone. The office carried documented obligations to the crown - military, administrative, and political." | "Accepted, and entered: the same lands that fed the poor lodged the king's messengers and mounted his knights. The court does not find hypocrisy in this, Bishop. It finds an office standing in two worlds — and enters that it stood in both honestly." |
| `ep1-success-secondary-judge-1` | "Accepted. The bishop's spiritual vocation is genuine, but the office encompasses far more than spiritual duties. A bishopric is a territorial lordship as well as a pastoral charge." | "Accepted, and entered: the office is a pastoral charge and a territorial lordship, and the record will refuse every account that keeps one and drops the other. That refusal, Advocate, is what this court is for." |

### 3d. Contradictions 1–2 reworked toward contradiction 3's model

Contradiction 3 works because the claim is about **scale**, the near-miss gets graded ("Close — the ledger shows obligations… but"), and the aha belongs to the player. Apply the same shape:

- **Contradiction 1** becomes a claim about **kind**: after the §3b rewrite, Anselm's claim is "the words were incidental; the ceremony was the ring and staff."
- **Contradiction 2** becomes a claim about **direction of obligation**: "the lands serve God's purposes; what I owe the king, I owe personally."

The graded failure lines implementing this (ledger as C1's near-miss, oath as C2's near-miss, "Close —" grading) are written out in the §2a–2b table — that table is the single source of truth for all failure copy.

All of §3 is **Content (data only)**. It also requires **deleting the redundant string-feedback fields** so the lines exist in exactly one place — see Appendix.

---

## 4. Investigation rework

All **Content (data only)** — `InvestigationHotspot` without an `evidenceId` already shows its `description` as examine text; Episode 1 currently uses zero of these.

### 4a. Rebalance the rooms

Move the **Oath of Fealty** hotspot from the antechamber to the **chapel** — it is sworn during the ceremony; it belongs at the altar. (Chapel art has been regenerated with a parchment lectern to the right of the altar steps, same filename; the oath hotspot rect goes over that lectern, roughly `xPct 58, yPct 60, widthPct 16, heightPct 24` — tune against the placed asset.) Result: chapel = Ring & Staff + Oath (the ceremony's two halves, side by side — the episode's thesis as level design); antechamber = Map + Ledger (the administrative world). Update both scenes' `incompleteFeedback` strings and Historia's court-transition line ("one from the chapel, three from the chancery… notice that ratio") to the new 2/2 split — e.g.:

> "Four items — two sworn in the chapel, two filed in the chancery. Notice that the ceremony and the accounting each supplied half. The court will now hear Bishop Anselm."

### 4b. Flavor hotspots — Royal Chapel (4 new, no evidenceId)

- **The altar cloth:** "Silk, and recently cleaned. Someone knelt here within the week. Whatever this court decides investiture meant, men treated the place where it happened with fear and love." *(Note: examine text renders as plain text in-game — no markdown emphasis in hotspot descriptions.)*
- **The altar candles:** "Lit for the ceremony and never allowed to gutter. The chronicle will record who invested whom; it will not record the candlelight, which is most of what anyone present remembered."
- **The processional carpet:** "A woven cross runs its length, straight to the altar steps. Everyone who walked it — bishop, chancellor, king — ended it kneeling. Worth remembering when someone tells you this was simple." *(These two were originally drafted as a censer and a king's kneeler; reworded to props the chapel art actually depicts.)*
- **Donor portrait in the fresco:** "A painted nobleman offers a tiny church held in both hands. His name is worn away. His gift is not. Land given to God — and someone's grandson still argues about who administers it."

### 4c. Flavor hotspots — Chancery Antechamber (4 new, no evidenceId)

Art note: the antechamber background already depicts a sealed scroll on the bottom-left lectern (it was painted as the oath's original home). **No art change needed** — that painted scroll is repurposed as the first flavor hotspot below, inheriting the old oath hotspot's rect. It doubles as a deliberate false lead: a document that looks like evidence and isn't, in the room where documents get copied.

- **The scribe's lectern** (the painted sealed scroll, old oath rect): "A fair copy, half-finished — the chancery registers what the chapel swears. The original went back to the altar. Even promises to God get filed in duplicate."
- **Pigeonholes of correspondence:** "Letters sorted by diocese. The chancery writes to bishops more often than to counts. Draw no conclusion yet — but notice who fills the shelves."
- **The seal matrix:** "The royal seal, kept an arm's reach from the chapel door. Ceremonies happened in there. Paperwork happened out here. The distance between the two rooms is four steps."
- **A worn bench:** "Polished by generations of waiting petitioners. Bishops-elect sat here too, before the ceremony. What did they think about while they waited? The staff? Or the lands?"

Design note: each flavor hotspot does quiet worldbuilding for the thesis (sacred and administrative interpenetrating) without stating it. The seal matrix and kneeler entries are deliberate mirror images.

---

## 5. Sources into play

### 5a. The soft gate (Engine + small Content)

**Rule:** evidence that has a `sourceDocumentId` cannot be *presented against a contradiction* until its source document has been opened and marked read. Collecting, selecting, and inspecting stay ungated. Ring & Staff has no source document and is exempt — so the gate never blocks the "confirm his claim" comic failure.

Consequence by design: contradiction 1's correct evidence (Oath) is gated, so every player reads the oath's actual words before their first success — which sets up 5b.

**Engine (code):**
- **Reducer:** one new guard branch in `PRESENT_EVIDENCE` (state.ts:511), after the `selectedEvidenceId` check: if `getEvidence(id)?.sourceDocumentId` exists and is not in `readSourceDocumentIdsByEpisode[episodeId]`, return state with a Historia feedback line instead of a ruling. **No new state fields** — `readSourceDocumentIdsByEpisode` already exists and `MARK_SOURCE_READ` already writes it.
- **UI:** unread badge on evidence cards in `EvidenceDeck` and `EvidenceInventory` for gated-unread items. The asset already exists and is already imported: `decorativeAssets.markerReadRequired` (assets.ts:43) — currently unused.
- **Schema cleanup:** `SourceDocument.requiredForProgress` (types.ts:117) is currently dead. Delete it; the gate keys off "evidence has a sourceDocumentId," which is simpler and self-maintaining.

**Content (data):** the gate's refusal line, in fiction (new `uiFeedback` entry):

> **Historia:** "Not yet, Advocate. In this court we do not wave documents we have not read. Consult the record; then make your claim."

Plus §3a's press-1 replacement line, which prompts the habit *before* the player first hits the gate.

### 5b. The Advocate quotes the oath (Content, data only)

Rewrite `ep1-success-ceremony-advocate-1` so the presentation quotes the source document's actual excerpt lines (sources.ts, `ep1-oath-source`):

> **Advocate:** "The record keeps the old words the bishop says no one remembers. *'I will be faithful in counsel and aid concerning the lands committed to my office. I will not knowingly work against the peace or rights of the lord from whom these temporal holdings are received.'* Spoken in the chapel, Judge. In the same hour as the ring."

Anselm's reply ("The oath is... customary…") stays. This is the payoff of the gate: the player has just read those exact lines in the scroll reader, and now hears them weaponized.

---

## 6. Failure cost — two options

**Option A — dialogue escalation only (no mechanical cost).**
§2's escalation arc plus the §1b weak-performance closing. Misses cost face, not points.
*Pros:* wrong answers carry the episode's best teaching (the graded feedback); punishing exploration works against the pedagogy; zero engine work beyond §1b's branch.
*Cons:* brute force remains free in points terms; the meter stays a pure accumulator; players who notice never fear the Present button.

**Option B — misses reduce the score; meter reframed as the court's confidence.**
Each failed presentation applies a small penalty (−1 to one axis, floor 0), and the Authority meter is renamed/reframed as **"The Court's Confidence"** — it now reads as *how the court currently regards the Advocate*, which makes both gains and losses diegetic and pairs naturally with §2's escalating dialogue.
*Engine:* per-contradiction `missPenalty?: Partial<AuthorityScore>` on the `Contradiction` type; `scoreWithDelta` needs a `Math.max(0, …)` floor (it currently only clamps the ceiling); label/copy changes in `AuthorityMeter`. All small, but they **require the per-episode score rework first** (see Appendix) — a global cross-episode meter that failures drain would be miserable.
*Pros:* the Present button matters; performance variance feeds the §1b closing variants coherently; "confidence" reframing makes the meter legible for the first time.
*Cons:* a struggling student's meter visibly drains while they're being taught; needs tuning so a maximally-clumsy run still ends respectable.

**DECISION (2026-07-05, after family playtest): Option A for Episode 1.** No mechanical failure cost; the escalation dialogue (shipped in §2) carries the consequences, and Otto's strong-closing line ("the next case will not be so gentle") sets up harder rules for Episode 2. Option B (Court's Confidence penalty) is deferred as an Episode 2 difficulty step-up; the engine work it needs (per-episode score, floor clamp) already shipped in the engine batch, so adopting it later is a `missPenalty` field on `Contradiction` plus meter copy.

*(Original recommendation, superseded:)* Option B, gently, and take Option A's dialogue anyway (they're not exclusive; §2 ships regardless). Penalty of −1 confidence per miss with a floor, sized so that even a worst-case run ends around half. The deeper reason: §1b already makes performance matter narratively; a meter that doesn't move on failure would contradict what the characters are saying. Sequencing: Option B waits for the per-episode score rework; if that slips, ship Option A first — the spec is written so B layers on later without rewriting any dialogue.

---

## 7. Appendix — engine punch list

Small engine fixes this spec depends on (D) or that should ride along (R):

1. **(D) Per-episode authority score.** Currently one global `AuthorityScore` with maxima hardcoded in *two* places (state.ts:57 `maxScore`, AuthorityMeter.tsx:10 `maxByKey`), tuned to Episode 1 — Episode 2 would start with a full meter. Make the score per-episode (`authorityScoreByEpisode: Record<string, AuthorityScore>`) and derive maxima from content (sum of `scoreDelta`s across the episode's contradictions + source-read points) in one shared helper. Required by §6 Option B; bump `SAVE_VERSION`.
2. **(D) Score floor.** `scoreWithDelta` clamps only the ceiling; add `Math.max(0, …)` for §6B's negative deltas.
3. **(D) Performance-branched testimony exit.** `nextSceneIdByPerformance` on `TestimonyScene` + one branch in `COMPLETE_TESTIMONY` (§1b).
4. **(D) Source gate.** One guard branch in `PRESENT_EVIDENCE` + unread badges in two components + delete dead `requiredForProgress` (§5a).
5. **(R) Fix the contradiction-less-statement soft-lock.** Pressing a statement with no `contradictionId` funnels the player into the challenge phase with no exit (statement tabs disable outside the `statement` phase). Fix: after the press exchange, statements without a contradiction return to `statement` phase instead of entering `challenge`. We will want press-only statements in future episodes (they restore Press as a real choice), so fix now.
6. **(R) Drop the redundant string-feedback fields.** `Contradiction.successFeedback` / `failureFeedback` / `failureFeedbackByEvidenceId` duplicate the `…Lines` variants; the §2–§3 rewrite should not be done twice. Keep the lines arrays; derive any flat string via the existing `flattenFeedbackLines`. Same for `TestimonyStatement.pressFeedback` and `InvestigationScene.completeFeedback`.
7. **(R) Remove the dead `unlocks` field** on `Contradiction` (types.ts:162) — defined, never read by the reducer. Delete rather than implement; nothing in Episodes 1–3 needs it, and dead schema invites content that silently does nothing.
8. **(R) Hide the Settlement Quality bar until Episode 4.** A permanently-0/4 meter on screen all episode signals "broken" to the player. Either filter meter rows to axes with a nonzero derived max for the current episode (falls out of item 1 naturally), or add a per-episode axis visibility list.
9. **(R) De-duplicate the shared court-transition lines** between the two investigation scenes (same `completeFeedbackLines` copy-pasted with identical IDs in `ep1-royal-chapel-investigation` and `ep1-royal-chancery-antechamber`) — hoist to a shared constant in the data file. Content hygiene, no engine change.

---

## 8. Build order recommendation

1. **Engine batch 1 (prerequisites):** Appendix items 1, 2, 6, 7, 8 — per-episode score with derived maxima, floor, schema cleanup, meter visibility. One PR; bump save version once.
2. **De-narration + contradiction rework (§3) and escalation arc (§2):** pure data, the highest fun-per-line change, and it locks the new voice before any new scenes are written in the old one.
3. **Opening + closing (§1):** data, plus Appendix item 3 (the one small branch). Write the closings after §2 so the variants pay off lines the player has already heard.
4. **Investigation rework (§4):** pure data, independent of everything else; can run in parallel with 2–3.
5. **Source gate (§5):** Appendix item 4 + the quote rewrite. Last among the content-visible changes because it changes difficulty; tune after §3's contradictions are in their final form.
6. **Failure cost (§6 Option B) + soft-lock fix (Appendix 5):** after a playtest of steps 2–5 — decide the penalty size against the real difficulty, not the current build's.

Each step leaves the game shippable; nothing in 2–4 depends on 5–6 landing.

---

*End of spec. Awaiting review before any implementation.*

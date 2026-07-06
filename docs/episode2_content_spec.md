# Episode 2 Content Spec — "False Monk, False King"

**Status:** Draft for review. No code or content has been changed.
**Basis:** Episode 1 shipped and playtested; this spec was designed section-by-section in review (witness structure, petitioner, rooms, partial credit, penalties all settled before drafting).
**Scope:** Full Episode 2 content plus the engine changes it depends on. Each section separates **Content (data only)** from **Engine (code)**. All quoted dialogue, hotspot text, source excerpts, and rulings below are FINAL COPY — plain text, no markdown emphasis in any player-facing string.

**Prerequisites already shipped (per Ep1 spec):** per-episode authority score with derived maxima, score floor, `nextSceneIdByPerformance`, source read-gate, press-only statement fix.

---

## 0. The stakes frame (governs everything below)

**Henry IV has petitioned the court** — in the imperative mood. The king instructs the Court of Historical Memory to seal the verdict of Worms (January 1076) as the official record: that the assembly of German bishops lawfully and freely renounced Gregory VII, a false monk seated by fraud, with no claim on kings and no argument worth the name. Henry himself will testify in defense of his petition. He is the episode's sole witness; Gregory does not appear (he is saved for Episode 3, Canossa, where his motives are the question).

**Chancellor Otto's position (resolves the patron problem):** Otto is imperial-side realpolitik, and this petition is bad statecraft. The empire's true grievances — bishops central to royal administration, a deposition of a crowned king without precedent — only survive in the record if the overclaim ("no argument worth the name") is cut away. Otto retains the Advocate not against the empire but against the empire's flattering version of itself. The Advocate never works against their patron; they work against their patron's king's overclaim, with the patron's blessing.

**Framing constraint (non-negotiable, applies to every new line):** The finding the player fights for is that BOTH sides claimed real authority from real institutions — Henry from anointed kingship and the customs of royal investiture, Gregory from the reform tradition and the written claims of the Roman church. Never "one side saw through the other." Every ruling carries both halves: what is true in Henry's petition (real grievances, unprecedented papal act) AND what it omitted (interested judges, an old case, written claims). The correction against Gregory's absence is never that he schemed — it is that his case was BIGGER and more serious than the petition admits. Henry keeps his dignity in both closings; he is a proud king cornered, never a buffoon.

**New this episode (promised by Ep1's closing):** wrong presentations now cost score (§6), and the opening scene announces it in fiction.

---

## 1. Opening and closings

### 1a. Cold open — new dialogue scene `ep2-opening-court` (Content, data only)

Background: court. Present: Historia, Otto, Advocate.

> **Historia** (stern): "The court is in receipt of a petition. It does not often receive petitions written in the imperative mood."
>
> **Otto** (formal): "From Henry, king of the Romans. He instructs the court to seal the verdict of Worms as the record: that his bishops freely and lawfully renounced Gregory — a false monk, seated by fraud, with no claim on kings and no argument worth the name."
>
> **Advocate:** "Instructs?"
>
> **Historia** (stern): "Kings request nothing, Advocate. The petition will be heard like any other. This court does not take dictation — not even from crowns."
>
> **Otto** (thoughtful): "Understand me before you begin. Parts of that petition I would carve in stone. The bishops of Worms had real grievances, and no pope had ever deposed a crowned king — the outrage is not invented. But an untested record is worth nothing, Advocate — least of all to the empire. If the king's every word is true, the testing will cost him nothing."
>
> **Advocate:** "So I am retained against my own patron's king."
>
> **Otto** (formal): "You are retained against an untested record. The king will testify in defense of his petition. The archive and the assembly hall at Worms have been preserved for examination — and the records annex holds the petition itself. If anything was left out at Worms, it is in those rooms. Go and see. And read."
>
> **Historia** (stern): "One more thing, Advocate. This court's patience now has a price. Present carelessly, and the record will note it against you. Begin."

Design notes:
- Line 4 is the stakes and Historia's character in one stroke; line 5 is Otto's motive (the tone bar for his whole episode); line 8 announces the missPenalty diegetically so the mechanic never feels like an unannounced rule change.
- REVISED IN PLAYTEST (July 2026): line 5 originally pre-loaded the "both halves" verdict ("when that overclaim collapses..."), which told the player up front that the king was overclaiming — a de-narration violation. Otto's motive is now procedural, not substantive: an untested record is worthless; if the petition is all true, testing costs nothing. He keeps his partisan hope for the true half (grievances real, deposition unprecedented — historical facts, not verdicts). The overclaim is the player's to discover; Otto's "half right" nudge stays in the post-investigation transition, where the player already holds the evidence.
- No line names any evidence item.

### 1b. Closings — `ep2-closing-strong` / `ep2-closing-weak` (Content, data only)

Reuses `nextSceneIdByPerformance` (shipped). `maxMissesForStrong: 2`. **Partial-credit presentations (§3) do NOT count as misses** for this threshold.

**Strong performance (≤ 2 wrong presentations) — `ep2-closing-strong`:**

> **Historia** (formal): "The court rules on the petition of Henry, king of the Romans. Granted in part: the record will carry that the bishops of Worms had true grievances, that the pope's deposition of a crowned king was without precedent, and that the king did not invent his outrage. Denied in part: the record will also carry that the judges of Worms were the king's own men, that the case against lay investiture was decades old, and that the pope's claim over kings stood written before the king's letter was sealed. The petition asked for half a truth. The court has completed it."
>
> **Henry** (composed): "You have made my case smaller, Judge. You have not made it nothing. Write that a king came to this court and left still a king."
>
> **Historia** (thoughtful): "The record would not dare say otherwise, Majesty."
>
> **Otto** (confident): "Well argued, Advocate. The empire's honest case will outlive the flattering one — which is the only kind worth filing. Rest while you can. The next case is in the snow."

**Weak performance (≥ 3 wrong presentations) — `ep2-closing-weak`:**

> **Historia** (stern): "The court rules on the petition, and the ruling stands as it would have stood — the record keeps what is proven. But the record will also note that the Advocate spent the court's patience freely, and that the proof arrived late and by a wandering road."
>
> **Henry** (composed): "For what comfort it is, Advocate — you stumbled often enough to give me hope. A king remembers who gave him hope, even in a losing cause."
>
> **Otto** (stern): "The Chancellery's confidence bought a verdict today, and very little style. The verdict will do. Next time read first and present second — the snow at Canossa will not forgive what I have forgiven."

Design notes:
- The strong ruling is the petition tally promised by the stakes frame: granted in part, denied in part, both halves named. It is the non-Whig close — Henry's petition is completed, not humiliated.
- Henry's weak-closing line is his dignity mechanic: cold satisfaction, in defeat, without pettiness.
- Both closings seed Episode 3 ("the snow").

---

## 2. Investigation — three rooms, one interview

Escalation from Episode 1's two silent rooms: three rooms, and one of them contains a person. Room order as listed is the suggested unlock order (annex first — lightest room, holds the petition and the false lead).

### 2a. Room 1 — Court Records Annex (`ep2-records-annex`)

**Art:** reuse/crop of the existing court background (a corner of the court dressed as a records office). No new background required — flag only if the crop reads poorly in playtest.

**EVIDENCE hotspots (2):**
- **Proclamation of the Assembly's Righteousness** → evidence `ep2-ev-proclamation` (the deliberate false lead, now collectible — see §4)
- **Oath of Fealty** → evidence `ep2-ev-oath` (returning Episode 1 exhibit, pulled from the court's own files; art exists)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The petition ledger:** "Petitions entered by season. Most ask the court to remember something. The king's is the only one this year that instructs it to."
- **The seal press:** "The court's seal, kept under lock. What it touches becomes the account every chronicle copies. The clerk cleans it daily and looks at no one while he does."
- **Shelf of sealed verdicts:** "Rows of closed cases, each ribboned shut. Somewhere in every one, someone's half-truth died asking questions. The bishop's case from last season sits third from the left."
- **The clerk's placard:** "Rules of the records office, posted: no document leaves; no seal without a ruling; read before you argue. The third rule is underlined twice, in a tired hand."

### 2b. Room 2 — The Archive (`ep2-archive`)

**Art:** existing archive/library background.

**NPC hotspot (1) — NEW HOTSPOT TYPE, see §7 punch list:**
- **Magister Canon** (sprite exists). Clicking launches dialogue scene `ep2-canon-interview` (§2d), then returns to the room. Completing the interview grants evidence `ep2-ev-attestation`.

**EVIDENCE hotspots (1):**
- **Codex on the reading stand** → evidence `ep2-ev-codex` (Dictatus Papae excerpts; pickup art exists: Dictatus codex)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **A copy of the excommunication decree:** "A copy of the pope's answer to the king's letter: excommunication, and the king's subjects loosed from their oaths. Dated February 1076 — the month after Worms. Whatever else is argued in this case, the order of events is not: the king wrote first." *(Uses the existing excommunication-decree pickup art as a static prop if convenient; it is deliberately NOT evidence this episode — its job is chronology.)*
- **The synod shelf:** "Synod records by year: 1049, 1059, 1074, 1075. The reform did not arrive; it accumulated. Dust on none of them — someone consults these often."
- **A pamphlet against simony:** "A tract against the buying of holy office. Anonymous, savage, and older than the present pope's reign. Whoever wrote it was angry a generation early."
- **The chained shelf:** "The rarest volumes, chained to the wood. Knowledge in this age is guarded like treasure because it is copied like treasure — by hand, at cost, and slowly."

### 2c. Room 3 — The Assembly Hall at Worms (`ep2-worms-hall`)

**Art:** existing Worms assembly background.

**EVIDENCE hotspots (2):**
- **The subscription table** → evidence `ep2-ev-roll` (the Worms Subscription Roll)
- **The dispatch chest** → evidence `ep2-ev-letter` (the King's Letter; sealed-letter pickup art exists)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The empty dais:** "The king's seat at the assembly, empty now. From here he watched twenty-six bishops sign. Witnesses disagree on whether he needed to say anything at all."
- **The scribe's bench:** "Discarded drafts of the renunciation, crossed through. In one, the phrase false monk is inserted above the line, in a different ink. Someone sharpened this document before it went out."
- **The banners:** "Imperial banners, one for each duchy. Saxony's hangs slightly apart from the rest. In 1076 that gap is not decoration; the Saxons and the king are barely at peace."
- **An abandoned seat:** "One bishop's place, left in haste — a cushion, a cloak, and no signature on the roll for this seat. Not every churchman at Worms signed. The record rarely mentions the ones who slipped out."

### 2d. The Canon interview — dialogue scene `ep2-canon-interview` (Content, data only)

Launched from the archive NPC hotspot. Grants `ep2-ev-attestation` at the marked line. Canon's function: voice the papal case sympathetically in person (Gregory is absent this episode), hand over the deposition, point the player at the codex without doing their thinking, concede the reform's genuine novelty (nuance modeled by the friendly character), and reinforce the read-gate in fiction.

> **Canon** (dry): "You are Otto's advocate. He warned me you would come with questions and leave with half my library."
>
> **Advocate:** "The petition says the pope had no argument, Magister. Only ambition."
>
> **Canon** (formal): "The petition says. Come — argue with shelves, not with me. The synods of Pope Leo. The decrees of the Roman councils, year upon year, against simony and against lay hands on holy office. I have spent a life among them."
>
> **Advocate:** "A life in the pope's service."
>
> **Canon** (thoughtful): "Yes. Which is why you should not take my word for it — take my deposition. I have sworn it before this court: dates, councils, decrees. Check every one. That is what dates are for."
>
> *(Evidence added: Attestation of the Reform Synods.)*
>
> **Canon** (formal): "And Advocate — one honesty you will not hear from either side's heralds. What my pope has done to a crowned king, no pope had done before. The tradition is old. The step is new. If the court's record keeps the first and drops the second, it will be no truer than the king's petition."
>
> **Canon** (dry): "The registry codex is on the reading stand — the pope's claims, numbered, in his registry's own words. Do not present what you have not read. Historia has grown expensive about it."

Design notes:
- Canon never names which statement any document answers. "Argue with shelves" and "the codex is on the reading stand" are pointers, not solutions.
- His concession line is the framing constraint spoken aloud by the papal side — it pre-loads the "its use was new" half of the §5 rulings.

---

## 3. Partial credit — the new mechanic (Engine + Content)

**Decision (settled in review): Option A.** Some contradictions accept a second-best evidence item. Presenting it RESOLVES the statement — Historia enters a hedged ruling — but at reduced score, and the episode summary reports it distinctly. Teaches: sources are not right or wrong; they are stronger and weaker for a given claim. A near-miss presented where a partial tier exists is not a miss; where no partial tier exists, near-misses still get "Close —" graded failure text (§5) and cost the penalty.

**Engine (code):**
- `Contradiction` gains:
  ```ts
  partialEvidenceIds?: string[];
  partialSuccessLinesByEvidenceId?: Record<string, DialogueLine[]>;
  partialScoreDelta?: Partial<AuthorityScore>;
  ```
- `PRESENT_EVIDENCE` reducer: check accepted → partial → wrong, in that order. Partial resolves the contradiction exactly like accepted (statement unlocks, phase advances) but applies `partialScoreDelta`, applies NO missPenalty, does not increment the miss count, and records the resolution as `"partial"` in whatever per-contradiction record feeds the summary.
- Summary/teacher screen: contradictions resolved partially are listed with the label "entered in a smaller hand" (Historia's phrase, §5) and the stronger item named — so a student sees exactly where their record stands thinner. Exact UI treatment is Claude Code's call.

**Content:** all partial exchanges are written out in §5 alongside the success exchanges.

---

## 4. Evidence items (6) and source documents

**Read-gate:** every presentable item below has a `sourceDocumentId`, so the shipped gate forces reading before presenting — including the false lead, whose source document IS the lesson. The Oath re-registers with an Ep2 source-doc id because `readSourceDocumentIdsByEpisode` is per-episode (see punch list item 4).

**Title discipline:** no title names the answer to any contradiction. In particular the Dictatus item is titled by its physical form, not its content.

### 4a. Evidence items (Content — FINAL COPY)

| id | Title | Short description | Inspect text | Teaching point | Source doc | Art |
|---|---|---|---|---|---|---|
| `ep2-ev-roll` | The Worms Subscription Roll | The signed renunciation from the assembly, with the clerk's annotations. | "Twenty-six names, twenty-six sees, and a clerk's small hand beneath each noting how the see was filled. The names renounce the pope. The annotations complicate the names." | The judges of Worms were interested parties: their offices came from the practice under dispute. | `ep2-src-roll` | **FLAG: needs pickup art** (a signed roll; the scroll reader frame covers the reading side) |
| `ep2-ev-oath` | Oath of Fealty | The sworn bond between bishop and king, entered last case. | "The same oath entered last case: counsel and aid, sworn for the lands of the office. It bound Bishop Anselm. It bound the men of Worms no less." | Continuity item — the general bond it proves is real but less specific than the roll. | `ep2-src-oath` (Ep1 text, re-registered) | exists (Ep1) |
| `ep2-ev-attestation` | Attestation of the Reform Synods | Magister Canon's sworn deposition on the reform's paper trail. | "A scholar's deposition, sworn and sealed. Canon lists synods and decrees the way other men list debts — precisely, and expecting to be checked." | The case against lay investiture predates the quarrel by decades; a partisan source can still establish dated facts. | `ep2-src-attestation` | **FLAG: needs pickup art** (a sealed deposition scroll; low priority — a generic sealed scroll reads fine) |
| `ep2-ev-codex` | Codex from the Lateran Registry | Numbered claims copied from the pope's own registry, dated 1075. | "Numbered claims in a court hand, copied from the registry at the Lateran. They read less like theology and more like statutes." | Gregory's claims were institutional, written, and numbered — including claims that touch crowns. | `ep2-src-dictatus` | exists (Dictatus codex) |
| `ep2-ev-letter` | The King's Letter | Henry's letter to Gregory, written at Worms, January 1076. | "The king's letter to the pope — or to the false monk, as the salutation insists. The fury is articulate. Every line is dated January 1076: after Worms, after everything." | Required reading; as presented evidence it teaches chronology and the difference between a party's words and proof. | `ep2-src-letter` | exists (sealed letter) |
| `ep2-ev-proclamation` | Proclamation of the Assembly's Righteousness | The assembly's public declaration of its own good faith. | "Red wax, fine parchment, and a great many words for one idea: that the assembly judged rightly, on the assembly's own word." | The false lead. A claim is not evidence for the claim — not even sealed in red wax. | `ep2-src-proclamation` | **FLAG: needs pickup art** (florid sealed proclamation; should look MORE official than anything else in the game — that is the joke) |

### 4b. Source documents (Content — FINAL COPY)

All are court "reconstructions" — honest in-world prepared excerpts, per the established fiction. Glossary terms marked inline; excerpt lines are the `excerpt` array entries.

**`ep2-src-dictatus` — codex frame. Title: "From the Registry of Pope Gregory VII"**

Source note: "Prepared for the court from the registry of Pope Gregory the Seventh, set down in the year 1075 — twenty-seven claims in all. Four are reproduced here. The court's copyists attest the excerpts are faithful."

> "That the Roman pontiff alone can with right be called universal."
>
> "That he alone may depose or reinstate bishops."
>
> "That it may be permitted to him to depose emperors."
>
> "That he himself may be judged by no one."

Key lines: 3 and 4. Glossary: **pontiff** — the bishop of Rome; the pope. **depose** — to remove from office.

**`ep2-src-letter` — imperial letter frame. Title: "The Letter of King Henry, Worms, January 1076"**

Source note: "Prepared from the letter of King Henry the Fourth to Pope Gregory the Seventh, written at Worms after the assembly of bishops. The excerpts are faithful. The full letter is longer, and angrier."

> "Henry, king not through usurpation but through the holy ordination of God, to Hildebrand, at present not pope but false monk."
>
> "You have dared to touch me — who, though unworthy, am among the anointed of the Lord, and who, according to the tradition of the holy Fathers, am to be judged by God alone."
>
> "Descend, descend, to be damned throughout the ages."

Key lines: 1 and 2. Glossary: **Hildebrand** — Gregory's name before he became pope; using it refuses him the papal title. **anointed** — consecrated with holy oil at coronation; kings held that this made their office sacred.

**`ep2-src-attestation` — scroll frame. Title: "Deposition of Magister Canon"**

Source note: "The sworn deposition of Magister Canon, scholar of the papal court, reduced to writing and entered as an exhibit. The court reminds the reader: a deposition swears to facts; the deponent's loyalties are on his sleeve."

> "I attest that in the year 1049, Pope Leo the Ninth held synod at Reims, where bishops were made to declare how they had come by their offices — and some fled rather than answer."
>
> "I attest that decrees against simony, the buying of holy office, and against investiture by lay hands were renewed at Roman synods through all the years of my study — long before the present quarrel had a name."
>
> "Of the rightness of these decrees I say nothing here. I attest that they exist, that they are dated, and that they are older than the king's letter by a generation."

Key lines: 2 and 3. Glossary: **synod** — a formal council of churchmen. **simony** — buying or selling church office, named for Simon Magus.

**`ep2-src-roll` — scroll frame. Title: "The Subscription Roll of Worms"**

Source note: "The subscription roll of the assembly at Worms, January 1076, as preserved: the bishops who renounced obedience to Gregory, each name beside his see. The court's clerk has annotated how each see was filled."

> "Siegfried of Mainz. William of Utrecht. Otto of Constance — with more than a score beside, each subscribing renunciation of the monk Hildebrand."
>
> "Clerk's annotation: of the sees subscribing, the greater part were filled by royal investiture within living memory — several by the present king's own hand."

Key lines: 2. Glossary: **see** — the seat and territory of a bishop's office. **subscribe** — to sign one's name beneath a document.

**`ep2-src-oath`** — re-register Episode 1's oath source text unchanged under an Ep2 id (scroll frame, same excerpt lines and glossary).

**`ep2-src-proclamation` — scroll frame. Title: "Proclamation of the Assembly"**

Source note: "Issued at Worms by the assembly, proclaiming its own judgment. Entered so that the reader may see what assertion looks like when it dresses as proof."

> "Let all Christendom know that the bishops here gathered have judged rightly, freely, and in the fear of God alone."
>
> "No man among us was moved by favor, by fear, or by worldly good — as we ourselves do witness."

Key lines: 2. Glossary: **witness (as used here)** — the signers vouching for themselves; the document's only source is its own authors.

---

## 5. Testimony — Henry IV, three sequential statements

Witness: Henry IV (sprite exists). Statements are sequential (N+1 locked until N resolves — shipped mechanic); statements 2 and 3 are written to react to the loss of the previous one, which is where the sequential lock earns its keep. Escalation temperature: statement 1 patient, statement 2 brisk, statement 3 sharp. Pacing rule carried over from Episode 1: **every failure exchange is exactly three lines** — Historia's rebuke, one character beat, then the statement's Judge's question (byte-identical within a statement, always last, so a struggling player exits on the teaching line).

Score axes this episode: historicalClarity, nuance, sourceUse. (settlementQuality reserved for Episode 4; keep its meter row hidden per the shipped per-episode visibility.)

### 5a. Statement 1 — "No man among them had anything to gain"

**Misconception tag:** `worms-bishops-neutral` — the student assumes the churchmen at Worms were disinterested spiritual judges, i.e. reads the event as Church-versus-king rather than noticing churchmen on both sides with stakes on both sides.

> **Henry** (proud): "I summoned my bishops to Worms and they judged freely. Six and twenty men of God renounced Hildebrand — not for my sake, but for the Church's. No man among them had anything to gain."

**Press exchange (4 lines):**

> **Advocate:** "Six and twenty bishops, Majesty. How did so many come to agree so quickly?"
>
> **Henry** (confident): "Because the truth was plain. A monk had seized Peter's chair by fraud. Honest men do not need long to name a thief."
>
> **Advocate:** "And these honest men — how did they come to their offices?"
>
> **Henry** (dismissive): "As bishops always have. By God's will, through lawful hands. You will not make villains of churchmen for holding what God gave them."

*(De-narration check: "lawful hands" is the evasion — he never says whose hands. No line names the roll, the annotations, or investiture.)*

**Contradiction 1:**
- **Accepted:** `ep2-ev-roll`
- **Partial:** `ep2-ev-oath`
- **Wrong:** `ep2-ev-codex`, `ep2-ev-attestation`, `ep2-ev-letter`, `ep2-ev-proclamation`
- **scoreDelta (accepted):** historicalClarity +2, nuance +1, sourceUse +1
- **partialScoreDelta:** historicalClarity +1, sourceUse +1
- **missPenalty:** suggested −1 historicalClarity (see §6 for sizing philosophy; final values are Claude Code's to tune against the derived maxima)

**Success exchange (accepted — roll):**

> **Advocate:** "The roll, Judge. Six and twenty names — and beside each name, a see. Mainz. Utrecht. Constance. And beneath each see, the clerk's annotation: how the chair was filled. The lawful hands were the king's."
>
> **Henry** (defensive): "And what of it? A king has always given the staff. That is the very custom Hildebrand would burn."
>
> **Historia** (formal): "Accepted, and entered: the bishops of Worms judged a pope whose reform, had it stood, would unmake the manner of their own appointment. The court does not enter that they lied — a man may defend his office sincerely. It enters that they were not disinterested. The petition said they were."

**Partial exchange (oath):**

> **Advocate:** "These men were sworn to the king before they were seated at Worms, Judge — the same oath this court entered last case. Counsel and aid, for the lands of the office."
>
> **Henry** (confident): "Sworn men may still speak truth, Advocate."
>
> **Historia** (thoughtful): "Accepted, though the court notes a stronger proof sat in the Advocate's file. The oath binds bishops in general; the roll would have named these bishops, and their sees, and their debts. Entered, in a smaller hand: the judges of Worms were the king's sworn men."

**Failure exchanges (patient).** Judge's question for all statement-1 misses, byte-identical, always line 3:

> **Historia:** "Judge's question: the king says these men had nothing to gain. What did each man at Worms hold — and who handed it to him?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Codex | "The codex tells the court what the pope claimed. The king's claim is about his bishops. Match the evidence to the claim." | **Henry** (dismissive): "Is my accuser's book the best you have? Read it aloud, Advocate. I have heard it." |
| Attestation | "The scholar attests to synods and decrees. The king spoke of the men at Worms — who they were, and what they held." | **Henry** (confident): "Take your time, Advocate. My bishops have waited out worse storms than you." |
| Letter | "The letter proves what the king said. His claim is about what his bishops stood to gain. His words do not answer for their holdings." | **Henry** (confident): "Take your time, Advocate. My bishops have waited out worse storms than you." |
| Proclamation | "The assembly proclaims itself righteous, and you hand the court the proclamation as proof. A claim is not evidence for the claim, Advocate — not even sealed in red wax." | **Henry** (amused): "It is a handsome seal, though." |

### 5b. Statement 2 — "Forged for one target"

Written to react to the loss of statement 1: Henry concedes the small point to fortify the large one.

**Misconception tag:** `gregory-case-ad-hoc` — the student believes Gregory invented his claims as a personal weapon against Henry; the personality-conflict reading of the whole controversy. (This is the misconception a modern student is most likely to carry in.)

> **Henry** (proud): "Very well — my bishops are men, and men hold lands. But mark what Hildebrand is. This so-called case against kings was hammered together in a season — forged for one target. Before he wanted my crown, no such doctrine existed."

**Press exchange (5 lines):**

> **Advocate:** "No such doctrine, Majesty? None at all?"
>
> **Henry** (dismissive): "Show me the council that proclaimed it. Show me the ancient canon. You will find a monk's ambition, dressed in a year's worth of ink."
>
> **Advocate:** "A year's worth."
>
> **Henry** (confident): "Since he set his eye on me. Ask anyone — anyone who does not eat at the Lateran's table."
>
> **Advocate:** "The court prefers documents to dinner guests, Majesty. We will see what the shelves say."

*(De-narration check: Henry demands proof of age and pre-emptively poisons partisan sources — which sets up the attestation's partisan-source ruling — without any line naming the deposition or the synods.)*

**Contradiction 2:**
- **Accepted:** `ep2-ev-attestation`
- **Partial:** `ep2-ev-codex` (dated 1075 — proves the claims predate the breach, but only by a year; cannot prove the decades)
- **Wrong:** `ep2-ev-roll`, `ep2-ev-oath`, `ep2-ev-letter`, `ep2-ev-proclamation`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +1
- **partialScoreDelta:** historicalClarity +1, nuance +1
- **missPenalty:** suggested −1 historicalClarity

**Success exchange (accepted — attestation):**

> **Advocate:** "The attestation, Judge. Sworn by Magister Canon: the synod of Pope Leo at Reims, twenty years before this quarrel had a name. Decrees against simony, against lay hands on holy office — dated, copied, kept. The king demanded the ancient canon. Here is its paper trail."
>
> **Henry** (angry): "The word of Hildebrand's own bookman!"
>
> **Historia** (formal): "The court has weighed that, Majesty. The scholar's judgments are a partisan's; the synods he lists are matters of record, and the king's own chancery answered some of those decrees — which it could not have done had they not existed."
>
> **Historia** (formal): "Accepted, and entered: the case the king calls a season's forgery was decades in the making. And the court enters what is true in the petition: no pope before this one had turned that case against a crowned king. The doctrine was old. Its use was new."

*(This ruling is the episode's thesis and the nuance axis embodied: partisan source weighed rather than discarded, and both halves entered.)*

**Partial exchange (codex):**

> **Advocate:** "The codex, Judge — dated the year before the breach. Whatever the king says was forged in a season was in the pope's registry before the season began."
>
> **Henry** (amused): "A year, Judge! I said a season; the Advocate has found me a year."
>
> **Historia** (thoughtful): "The king's arithmetic is noted. Accepted, in part: the claims were set down before the king's letter was written — the codex proves that much, and no more. Whether they are older than the quarrel itself, the codex cannot say; for that the court would want the trail behind it. Entered, in a smaller hand."

**Failure exchanges (brisk).** Judge's question for all statement-2 misses:

> **Historia:** "Judge's question: the king says the case was forged for him alone. What would prove that an argument is older than its target?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Roll | "The roll answered the last claim, and the court has entered it. The king now speaks of when the pope's case was made. You are re-arguing a finding." | **Otto** (stern): "Advocate. The court is charging for misses now. The Chancellery noticed before you did." |
| Oath | "The oath binds bishops to kings. The king's claim is about the age of an argument. Briskly, Advocate — the court's patience is on the record now." | **Henry** (confident): "You see, Judge? Even his own advocate cannot find this ancient doctrine." |
| Letter | "The king's letter is dated after everything it denounces. A document cannot testify to what came before it was written." | **Henry** (confident): "You see, Judge? Even his own advocate cannot find this ancient doctrine." |
| Proclamation | "Still the proclamation? The assembly's opinion of itself has not improved with repetition." | **Henry** (amused): "Leave the poor parchment alone, Advocate. It has done its best." |

### 5c. Statement 3 — "He has nothing against me"

Written to react to the loss of statement 2: the pedigree fight is lost, so Henry retreats to substance — his strongest ground, and the episode's climax, because breaking it requires the required source itself.

**Misconception tag:** `gregory-no-institutional-argument` — the student believes Gregory acted from personal ambition without an institutional, written claim; the petition's core overclaim.

> **Henry** (proud): "Old, then! Let it be old as Rome — an old error is still an error. Show me in all that parchment one claim that binds a king. I am anointed of God, judged by God alone. Hildebrand has decrees against simony. He has nothing against me."

**Press exchange (5 lines):**

> **Advocate:** "Nothing that touches a king, Majesty?"
>
> **Henry** (dismissive): "Bishops, abbots, the traffic in holy things — let him rule his clerics. I ask where he claims power over crowns. No pope has written such a thing, because no pope would dare."
>
> **Advocate:** "You have read his registry, then?"
>
> **Henry** (confident): "I have read enough. Ambition does not put itself in writing."
>
> **Advocate:** "That, Majesty, is a claim the court can test."

*(De-narration check: Henry dares the player to produce the writing. No line names the Dictatus, the codex, or any numbered claim.)*

**Contradiction 3:**
- **Accepted:** `ep2-ev-codex`
- **Partial:** `ep2-ev-attestation` (walks to the door — proves the tradition, contains no claim over kings)
- **Wrong:** `ep2-ev-roll`, `ep2-ev-oath`, `ep2-ev-letter`, `ep2-ev-proclamation`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +2
- **partialScoreDelta:** historicalClarity +1, sourceUse +1
- **missPenalty:** suggested −1 sourceUse (the one axis-variant penalty: statement 3's misses are reading failures)

**Success exchange (accepted — codex):**

> **Advocate:** "It put itself in writing, Majesty. The codex, Judge — from the pope's own registry, set down the year before Worms. That it may be permitted to him to depose emperors. That he himself may be judged by no one. The king asked for one claim that binds a crown. Here are two."
>
> **Henry** (shaken): "…Then he wrote his war before I gave him one."
>
> **Historia** (formal): "Accepted, and entered: the pope's claim against kings was no improvisation — it stood in his registry, numbered, before the king's letter was sealed."
>
> **Historia** (formal): "And the court enters the half the petition buried in the telling: the claim was without precedent. No pontiff had deposed an emperor. The king did not imagine the novelty, Majesty. He mistook novelty for emptiness. Both go in the record."

**Partial exchange (attestation):**

> **Advocate:** "The attestation again, Judge — the tradition is sworn and dated. The king cannot call decades of synods nothing."
>
> **Henry** (confident): "Decrees against merchants in miters, Advocate. I asked what binds a king."
>
> **Historia** (thoughtful): "The king divides it correctly, for once. Accepted, in part: the tradition was real and the king knew it. But he asked for a claim that binds a crown, and the attestation lists none. What the pope claimed over kings, the record will want from the pope's own pen. Entered, in a smaller hand."

**Failure exchanges (sharp).** Judge's question for all statement-3 misses:

> **Historia:** "Judge's question: the king demands one written claim that binds a crown. Whose writing would that have to be — and where does a pope keep his claims?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Roll | "Sharply now, Advocate: the roll is entered and twice argued, and the king is not speaking of his bishops. Read the claim. Then choose." | **Henry** (confident): "Perhaps, Judge, there is nothing to find. I have said so since Worms." |
| Oath | "The oath binds bishops to kings — you are handing the court the king's own argument. Choose again, and choose as if the record depended on it. It does." | **Henry** (confident): "Perhaps, Judge, there is nothing to find. I have said so since Worms." |
| Letter | "The king's letter says God alone judges kings. Presenting it proves he said it. The court needs what the pope said." | **Henry** (confident): "Perhaps, Judge, there is nothing to find. I have said so since Worms." |
| Proclamation | "No. The court has told you what this document is worth, and the record is one careless afternoon from carrying an empty assembly's self-praise as proof. Read, Advocate." | **Otto** (stern): "The Chancellery's patience, Advocate, expired one proclamation ago." |

---

## 6. Failure cost — missPenalty goes live

Episode 1 deferred Option B; Episode 2 adopts it, as promised by Ep1's strong closing ("the next case will not be so gentle") and announced by Historia in the cold open.

**Suggested sizing (Claude Code tunes final values against the derived per-episode maxima):**
- `missPenalty` per contradiction as listed in §5 (−1 to one axis per wrong presentation; floor 0 already shipped).
- Partial-credit presentations: NO penalty, and NOT counted toward the strong/weak threshold — the cost of a partial is the foregone score and the "smaller hand" entry in the summary, nothing more.
- Design intent: the penalty's job is to make the Present button feel consequential and make the closing threshold legible — not to gate content. A student who flails still finishes, still gets the verdict entered; the weak closing does the real work. A maximally clumsy run should still end recognizably above the floor. If −1 per miss violates that against the real maxima, shrink the deltas' spread rather than zeroing the penalty.

---

## 7. Reflection and teacher note

### 7a. Reflection takeaways (Content — FINAL COPY, plain text)

- Both sides claimed real authority from real institutions. Henry claimed it from anointed kingship and the long custom of royal investiture; Gregory claimed it from the reform tradition and the written claims of the Roman church. Neither side invented its case, and neither was merely ambitious.
- The bishops of Worms were not neutral judges: their offices came from royal investiture — the very practice under dispute. A source's interest does not make it false. It makes it something to weigh.
- Gregory's case was older than the quarrel, but its use against a crowned king was new. Old argument, unprecedented application — the honest record keeps both.

### 7b. Teacher note (Content — FINAL COPY)

> This episode assesses whether the student can defeat the personality-conflict reading of 1076 from both directions. The three contradictions target, in order: the assumption that the Worms bishops were disinterested spiritual judges; the belief that Gregory's case was an ad hoc weapon built against Henry personally; and the belief that Gregory had no institutional, written argument at all. *(Revised in playtest: the internal misconception tags were originally embedded here as parentheticals and leaked into player-visible prose — teacher notes must stay plain English; tag names live in the data only.)* The strongest sign of understanding is the student's handling of statement 2, where they must defend the papal case against the papal side's enemy using a partisan source — and where the ruling models weighing a biased source rather than discarding it. Partial-credit entries ("in a smaller hand") mark places where the student resolved a claim with a weaker document than the file contained; treat these as discussion openers, not errors. Pairs with the Dictatus Papae and Henry IV letter handouts and the Madden lectures on the reform movement and the Investiture Controversy. The episode deliberately ends where the history does not: the closing points to Canossa.

---

## 8. Appendix — engine punch list

Small engine work this spec depends on (D) or that should ride along (R):

1. **(D) NPC dialogue hotspot.** `InvestigationHotspot` gains `dialogueSceneId?: string` — clicking launches that dialogue scene and returns to the investigation room on completion. Evidence granted mid-dialogue uses whatever mechanism dialogue scenes already use to unlock evidence (or, if none exists, grant on scene completion via a `grantsEvidenceId` on the hotspot). This is the episode's one genuinely new engine feature; scope it first.
2. **(D) Partial-credit tier on `Contradiction`** — fields, reducer order (accepted → partial → wrong), no penalty, no miss increment, summary reporting. Full detail in §3.
3. **(D) `missPenalty` field on `Contradiction`** — anticipated by the Ep1 spec (§6 Option B, deferred); the floor and per-episode score already shipped, so this is the field, the reducer application on wrong presentations, and meter copy if the "Court's Confidence" reframe is adopted (optional; Historia's cold-open line carries the fiction either way).
4. **(D) Cross-episode exhibit re-entry.** The Oath of Fealty returns as `ep2-ev-oath` with `ep2-src-oath`. Because evidence and source-read state are per-episode, the simplest correct implementation is duplicate registration under Ep2 ids with the Ep1 text. If Claude Code prefers a shared-source mechanism, fine — but do not let Ep1's read-state satisfy Ep2's gate; re-reading the oath in this episode's context is intended.
5. **(R) Summary screen: partial-resolution reporting** — the "entered in a smaller hand" list with the stronger item named (§3). Rides with item 2.
6. **(R) Art flags** (each new image is a cost; all have serviceable fallbacks): Worms Subscription Roll pickup; Proclamation pickup (should look MORE official than any real document in the game); Attestation pickup (generic sealed scroll acceptable). Records-annex background is a reuse/crop of the court — new art only if the crop fails in playtest.

---

## 9. Build order recommendation

1. **Engine batch:** punch list items 1–4 (NPC hotspot, partial tier, missPenalty, oath re-entry). One PR; bump save version once.
2. **Testimony (§5):** the largest content block and the episode's spine; landing it first locks the voice and lets the penalty/partial values be tuned against real play.
3. **Opening, Canon interview, closings (§1, §2d):** pure dialogue data; write-in after §5 so the cold open's promises and the closings' callbacks match final testimony copy.
4. **Investigation rooms and sources (§2, §4):** pure data; can run in parallel with 3.
5. **Playtest, then tune:** missPenalty sizing and partial deltas against the derived maxima; the §6 design-intent paragraph is the acceptance test (clumsy run ends above the floor, strong/weak threshold feels earned).

Each step leaves the game shippable.

---

## 10. Addendum — implementation gap-fill (Claude Code, reviewed by Rachel)

Fills the gaps found in engine review. All quoted text is FINAL COPY.

### 10a. Court findings (summary screen)

| Contradiction | Finding title | Evidence | Finding text |
|---|---|---|---|
| 1 | The Judges Held the King's Gifts | `ep2-ev-roll` | "The subscription roll showed the sees of Worms filled by royal investiture — the assembly judged the very practice its own offices depended on. Not liars; not disinterested." |
| 2 | The Case Was Older Than the Quarrel | `ep2-ev-attestation` | "The sworn attestation dated the reform decrees decades before 1076. The case the petition called a season's forgery had a generation's paper trail — and had never before been turned on a crowned king." |
| 3 | The Claim Stood Written | `ep2-ev-codex` | "The registry codex held the pope's numbered claims over crowns, set down before the king's letter was sealed. Unprecedented in use; no improvisation in substance." |

### 10b. Room topology, intros, and transitions

Linear with backtracking, like Episode 1: opening → **annex** ⇄ **archive** ⇄ **assembly hall**. Exit labels are destinations: "Go to the Archive" / "Go to the Records Annex" / "Go to the Assembly Hall". `requiredEvidenceIds` (all three rooms): all six items. Collecting the sixth triggers the court transition from any room.

Room `introduction` strings:
- **Annex:** "The court's records office holds the king's petition — and the files of every case this court has sealed. Begin with what the petition itself leans on."
- **Archive:** "The archive keeps the reform's paper trail, and its keeper. The petition says there is no argument here. The shelves are of another opinion."
- **Assembly hall:** "The hall at Worms, preserved as it stood in January 1076. Twenty-six bishops signed here. The room remembers more than the roll does."

`incompleteFeedback` (both variants may reuse this line): "The court needs the full file before testimony: the roll and the king's letter from Worms, the codex and the attestation from the archive, the proclamation and the oath from the annex."

Court-transition `completeFeedbackLines`:

> **Historia** (stern): "Six exhibits — the king's, the pope's, and the court's own files. Notice, Advocate, that the strongest of them disagree with one another and are all true. The court will now hear the king."
>
> **Otto** (thoughtful): "A last word from your patron. Henry will make it easy to forget that he is half right. Do not forget. The half that is right is the half I am paying you to save."

Testimony scene `openingPrompt`: "The king testifies in defense of his petition. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record."
Testimony `completeFeedback` (scene-level transition string): "The petition is answered. The court will enter its ruling."

### 10c. Source document metadata

| Source | historicalDate | citation |
|---|---|---|
| `ep2-src-dictatus` | "Registry of Gregory VII, 1075" | "Prepared by the court's archivists from the registry of Pope Gregory the Seventh, 1075." |
| `ep2-src-letter` | "Worms, January 1076" | "Prepared by the court's archivists from the letter of King Henry the Fourth to Gregory the Seventh." |
| `ep2-src-attestation` | "Sworn this term" | "The deposition of Magister Canon, sworn before the court and entered as an exhibit." |
| `ep2-src-roll` | "Worms, January 1076" | "Prepared from the subscription roll of the assembly at Worms, with the court clerk's annotations." |
| `ep2-src-oath` | (Episode 1 values, unchanged) | (Episode 1 values, unchanged) |
| `ep2-src-proclamation` | "Worms, January 1076" | "Issued by the assembly of Worms, concerning itself. Entered without endorsement." |

### 10d. Evidence plumbing

| Evidence | affiliation | assetId | Art |
|---|---|---|---|
| `ep2-ev-roll` | imperial | `wormsRoll` | new (art plan 2a) |
| `ep2-ev-oath` | imperial | `oathFealty` | exists |
| `ep2-ev-attestation` | papal | `attestation` | new (art plan 2b) |
| `ep2-ev-codex` | papal | `dictatusPapae` | exists |
| `ep2-ev-letter` | imperial | `henryLetter` | exists |
| `ep2-ev-proclamation` | imperial | `proclamation` | new (art plan 2c) |

### 10e. Frame vocabulary

`CharacterFrameId` gains: `proud, dismissive, amused, shaken, composed, angry, dry`. Alias mapping for all existing sheets (shared frames): proud→confident, dismissive→stern, amused→thoughtful, shaken→startled, composed→formal, angry→defensive, dry→thoughtful. When Henry's expressive sheet lands (art plan 3a), his six new frames point at its real cells via the per-frame sheet override; aliases remain for everyone else.

### 10f. State and save

- New state field `contradictionResolutionsByEpisode: Record<string, Record<string, "full" | "partial">>` feeds the summary's partial reporting; `solvedContradictionIdsByEpisode` continues to gate progression.
- `FeedbackRecord.kind` gains `"partial"`; the strong/weak closing threshold continues to count only `"misconception"` records, which keeps §1b's "partials are not misses" rule automatic.
- `SAVE_VERSION` → 3 (one bump for the whole engine batch).

---

*End of spec. Addendum reviewed; ready for the engine handoff.*

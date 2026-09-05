# Episode 4 Content Spec — "The Concordat Clause" (SERIES FINALE)

**Status:** Draft for review. No code or content has been changed.
**Basis:** Episodes 1–3 shipped. Designed section-by-section in review (three-phase structure, issue-by-issue builder with draft-then-submit, partial credit, no gating, fail-forward-once-then-terminal, court-as-client frame all settled before drafting).
**Scope:** Full Episode 4 content plus the settlement-builder engine work — the one genuinely new mechanic of the series. Content and engine are separated per section as always. All quoted dialogue, hotspot text, source excerpts, clause text, reactions, and endings below are FINAL COPY — plain text, no markdown emphasis in any player-facing string. Internal tag/id names appear only in data tables, never in prose.

**Mechanics assumed (shipped):** investigation with NPC interviews, source read-gate, press-only statements (the Episode 1 punch-list fix — this is finally their moment), partial credit, missPenalty conventions, performance-branched closings.

---

## 0. The stakes frame (governs everything below)

**No one has petitioned — because no one can.** Fifty years after Canossa, the men of Episode 3 are dead. Henry V holds his father's crown; Calixtus II holds Gregory's chair. Neither institution can propose compromise aloud: the side that speaks first concedes that its maximal claim was never achievable. (This is historically true of the Worms negotiations — it is why the real Concordat is two documents, each phrased as a free grant. The closing pays this off.)

**The court's problem is procedural:** the record of the controversy is complete except for its ending, and a record that ends in an unresolved contradiction cannot be sealed — it teaches nothing. So for the last time the client is named in full: **Historia appoints the Advocate as the court's own instrument**, to draft the entry that ends the record. The player negotiates as history's advocate, not either side's.

**Otto and Canon end the series as counsel on the same side of the table** — advisors to the two envoys, whose procedural motives are identical and stated in the open: each must be able to tell his side the draft was not a surrender. Neither ever states what the settlement is.

**Three phases:**
1. **Investigation** — study the two real failed settlements of 1111 (the extorted imperial privilege; Paschal's radical exchange), collect each side's red-line memoranda from Otto and Canon, and receive the court's own sealed findings of Episodes 1–3 as consultable evidence.
2. **Hearing** — press-only statements from Henry V and Calixtus II. No contradictions, no presenting: the era of breaking testimony ended at Canossa, and the mechanic shift enacts it. Pressing distinguishes each side's stated maximal position from its actual red line.
3. **The settlement builder** — the trial phase of the finale: the verdict is drafted, not argued.

**Framing constraints (all accumulated lessons binding):** Dignity this episode applies to INSTITUTIONS — the settlement must not read as either side capitulating, and every wrong ending fails for articulable historical reasons the feedback names. Nobody with authority announces the finding; the reaction pairs voice institutional interests, never verdicts. The best teaching goes in the refusal feedback and the failure endings. Series coherence is literal: the Episodes 1–3 findings are an evidence item the player consults mid-draft. The strong Concordat closing carries the whole course's weight.

---

## 1. Cold open — new dialogue scene `ep4-opening-court` (Content, data only)

Background: court. Present: Historia, Otto, Canon, Advocate.

> **Historia** (stern): "No petition today, Advocate. The court has waited fifty years for one, and it now understands that none is coming."
>
> **Otto** (formal): "None can come. The side that proposes peace admits its claim was never winnable. My king will not say the first word. Neither will Rome."
>
> **Canon** (dry): "So two old men sit in an antechamber, counsel to envoys who are forbidden to speak first, in a war that has outlived every man who started it."
>
> **Historia** (formal): "The record of this controversy is complete except for its ending, and a record that ends in a contradiction cannot be sealed — it teaches nothing, and teaching is the only thing this court is for. The court therefore appoints its own instrument. Advocate: your client, as it has always been, is the record. This time you will not test an account of the past. You will draft the entry that ends it."
>
> **Advocate:** "On whose authority?"
>
> **Historia** (stern): "On the record's. Three findings stand entered and sealed — you argued them yourself. Build with them. The envoys of the king and of the pope will answer questions; their counsel wait in the antechamber; the failures of other drafters are preserved for study. Read everything. This court has never sealed a guess, and it will not end on one."
>
> **Otto** (thoughtful): "I ask one thing, Advocate. When it is done, I must be able to stand before the king and call it no surrender. Draft me that."
>
> **Canon** (thoughtful): "And I before the pope, the same. If we can both say it, you will have done what fifty years could not."

Design notes:
- Line 4 names the frame (the record cannot end in contradiction) and the client (the record) without touching the settlement's content.
- Lines 7–8 are the patrons' procedural motives in full — "no surrender, on both sides" is an interest statement, not a verdict, and it is also the dignity constraint spoken in fiction.
- Line 6 establishes the phase order and the read-everything expectation that backs the §4 unlock gate.

---

## 2. Phase 1 — Investigation: two rooms, two interviews

### 2a. Room 1 — The Settlement Chamber at Worms (`ep4-settlement-chamber`)

**Art:** existing settlement chamber background.

**EVIDENCE hotspots (3):**
- **A charter under glass** → evidence `ep4-ev-extorted` (the Privilege of 1111 — the imperial-maximal settlement, extorted)
- **A withdrawn proposal, filed** → evidence `ep4-ev-exchange` (Paschal's radical exchange of 1111)
- **The court's own register** → evidence `ep4-ev-record` (the sealed findings of Episodes 1–3 — the series-coherence item, consultable mid-draft)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **Two chairs:** "Two chairs at the head of the table, carved to exactly the same height. Someone measured. Fifty years of war, and the first thing the carpenters were told was that neither man may sit higher."
- **The long table:** "Scarred oak, older than the quarrel. Treaties are drafted at tables like this because a table is the one piece of furniture where men face each other as equals and are still too far apart to reach."
- **The window over Worms:** "The same city where twenty-six bishops signed a renunciation, fifty years ago. Worms keeps being where this quarrel does its paperwork. Cities get reputations the way men do."
- **A chest of drafts:** "Half a century of attempted settlements, folded and filed. None of them is stupid. Every one of them is dead. Whatever killed each draft is the real syllabus of this room."

### 2b. Room 2 — The Envoys' Antechamber (`ep4-antechamber`)

**Art:** NEW background — a smaller room off the chamber: two benches facing, a shared fire, dispatch pouches on opposite pegs.

**NPC hotspots (2):**
- **Chancellor Otto** — launches `ep4-otto-interview`; completing it grants evidence `ep4-ev-imperial-lines`.
- **Magister Canon** — launches `ep4-canon-interview`; completing it grants evidence `ep4-ev-papal-lines`.

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The facing benches:** "Two benches, set facing, close enough to talk and far enough to deny it. The counsel of both sides have waited here through every failed draft. The benches are the most experienced negotiators in the building."
- **The shared fire:** "One hearth for both benches — the room is too small for two. Whoever laid out this antechamber understood something about peace that the treaties kept missing."
- **The dispatch pouches:** "Imperial leather on one peg, papal red on the other. Both worn at the same corners, from the same journeys, over the same passes. The couriers have been sharing inns for decades."
- **A game of chess, abandoned:** "Mid-game, dust on the pieces, neither king in check. Someone will insist the players were an imperial clerk and a papal one. Nobody remembers whose move it was, which may be why it survived."

### 2c. The interviews (Content, data only)

**`ep4-otto-interview`** — grants `ep4-ev-imperial-lines` at the marked line.

> **Otto** (dry): "The last interview, Advocate. I find I have nothing left to hide, which is a strange feeling for a chancellor."
>
> **Advocate:** "Then tell me plainly: what can the crown not lose?"
>
> **Otto** (formal): "Not the ring. Not the staff. Hear me say it in a room with a door, because the king cannot say it anywhere: the symbols were never the treasure. What the crown cannot lose is what stands behind them — the service of the bishops' lands, the counsel of the bishops, and the sure knowledge that a man holding a third of the kingdom is bound to the kingdom."
>
> **Advocate:** "And if a draft protects the bond but surrenders the ceremony?"
>
> **Otto** (thoughtful): "Then I have a long night's work with the king, and a case I believe I can make. I have put it in writing for the court — what we must keep, what we can grieve and survive. Do not quote it to my side. Build with it."
>
> *(Evidence added: Memorandum of the Imperial Counsel.)*
>
> **Otto** (dry): "One more thing. The pope's people have a memorandum too — Canon drafts as carefully as he argues. Read both before you touch that table. The last five drafts died of reading only one."

**`ep4-canon-interview`** — grants `ep4-ev-papal-lines` at the marked line.

> **Canon** (dry): "Otto sent you to me. Forty years of opposition, and we have ended as each other's clerks. There is a sermon in that; I decline to give it."
>
> **Advocate:** "Then give me the Church's floor instead. What can Rome not lose?"
>
> **Canon** (formal): "Free election. Free consecration. And no lay hand — none, ever again — on the ring or the staff. Those three are the reform, Advocate. Everything else Gregory's heirs have fought about is furniture."
>
> **Advocate:** "Everything else? The lands? The king standing in the room?"
>
> **Canon** (thoughtful): "The lands were never the sacrament — a truth Rome has known longer than it has said. And a king present at an election is a king watching, not a king choosing, provided the draft keeps those two things distinct. Whether it can is the whole art. I have sworn a memorandum for the court: the claims that are the treasure, and the claims that are only the box it came in."
>
> *(Evidence added: Memorandum of the Papal Counsel.)*
>
> **Canon** (dry): "Read the failures of 1111 before you draft, Advocate. One of them was my side's idea. I would rather you learn from it than repeat it — the first is considerably cheaper."

Design notes:
- Both interviews hand over red lines as INTERESTS, never as clause endorsements — neither names any clause the builder will offer. Otto's "the symbols were never the treasure" and Canon's "the lands were never the sacrament" are the two halves of the seam, spoken as each side's private knowledge; the player still has to find the clauses that honor both.
- Each interview points at the other's memorandum and at the 1111 documents, reinforcing the §4 read-everything gate in fiction.

---

## 3. Phase 2 — The Hearing (press-only statements)

Scene: settlement chamber. Henry V and Calixtus II appear as parties before the court, not witnesses under test — no contradictions, no presenting, no misses possible. Each gives ONE statement with a six-line press exchange. Function: the player hears each side's stated maximum, and pressing surfaces the red line beneath it — corroborating the memoranda in the parties' own voices.

**Character notes (dignity):** Henry V is not his father — colder, more lawyerly, a king who inherited a war he did not start and wants it ended without dishonoring his house. Calixtus II is the former hardliner who will end up signing the peace: an aristocrat who once denounced softer men for weighing compromise. Both are proud, neither is a caricature, and neither is trapped or broken — the hearing has no losers.

### 3a. Henry V — statement and press

> **Henry V** (formal): "My father knelt in snow, and died excommunicate anyway. I will not repeat his pilgrimage. The crown's position is the position of eight generations: the bishops of the empire are invested by the emperor, ring and staff, according to the custom of my ancestors. That is my price for any peace — everything my house has held."

**Press exchange (6 lines):**

> **Advocate:** "Everything, Majesty. The ceremony and what stands behind it alike?"
>
> **Henry V** (composed): "The ceremony IS what stands behind it. Take the ring from my hand and the bond goes with it — so my grandfather held, and his father."
>
> **Advocate:** "And so Your Majesty holds?"
>
> **Henry V** (quiet): "...I hold a kingdom, Advocate, which is a heavier thing than a theory. A king can live without handing a man a ring. He cannot live without knowing the man is his — sworn, bound, and answerable for the lands he holds. Find me that certainty in some other hand's ceremony, and we may speak of rings."
>
> **Advocate:** "And elections, Majesty? If the church chooses freely?"
>
> **Henry V** (formal): "Then let it choose where I can see it. A king who learns his bishops' names from couriers is a king already losing. I do not need to pick the man. I need to be in the room."

### 3b. Calixtus II — statement and press

> **Calixtus** (stern): "I opposed softer men than myself when they weighed compromise — ask anyone who attended a council I sat in. The Church's position: elections free, consecrations free, no lay hand upon ring or staff — and, if God is good, no lay shadow across the church door at all. That is what I would have carved in stone, in my years as counsel."

**Press exchange (6 lines):**

> **Advocate:** "Would have, Holiness. And now?"
>
> **Calixtus** (composed): "Stone was my counsel when I was counsel. A shepherd learns what the flock can carry."
>
> **Advocate:** "Then which of the carvings survive? The signs?"
>
> **Calixtus** (stern): "All three of the first — election, consecration, the signs. Those are not mine to trade; they were bought at a price I did not pay and will not refund. The ring is Christ's, Advocate. That carving survives me."
>
> **Advocate:** "And the shadow across the door — the king in the room, the lands from his hand?"
>
> **Calixtus** (quiet): "...The pasture has always had more than one gate. If a draft can let the king stand at his gate without reaching through mine — bring me that draft. I will read it twice, denounce it once, and sign it."

Design notes:
- Each press ends with the party stating his own red line in his own voice — Henry's "I need to be in the room" and Calixtus's "the ring is Christ's" are the two sentences the builder is built from. Witnesses may reveal; that is the shipped rule.
- Calixtus's last line ("read it twice, denounce it once, and sign it") is the episode's institutional-dignity thesis in miniature: signing is not surrender when the denunciation is part of the liturgy of consent.
- **Engine note:** two press-only statements, sequential, no contradictions. Verify the contradiction-less flow at this scale (punch list item 5).

---

## 4. Phase 3 — The Settlement Builder (Engine + Content)

### 4a. Player experience (this section is the engine spec — Claude Code maps it to implementation)

**Unlock:** the builder opens only when all five source documents have been read (`ep4-src-extorted`, `ep4-src-exchange`, `ep4-src-record`, `ep4-src-imperial-lines`, `ep4-src-papal-lines`). Refusal line if entered early, in fiction:

> **Historia:** "Not yet, Advocate. Five documents stand between you and that table, and the last five drafts died of skipping them. Read; then build."

**Screen:** the draft table. Four ISSUE slots in fixed order (§4b). Selecting an issue shows its three clause cards. Selecting a clause card into the slot immediately displays that clause's REACTION PAIR (one line from Otto, one from Canon — §4b) in a side panel. Browsing and swapping clauses is free and unscored; reactions re-display on every selection. A CONSULT control opens the evidence inventory and source reader mid-draft at any time — this is non-negotiable design intent: the player negotiates with the 1111 failures, both memoranda, and their own three sealed findings in hand. A SUBMIT control enables only when all four slots are filled.

**Submission — fail forward once, then terminal:**
- **First submission containing any wrong clause:** the court declines to seal. For each wrong clause in the draft, its REFUSAL EXCHANGE plays (§5a) — the deepest teaching content in the episode. Apply −1 settlementQuality per wrong clause in the refused draft. The draft reopens with selections intact; the player revises freely and submits again.
- **Second submission (or a first submission with no wrong clauses):** the draft seals, whatever it is. The ending is determined by the sealed clauses (§5b mapping), never by score.
- Partial clauses NEVER trigger refusal and never count as wrong — they seal with a hedge, exactly like testimony partials.

**Scoring (settlementQuality — unhidden this episode; suggested values, Claude Code tunes against derived maxima):**
- Sealed sound clause: +3. Sealed partial clause: +2. Sealed wrong clause: +0.
- Refusal: −1 per wrong clause in the refused draft (floor 0).
- Strong/weak applies only to the Concordat Reached ending (§5c–5d): STRONG if no refusal occurred and at most one partial clause sealed; WEAK otherwise. The four failure endings have single texture — they are already the weak outcome.
- The other axes (historicalClarity, nuance, sourceUse) accrue from source reading as the engine already provides; the builder itself scores only settlementQuality. The finale's meter is the settlement.

**State needed (engine):** draft selections per issue; submission count; refusal-seen flag; sealed draft for ending mapping.

### 4b. The four issues and twelve clauses (Content — FINAL COPY)

Fixed order, escalating difficulty. Each clause row: id, direction tag (data only), clause text, then the reaction pair. Reaction lines voice institutional interests and consequences — never right/wrong, never verdict language.

---

**ISSUE 1 — The Ring and the Staff.** Prompt: "Who bestows the spiritual signs of the bishop's office?"

**`ep4-cl-1a` — SOUND.**
> "The emperor renounces forever investiture with ring and staff. The spiritual signs are bestowed by spiritual hands alone."

> **Otto:** "The king loses a ceremony and keeps his teeth. My side can carry this — barely, and only if the rest of the draft remembers us."
>
> **Canon:** "Fifty years, and there is the sentence they were about. Rome can build on this stone."

**`ep4-cl-1b` — WRONG (imperial).**
> "The emperor retains investiture with ring and staff, according to the custom of his ancestors."

> **Otto:** "Every emperor since the first Otto has done it. The king would sign this before you finished reading it aloud."
>
> **Canon:** "Then the war was for nothing and the reform was wrong. No pope can sign it and remain pope. Not this one; not any."

**`ep4-cl-1c` — WRONG (papal).**
> "The pope alone bestows ring and staff upon every bishop in Christendom, no other hand, royal or episcopal, touching them."

> **Canon:** "Generous to Rome — too generous. The archbishops and their provinces have consecrated their own for a thousand years. Rome does not want every ring in its own hand. It wants no lay hands on any."
>
> **Otto:** "So the pope becomes emperor of the Church entire. My king would rather keep fighting — and, mark this, so would half the bishops."

---

**ISSUE 2 — Choosing the Man.** Prompt: "Who selects a bishop?"

**`ep4-cl-2a` — SOUND.**
> "Bishops and abbots are chosen by canonical election: the clergy of the church electing freely, according to the law of the Church."

> **Canon:** "The reform's second stone. Election belongs to the church that must live under the man."
>
> **Otto:** "Freely. Hm. The king will want to know what happens when freely elects his enemy — this draft had better answer that somewhere before it ends."

**`ep4-cl-2b` — PARTIAL.**
> "Bishops are chosen by canonical election, the king's assent having been sought beforehand."

> **Canon:** "Assent sought is a courtesy; assent required is a chain. This clause does not say which it is — and unsaid things are where wars winter."
>
> **Otto:** "It would work as long as men are reasonable. Both of us have met men."

**`ep4-cl-2c` — WRONG (papal).**
> "The pope appoints every bishop of the empire directly, no election being held."

> **Canon:** "You would abolish the very elections the reform bled for. This is not the Church's claim. It is a parody of it."
>
> **Otto:** "And every diocese becomes a Roman garrison. The princes would burn this draft in the square, and I would lend them the torch."

---

**ISSUE 3 — The Lands and the Rights.** Prompt: "How does a bishop hold the regalia — the lands, tolls, courts, and duties of the crown?"

**`ep4-cl-3a` — SOUND.**
> "The bishop-elect receives the regalia from the emperor by the scepter, and renders to the crown what law and custom attach to them."

> **Otto:** "The scepter, not the staff. Lands from the king's hand, the office from God's. The king keeps his servants and the pope keeps his shepherds. I can sell this."
>
> **Canon:** "The lands were never the sacrament. Rome has known it longer than it has said it — now the draft can say it for us."

**`ep4-cl-3b` — WRONG (imperial).**
> "The regalia are granted before any election, to candidates of the king's own choosing."

> **Otto:** "Efficient. And a lie with better manners — choosing the man by choosing whom to endow is investiture wearing gloves."
>
> **Canon:** "The reform can read, Chancellor. So can Rome. This clause is the war, continued by paperwork."

**`ep4-cl-3c` — WRONG (papal).**
> "The Church restores to the crown all regalia whatsoever — cities, lands, tolls, courts — and bishops shall live upon tithes and offerings alone."

> **Canon:** "It was tried, Advocate. I have read the account until I know it by heart: the most spiritual clause ever drafted, and it did not survive being read aloud."
>
> **Otto:** "Because the empire runs on those lands and on the men who hold them. Strip the bishops and you do not purify the Church — you decapitate the kingdom and beggar the shepherds in one stroke."

---

**ISSUE 4 — The German Exception.** Prompt: "What happens where the emperor's need is greatest — the elections of the German kingdom?"

**`ep4-cl-4a` — SOUND.**
> "In the German kingdom, elections are held in the presence of the emperor, and the one elected receives the regalia by the scepter before his consecration. In the rest of the empire, within six months after."

> **Canon:** "Presence is not appointment, and a scepter is not a staff. It is more than Rome dreamed of conceding — and less than Rome feared. The distinction holds; I have checked it twice."
>
> **Otto:** "In the room, before the consecration, for the kingdom that is his life's blood. The king can stand in front of the princes with this and keep his voice steady."

**`ep4-cl-4b` — PARTIAL.**
> "In all parts of the empire alike, the one elected receives the regalia within six months after consecration, the emperor being present at no election."

> **Otto:** "The Burgundian rule, everywhere. Livable in Burgundy. But in Germany, the king learns who holds a third of his lands half a year after the man is sacred and settled. The crown will sign it, and then it will lean on it — and leaning breaks things."
>
> **Canon:** "Cleaner for Rome, I confess. Clean is not the same as durable."

**`ep4-cl-4c` — WRONG (papal).**
> "The emperor has no part in elections or in the bestowal of regalia, in any part of the empire, in any form."

> **Canon:** "And who defends the churches, when the crown owes them nothing? The reform never asked for a king with no reason to care."
>
> **Otto:** "The bishops hold a third of the German lands, Advocate. A king with no bond to the men who hold a third of his kingdom is not a king. It is a war that has not started yet."

---

**Direction tags (data only):** imperial wrongs: `ep4-cl-1b`, `ep4-cl-3b`. Papal wrongs: `ep4-cl-1c`, `ep4-cl-2c`, `ep4-cl-3c`, `ep4-cl-4c`. Partials: `ep4-cl-2b`, `ep4-cl-4b`. Issues 1 and 3 offer no partial by design — ring-and-staff and the regalia had no defensible middle, and a student hunting for one learns that some questions genuinely split two ways only. (The refusal and ending copy never says this aloud; the clause space teaches it.)

---

## 5. Refusal exchanges and endings (Content — FINAL COPY)

### 5a. Refusal exchanges (first bad submission — the teaching centerpiece)

When the first submitted draft contains wrong clauses, Historia declines to seal, then each wrong clause's exchange plays in issue order — three lines each: the aggrieved side's counsel, Historia naming the trampled interest, and a closing line beginning "History's note:" (the court's dry voice citing what actually happened or follows). Then the reopening line. −1 settlementQuality per wrong clause.

**Refusal preamble (plays once):**

> **Historia** (stern): "The court has read the draft, and the court declines to seal it. Once, Advocate — this court refuses once. Hear why, clause by clause, and then take back your pen."

**`ep4-cl-1b` (emperor keeps ring and staff):**

> **Canon** (stern): "Fifty years, three findings, and the draft hands back the ring as if none of it happened."
>
> **Historia:** "The clause asks the reform to un-happen. The court has entered — you argued it — that the signs are sacred and the claim against lay hands was real and old. A settlement built on one side's memory loss is not a settlement."
>
> **Historia:** "History's note: this clause was law once — extorted in the year 1111, while the pope sat imprisoned. Rome repudiated it the moment the coercion lifted, and the war it purchased resumed within the year."

**`ep4-cl-1c` (pope bestows all rings directly):**

> **Otto** (stern): "You have not freed the Church from the crown, Advocate. You have chained every church to a single throne — it merely stands in Rome."
>
> **Historia:** "The clause tramples the very churches it claims to serve: a thousand years of provinces consecrating their own, traded for a monopoly nobody sought. The reform's claim was freedom from lay hands — not the abolition of every hand but one."
>
> **Historia:** "History's note: no party at Worms proposed this, because no party could survive proposing it. A draft more papal than the pope is not piety. It is invention."

**`ep4-cl-2c` (pope appoints all bishops, no elections):**

> **Canon** (stern): "Election is the thing itself, Advocate — the freedom this quarrel's confessors and exiles paid for. This clause abolishes it in Rome's name. I decline the honor."
>
> **Historia:** "The clause tramples both parties at once: the churches lose the elections the reform fought to free, and the crown watches every diocese become a foreign appointment. The court has entered that both sides' claims were real. This clause finds that neither was."
>
> **Historia:** "History's note: even at the reform's high-water mark, no pope claimed this. What no victor demands, no treaty should volunteer."

**`ep4-cl-3b` (regalia before election, to the king's candidates):**

> **Canon** (stern): "Investiture wearing gloves, as the Chancellor himself put it. The reform can read a clause through its costume."
>
> **Historia:** "The clause tramples free election by the purse: whoever chooses whom to endow chooses the man, and the ceremony downstairs becomes theater. The court has entered that the office stood in both worlds — this drafts one world buying the other."
>
> **Historia:** "History's note: control by endowment is how the quarrel began, not how it ends. A treaty that restates the grievance in better handwriting settles nothing."

**`ep4-cl-3c` (the Church surrenders all regalia — the 1111 exchange):**

> **Otto** (stern): "The most spiritual clause ever drafted, Advocate. It has been tried. I have read what happened next, and so have you."
>
> **Historia:** "The clause tramples nearly everyone: the bishops lose the lands that feed their churches, the crown loses the sworn service of the men who hold a third of the kingdom, and the poor lose both. Purity purchased at the price of the world it was meant to serve."
>
> **Historia:** "History's note: proposed in February 1111, read aloud at a coronation, and dead before sunset — withdrawn amid the revolt of the very bishops it claimed to liberate. The court admires the sentiment. The court does not seal sentiments."

**`ep4-cl-4c` (the emperor excluded everywhere, entirely):**

> **Otto** (stern): "A third of the German lands, Advocate, held by men the crown may no longer know, bind, or trust. You have not drafted the king out of the Church. You have drafted him out of his kingdom."
>
> **Historia:** "The clause tramples the crown's one interest this court has found legitimate at every step since the first case: that the man who holds imperial lands be bound to the empire. Remove every bond and you do not get a free Church — you get an ungovernable one, and a king with fifty years of reasons to take it back."
>
> **Historia:** "History's note: the settlement this quarrel finally reached did not exclude the king. Ask why a Church that had fought fifty years for freedom chose, freely, to keep him in the room."

**Reopening line (plays once, after all applicable exchanges):**

> **Historia** (formal): "The draft returns to its drafter. The court has refused once, Advocate. It will not refuse twice — the next submission seals, whatever it says. The evidence is where you left it. So are the findings. Use them."

### 5b. Ending mapping (data)

Count the WRONG clauses in the sealed draft by direction tag. Partials never count.

| Sealed draft | Ending |
|---|---|
| 0 wrong | Concordat Reached (§5c–5d; strong/weak per §4a) |
| Exactly 1 wrong | Partial Settlement (`ep4-ending-partial`) |
| 2+ wrong, all imperial | Imperial Overreach (`ep4-ending-imperial`) |
| 2+ wrong, all papal | Papal Overreach (`ep4-ending-papal`) |
| 2+ wrong, mixed | Chaos Continues (`ep4-ending-chaos`) |

### 5c. Concordat Reached — STRONG (`ep4-ending-concordat-strong`)

*(No refusal occurred; at most one partial sealed. This is the series' landing.)*

> **Historia** (formal): "The court has read the draft, and finds it does what fifty years could not: it loses the war for both sides, and ends it for both. Before sealing, the court makes one amendment — of form, not substance. The record will not carry one treaty. It will carry two privileges, each freely granted: the emperor's, renouncing the ring and the staff; the pope's, granting elections in the royal presence and the regalia by the scepter. Two gifts, freely given. That way neither side spoke first — and each may tell its grandsons it conceded nothing that was truly its own."
>
> **Otto** (quiet): "...I can stand before the king with this. Fifty years, Advocate. I had a beard when this began, and it was not gray."
>
> **Canon** (quiet): "And I before the pope. Chancellor — it appears we were counsel to the same client all along."
>
> **Historia** (formal): "You were. Everyone in this court always is. The record now reads, in the order of its own findings: that the office stood in both worlds; that crown and altar each claimed it with real authority; that neither could take it whole — a true absolution, a real politics, and no ending; and that peace came when the office was divided along the seam where it had always been joined. Spiritual signs from spiritual hands. Lands and duties from the crown. The one man, standing in both worlds, exactly as the first case found him."
>
> **Historia** (thoughtful): "Entered, sealed, and — for the first time in this court's memory — finished."
>
> **Historia** (formal): "The court has no further cases, Advocate. Go and be one of the grandsons this settlement was written for. And when someone tells you an old quarrel had a simple villain — you know the procedure. Ask for the record."

*(If a partial clause was sealed, insert after line 1:)*

> **Historia** (thoughtful): "The court notes one clause entered in a smaller hand. History will lean on that seam — it always finds the smaller hand. The settlement holds regardless. The record simply knows where to watch."

### 5d. Concordat Reached — WEAK (`ep4-ending-concordat-weak`)

*(The Concordat sealed after a refusal, or with two partials.)*

> **Historia** (formal): "The court has read the second draft, and it seals. The settlement is sound: the signs from spiritual hands, the lands from the crown, the elections free and witnessed, the kingdom's need answered. The record will also carry — in a hand only the court will read — that the road here ran through a draft the court refused, and that the treaty arrived the way most treaties do: late, revised, and better for the bruises."
>
> **Otto** (dry): "I can stand before the king with it. I will stand slightly less straight than I had hoped."
>
> **Canon** (dry): "The pope will sign it, denounce it once for form, and keep it for four hundred years. Which, Advocate, is what winning looks like from inside history — you should know that by now."
>
> **Historia** (formal): "The record reads as it would have read: both worlds, both claims, no simple victory — and a peace along the true seam. Entered, sealed, finished. The court has no further cases, Advocate. When someone tells you an old quarrel had a simple villain, you know the procedure. Ask for the record."

### 5e. Partial Settlement (`ep4-ending-partial`)

> **Historia** (stern): "The court warned once, and the court keeps its word: the draft seals as written. Three clauses hold the true seam. One does not — and the record will name it plainly, because someone's grandson will need to know where the peace was thin."
>
> **Otto** (stern): "Half my side will call it victory and half will call it surrender, which is how I know it is neither. It is a truce wearing a treaty's seal."
>
> **Canon** (stern): "It will hold while the men who signed it live, Advocate. Treaties with a trampled clause always do. It is the sons who reread them."
>
> **Historia** (formal): "The record's last entry: a settlement, signed and genuine, with one clause that answers neither the findings of this court nor the interests of the parties. History will test that clause within a generation — history always audits the seam. What the auditors find is beyond this record, which closes here: nearly finished, which the court enters without contempt. Nearly was more than fifty years managed before you."

### 5f. Imperial Overreach (`ep4-ending-imperial`)

> **Historia** (stern): "The court warned once. The draft seals as written: a settlement in which the crown's claims stand whole and the reform's stand cancelled. The court does not doubt it will be signed. Documents like this are always signed. The question the record must answer is what happens after the ink."
>
> **Canon** (stern): "Rome will repudiate it — this pope or the next, the moment it can be done without a spear at the throat. Not from pride, Advocate. Because the court itself entered, two cases ago, that the reform's claims were real, and old, and written. A church ordered to forget its own case does not forget. It waits."
>
> **Otto** (quiet): "And my side will spend a generation defending a total victory, which is the most expensive thing a crown can own. I asked you for a draft I could call no surrender. You have handed me one the other side can call nothing else."
>
> **Historia** (formal): "The record's last entry: the war resumed, wearing the treaty's name. What was extorted in 1111 lasted a year; the court sees no reason this should last longer. The controversy outlives the settlement, and the record cannot close — it can only stop. The court adjourns unfinished, which it enters with regret and without surprise. Fifty years of drafts in that chest, Advocate. Yours joins them."

### 5g. Papal Overreach (`ep4-ending-papal`)

> **Historia** (stern): "The court warned once. The draft seals as written: a settlement in which the reform's claims stand whole and the crown is drafted out of its own kingdom. The court does not doubt Rome could be persuaded to sign it. The question the record must answer is who else must live under it — and whether they will."
>
> **Otto** (stern): "The bishops hold a third of the German lands, and this draft cuts every bond between those lands and the crown that must defend them. The princes will not wait for the king's answer — they will give their own, and it will be armed. Not from impiety, Advocate. Because a kingdom cannot run on lands that owe it nothing."
>
> **Canon** (quiet): "And the Church will discover what the most spiritual clause ever drafted discovered in 1111: that shepherds beggared in the name of purity feed no one, and that the reform's own bishops will be the first to revolt. I asked you for a draft I could call no surrender. This one I cannot even call mercy."
>
> **Historia** (formal): "The record's last entry: the settlement served an idea of the Church that the Church itself, when it was offered, refused — and the war resumed with the crown's grievance now entered as legitimate. The controversy outlives the settlement; the record stops without closing. The court adjourns unfinished. The chest of dead drafts is in the chamber, Advocate. It has room."

### 5h. Chaos Continues (`ep4-ending-chaos`)

> **Historia** (stern): "The court warned once. The draft seals as written — and the court has read it three times, because it could not at first believe its order. One clause hands victory to the crown; another hands it to Rome. Each side will read the whole and find its defeat in it. A treaty both parties lose is not a compromise, Advocate. A compromise divides the office along its true seam. This divides it along whatever line the pen happened to be on."
>
> **Otto** (stern): "I cannot tell the king what he has kept. Canon cannot tell the pope what Rome has won. A settlement no counsel can explain is a settlement no envoy can defend."
>
> **Canon** (stern): "It will be signed — desperate men sign — and then each side will enforce the clauses it likes and ignore the ones it does not, which has a name, Advocate. The name is the last fifty years."
>
> **Historia** (formal): "The record's last entry: the quarrel continued under a document that described it without ending it. The controversy outlives the settlement; the record stops without closing; the court adjourns unfinished. Study the chest of drafts, Advocate — every one of them is also a set of clauses that did not answer each other. Yours will file beside them, and teach the next drafter what it taught you."

Design notes on the failure endings:
- Every failure fails for named, articulable historical reasons — repudiation of coercion (imperial), the 1111 revolt and an ungovernable third of the kingdom (papal), unenforceable contradiction (chaos) — never because the game says no.
- Institutional dignity holds: in every failure, BOTH counsel grieve, neither institution is villainous, and the resuming war is a tragedy of trampled interests, not wickedness.
- Each failure ending files the player's draft in the chest of dead drafts from the flavor hotspot — the room's furniture pays off.

---

## 6. Reflection and teacher note

### 6a. Reflection takeaways (Content — FINAL COPY, plain text)

- The Concordat worked because it accepted what the whole record proved: the bishop's office stood in both worlds, and the peace divided the office along that seam — spiritual signs from spiritual hands, lands and duties from the crown, one man standing in both.
- Neither side won, and that is why both sides could live. A settlement either side could call victory would have restarted the war. Sealing the peace as two free grants — each side giving, neither side asking — let both keep their dignity, which turned out to be a working part of the treaty, not a decoration on it.
- Compromise is not the absence of principle. Rome never yielded the ring; the crown never yielded its bond with the men who held its lands. The negotiators' art was telling which claims were the treasure and which were only the box it came in.

### 6b. Teacher note (Content — FINAL COPY; no internal tag names in prose)

> This finale assesses whether the student can apply the series' three findings rather than merely recall them: the dual office, the reality of both sides' claims, and the impossibility of simple victory. The wrong clauses are not hypotheticals — the imperial-maximal and papal-maximal settlements were both genuinely attempted in 1111, and the refusal feedback cites what actually happened to each. The hardest choice by design is the German exception: the historically correct clause looks like a concession to the crown, and a student who has concluded that the Church was simply right will balk exactly there — that hesitation is the teaching moment, and a good post-play discussion opener is which clause was hardest to commit and why. The two clauses accepted at partial credit are defensible drafting errors, not moral ones; treat a sealed partial as a discussion opener about why vague treaty language fails. A student who reaches a failure ending has still met the episode's richest content — the refusal exchanges and the ending's named consequences — and the endings are written so that replaying to reach the Concordat is a natural next step rather than a punishment lap. Pairs with the course's Investiture Controversy materials; the settlement's actual text is short and rewarding to read side by side with the student's own sealed draft.

### 6c. Misconception tags (data only — never rendered in prose)

| Clause | Tag |
|---|---|
| `ep4-cl-1b` | `custom-equals-right` |
| `ep4-cl-1c` | `reform-as-roman-absolutism` |
| `ep4-cl-2b` | `unstated-veto` |
| `ep4-cl-2c` | `election-abolished-by-its-defenders` |
| `ep4-cl-3b` | `investiture-in-gloves` |
| `ep4-cl-3c` | `purity-at-any-cost` |
| `ep4-cl-4b` | `one-rule-fits-all` |
| `ep4-cl-4c` | `crown-without-stake` |

---

## 7. Evidence items (5) and source documents

**Read-gate:** all five must be read to unlock the builder (§4a). Every item has a `sourceDocumentId`.

### 7a. Evidence items (Content — FINAL COPY)

| id | Title | Short description | Inspect text | Teaching point | Source doc | Art |
|---|---|---|---|---|---|---|
| `ep4-ev-extorted` | The Privilege of 1111 | The imperial-maximal settlement, and how it was obtained. | "Full investiture rights, granted in the pope's own hand — while the pope sat under guard. The parchment is flawless. The signature is the problem." | Coerced settlements do not hold; the imperial-maximal draft was tried and repudiated. | `ep4-src-extorted` | **FLAG: new pickup art** (a pristine charter — deliberately the most perfect-looking document in the episode) |
| `ep4-ev-exchange` | The Proposal of the Exchange | The radical trade offered in 1111. | "The Church gives up every acre and the crown gives up the ring. Read aloud at a coronation. Withdrawn before sunset. The margins are full of other men's handwriting, none of it calm." | The papal-maximal (radical purity) draft was tried and collapsed at first contact with the people who had to live under it. | `ep4-src-exchange` | **FLAG: new pickup art** (a heavily annotated, crossed-through proposal) |
| `ep4-ev-record` | The Sealed Findings of the Court | The court's own three rulings, compiled. | "Three cases, three findings, one hand — yours. The only document in this room the court will not let anyone argue with, including you." | The series-coherence item: the player consults their own prior verdicts mid-draft. | `ep4-src-record` | **FLAG: new pickup art** (a ribboned register bearing the court's seal) |
| `ep4-ev-imperial-lines` | Memorandum of the Imperial Counsel | Otto's sworn statement of the crown's true interests. | "What the crown must keep, what it can grieve and survive — in the Chancellor's own careful hand. Fifty years of statecraft, folded once." | Stated maximums are not red lines; the crown's treasure is the bond, not the ceremony. | `ep4-src-imperial-lines` | **FLAG: new pickup art** (folded memorandum, imperial seal; generic sealed letter acceptable) |
| `ep4-ev-papal-lines` | Memorandum of the Papal Counsel | Canon's sworn statement of the Church's true interests. | "The claims that are the treasure and the claims that are only the box — sworn, sealed, and shorter than you would expect. Forty years of scholarship knows what to cut." | The reform's treasure is election, consecration, and the signs; the lands were never the sacrament. | `ep4-src-papal-lines` | **FLAG: new pickup art** (memorandum, papal seal; generic sealed letter acceptable) |

### 7b. Source documents (Content — FINAL COPY)

**`ep4-src-extorted` — scroll frame. Title: "The Privilege of 1111"**

Source note: "Prepared from the privilege granted at Ponte Mammolo, April 1111, while Pope Paschal was held under the king's guard. The court enters the circumstance beside the text, because the circumstance is the text's undoing."

> "That the king shall invest the bishops and abbots of his kingdom with ring and staff, freely elected though they be, and that none shall be consecrated until so invested."
>
> "Court's annotation: granted by the lord pope of his own free will — the guard at the door notwithstanding."

Key lines: 1. Glossary: **privilege** — a formal grant of rights; here, one made under duress. **Ponte Mammolo** — the bridge outside Rome where the captive pope's grant was sworn.

**`ep4-src-exchange` — scroll frame. Title: "The Proposal of the Exchange, February 1111"**

Source note: "Prepared from the proposal of Pope Paschal, offered before the coronation of 1111: the Church to surrender the regalia entire, the crown to surrender investiture. Read aloud once. The reading is the story."

> "Let the churches restore to the crown the cities, duchies, tolls, courts, and all regalia whatsoever held of the kingdom; and let the bishops live as the Church first lived, upon tithes and offerings."
>
> "And let the king renounce forever the investiture of bishops, that the Church may be free."
>
> "Court's annotation: read aloud at the coronation, the assembled bishops and princes rose in tumult; the proposal was withdrawn the same day, and the negotiation collapsed into the captivity from which the Privilege was afterward extorted."

Key lines: 1 and 3. Glossary: **regalia** — the lands, revenues, courts, and secular rights attached to a bishopric, held of the crown. **tithes** — the tenth part of produce or income owed to the church.

**`ep4-src-record` — codex frame. Title: "The Sealed Findings of the Court of Historical Memory"**

Source note: "The court's own register: the operative findings of the three cases previously heard, compiled for the drafter's use. These lines are already sealed. They are not evidence to be weighed. They are ground to be built on."

> "First case: the rite that made a man a shepherd of souls made him, in the same hour, a sworn man of the king. Two promises, one ceremony."
>
> "Second case: the doctrine was old; its use was new. Crown and altar each claimed the office with real authority, from real institutions."
>
> "Third case: a true absolution, sought under a deadline, granted on terms, followed by a war. Neither side could simply win, and neither side's story truly ended."

Key lines: all three. Glossary: **operative finding** — the part of a ruling that binds what comes after.

**`ep4-src-imperial-lines` — letter frame. Title: "Memorandum of the Imperial Counsel"**

Source note: "The sworn memorandum of Chancellor Otto, counsel to the imperial envoy, stating the crown's interests for the drafter's use. Sworn to the court; not to be quoted to his own side."

> "The crown must keep: the sworn bond of the men who hold imperial lands; the counsel and service of the bishops; and certain knowledge, before consecration where the kingdom's need is greatest, of who holds what of the empire."
>
> "The crown can grieve and survive: the ring, the staff, and every ceremony that touches the soul and not the soil. The symbols were never the treasure."

Key lines: both. Glossary: **memorandum** — a formal written statement of position. **consecration** — the sacramental act that makes a man a bishop.

**`ep4-src-papal-lines` — letter frame. Title: "Memorandum of the Papal Counsel"**

Source note: "The sworn memorandum of Magister Canon, counsel to the papal envoy, stating the Church's interests for the drafter's use. Sworn to the court; not to be quoted to his own side."

> "The Church must keep: free canonical election; free consecration; and the ring and staff in spiritual hands alone, forever. These three are the reform. They are not for sale, for trade, or for softening."
>
> "The Church can concede with honor: the king's presence at elections, for presence is not appointment; and the regalia from the king's hand by some sign that is not the ring — for the lands were never the sacrament."

Key lines: both. Glossary: **canonical election** — the choosing of a bishop by the clergy of his church, according to church law. **scepter** — the royal staff of secular authority; a sign by which lands may pass without touching the spiritual signs.

---

## 8. Appendix — engine punch list

1. **(D) The settlement builder** — the episode's one new scene type. §4a is the behavioral spec: four issue slots, three clause cards each, reaction-pair panel on selection (free browsing), CONSULT opening the evidence inventory/source reader mid-draft, SUBMIT gated on four filled slots, fail-forward-once logic, ending mapping per §5b, sealed-draft state for the ending scene. State: draft selections, submission count, refusal-seen flag.
2. **(D) settlementQuality unhidden** — the reserved axis appears for the first time; maxima derive from clause values (§4a). Verify the meter row un-hides cleanly after three episodes hidden.
3. **(D) Builder unlock gate** — all five Episode 4 sources read; Historia's in-fiction refusal line in §4a.
4. **(D) Ending scenes** — six dialogue scenes (`ep4-ending-concordat-strong` with its partial-clause insert line, `ep4-ending-concordat-weak`, `ep4-ending-partial`, `ep4-ending-imperial`, `ep4-ending-papal`, `ep4-ending-chaos`), selected by §5b mapping plus the strong/weak rule in §4a.
5. **(V) Press-only statements at scale** — two witnesses, one statement each, no contradictions anywhere in the episode. The Episode 1 soft-lock fix shipped; verify the flow end-to-end, since no episode has yet run testimony with zero contradictions.
6. **(A) Art batch:**
   - Antechamber background (two benches facing, shared fire, dispatch pouches on opposite pegs).
   - NEW character sprites: Henry V (colder and more lawyerly than his father — distinct silhouette from young Henry IV) and Calixtus II (aristocratic, former hardliner). These are the episode's largest art items.
   - Pickups: pristine 1111 privilege, annotated exchange proposal, ribboned court register, two sealed memoranda (generic sealed letters acceptable).
   - The concordat draft scroll pickup exists — use it as the builder's draft-in-progress art if the UI wants one.
   - Optional: a two-seals closing image for the Concordat endings (the two privileges side by side).

---

## 9. Build order recommendation

1. **The builder (punch list 1–3):** the new mechanic is the long pole; everything else in the episode is shipped patterns. Build against placeholder clause text if useful — the §4b copy is final and drops in.
2. **Clauses, reactions, refusals (§4b, §5a):** pure data once the builder exists; landing these second allows early playtest of the fail-forward loop, which is the episode's teaching spine.
3. **Endings (§5c–5h, punch list 4):** write-in after the loop is playable, so the sealed-draft state they read from is proven.
4. **Investigation and hearing (§2, §3, punch list 5):** shipped mechanics, pure data; can run in parallel with 2–3.
5. **Art batch (punch list 6):** the two new character sprites block the hearing's staging; backgrounds and pickups block nothing structural.
6. **Playtest, then tune:** settlementQuality values and the strong-Concordat rule (§4a). The acceptance test is the §5 design intent: a student who seals a failure ending should be able to say, unprompted, which interest their draft trampled and what history says happens next.

Each step leaves the game shippable; the finale ships when the loop, the endings, and the two new faces are in.

---

## 10. Addendum — implementation gap-fill and builder engine design (Claude Code, reviewed by Rachel)

### 10a. Settlement builder — concrete engine design (implements §4a)

**Types (types.ts):**
```ts
type SettlementClauseKind = "sound" | "partial" | "wrong";
type SettlementDirection = "imperial" | "papal";

type SettlementClauseCard = {
  id: string;
  text: string;
  kind: SettlementClauseKind;
  direction?: SettlementDirection;      // wrong clauses only
  reactionLines: FeedbackLine[];        // the Otto/Canon pair, §4b
  refusalLines?: FeedbackLine[];        // 3 lines, wrong clauses only, §5a
  misconception?: Misconception;        // wrong/partial clauses
};

type SettlementIssue = { id: string; prompt: string; clauses: SettlementClauseCard[] };

type SettlementScene = {
  id: string; episodeId: string; type: "settlement";
  title: string; backgroundId: string;
  issues: SettlementIssue[];
  unlockSourceIds: string[];            // all five ep4 sources
  lockedPrompt: string;                 // Historia's "Not yet" line, §4a
  refusalPreambleLines: FeedbackLine[];
  reopeningLines: FeedbackLine[];
  endingMap: {
    concordatStrong: string; concordatStrongPartial: string;
    concordatWeak: string; partial: string;
    imperial: string; papal: string; chaos: string;
  };
};
```
Delete the legacy unused `SettlementClause` type. `Scene` union gains `SettlementScene`; `AppMode`/router gain `"settlement"` → new `SettlementSceneView`.

**State (GameState; SAVE_VERSION → 4):**
`settlementByEpisode: Record<string, { draft: Record<string, string>; submissions: number; refused: boolean; sealed?: Record<string, string> }>`

**Actions and reducer:**
- `SELECT_CLAUSE { issueId, clauseId }` — writes draft; free, unscored, repeatable. (Which issue is open, and the reaction-pair display, are component state — reactions read from the selected card's `reactionLines`.)
- `SUBMIT_SETTLEMENT` — guard: all issues filled. If `submissions === 0` AND any drafted clause has kind "wrong": set `refused: true`, `submissions: 1`, apply `settlementQuality −1 × wrongCount` (floor 0 ships), record one FeedbackRecord kind "misconception" per wrong clause (with its tag), and store the refusal playback lines (preamble + each wrong clause's refusalLines in issue order + reopening) in the existing `lastFeedbackLines` mechanism… NOT — refusal playback is long; give it its own field: `settlementRefusalLines: FeedbackLine[]` + `settlementRefusalPosition` (same advance pattern as testimony exchanges; new action `ADVANCE_SETTLEMENT_REFUSAL`). When playback ends, the view returns to the draft table with selections intact.
- Otherwise (second submission, or first with no wrongs): seal — copy draft to `sealed`, apply sealed scores (+3 sound / +2 partial / +0 wrong per clause), pick the ending scene id: 0 wrong → concordat (strong if `!refused` and ≤1 partial — the strong-partial variant scene when exactly 1 partial — else weak); 1 wrong → partial; 2+ wrong all imperial → imperial; all papal → papal; mixed → chaos. Then `enterScene(endingSceneId)`.
- CONSULT = the existing `OPEN_INVENTORY`; `CLOSE_INVENTORY` already returns to `sceneMode(scene)`, which resolves to "settlement" automatically.
- Unlock gate is VIEW-level: until all `unlockSourceIds` are read, the view shows `lockedPrompt` with slots disabled and CONSULT available (the player reads from the table — better UX than a reducer bounce, no engine guard needed).

**Scoring (scoring.ts):** `getAuthorityScoreMaxima` gains: for each settlement scene of the episode, `settlementQuality += issues.length × 3` (Episode 4: 12). The meter row un-hides automatically (existing zero-max filter).

**View (SettlementSceneView):** issue tabs (fixed order) → three clause cards → selecting shows the reaction pair in a side panel; SUBMIT enabled when four slots filled; refusal playback reuses the one-line-at-a-time exchange presentation; sealed → routes are reducer-driven. The concordat-draft-scroll pickup art may skin the draft panel.

### 10b. Scene chain, rooms, and connective copy (Content — FINAL COPY)

Chain: `ep4-opening-court` → `ep4-settlement-chamber` ⇄ `ep4-antechamber`; investigation completion → `ep4-hearing-henry` → `ep4-hearing-calixtus` → `ep4-builder` → (ending scene per map) → `ep4-reflection` → `ep4-complete`.

The hearing is TWO chained testimony scenes (one witness each, one press-only statement each, zero contradictions — punch list 5's verification path). "Finish" advances via each scene's `nextSceneId`; no performance branch (endings do that work).

Exits: chamber bottomRight "Go to the Antechamber"; antechamber bottomLeft "Go to the Settlement Chamber". `requiredEvidenceIds` (both rooms): all five items.

Room intros:
- **Chamber:** "The table where it must end: fifty years of dead drafts in a chest, two chairs at the same height, and room for one more attempt."
- **Antechamber:** "The counsel of both sides wait here — forty years of opposition, one shared fire, and nothing left to hide."

`incompleteFeedback` (both rooms): "The court needs the full file before the hearing: the two failed settlements of 1111 and the court's own register from the chamber; the two memoranda from the counsel in the antechamber."

Court-transition `completeFeedbackLines`:

> **Historia** (stern): "Five documents, Advocate: two failures, two confessions of interest, and your own three findings. That is everything anyone knows about how this war ends. The envoys will speak now — press them, and mark what each will not say."
>
> **Otto** (dry): "And when the talking is done, the table is waiting. It has waited fifty years. It is patient, but it is not infinite."

Hearing scene strings:
- Henry V scene — `openingPrompt`: "The imperial envoy states the crown's position. There is nothing to break here — press for what stands beneath the words."; `completeFeedback`: "The crown's position is heard. The court calls the pope's envoy."
- Calixtus scene — `openingPrompt`: "The papal envoy states the Church's position. Press for what stands beneath the words."; `completeFeedback`: "Both positions are heard. The table is ready, Advocate."

Builder scene: title "The Draft Table"; backgroundId `wormsSettlement`; `lockedPrompt` per §4a.

### 10c. Source metadata

| Source | historicalDate | citation |
|---|---|---|
| `ep4-src-extorted` | "Ponte Mammolo, April 1111" | "Prepared by the court's archivists from the privilege extorted at Ponte Mammolo." |
| `ep4-src-exchange` | "Rome, February 1111" | "Prepared by the court's archivists from the proposal of Pope Paschal the Second." |
| `ep4-src-record` | "Entered across three cases" | "The register of the Court of Historical Memory, compiled by its own clerks." |
| `ep4-src-imperial-lines` | "Sworn this term" | "The memorandum of Chancellor Otto, sworn before the court and entered as an exhibit." |
| `ep4-src-papal-lines` | "Sworn this term" | "The memorandum of Magister Canon, sworn before the court and entered as an exhibit." |

### 10d. Evidence plumbing

| Evidence | affiliation | assetId | Art |
|---|---|---|---|
| `ep4-ev-extorted` | imperial | `extortedPrivilege` | new |
| `ep4-ev-exchange` | papal | `exchangeProposal` | new |
| `ep4-ev-record` | archive | `courtRegister` | new |
| `ep4-ev-imperial-lines` | imperial | `imperialMemorandum` | new |
| `ep4-ev-papal-lines` | papal | `papalMemorandum` | new |

### 10e. New characters (characters.ts + art)

- `henry_v` — "Henry V", short "Henry V", role "Imperial envoy; king of the Romans", description "Henry IV's son: colder and more lawyerly than his father, heir to a war he did not start and means to end without dishonoring his house.", defaultFrameId "formal".
- `calixtus_ii` — "Calixtus II", short "Calixtus", role "Papal envoy; bishop of Rome", description "An aristocrat and former hardliner of the reform, who will end by signing the peace he once denounced softer men for weighing.", defaultFrameId "stern".
Until their sheets land, CharacterSprite's existing placeholder renders; sprites drop in with no code change.

### 10f. Reflection body, summary, episode entry, tags

Reflection `body`: "The Concordat of Worms did what fifty years of war could not, because it finally agreed with the record: the bishop's office stood in both worlds, and no draft that pretended otherwise could hold. The peace divided the office along its true seam — and was sealed as two free gifts, so that neither side ever had to say it lost."

Summary: title "The Record Is Complete"; body "Your sealed draft is entered with the court's findings beside it. Read each clause below to see where it follows the record, where it leaves a seam, and where it overreaches." The summary view then reports the actual sealed clause text, its authored sound/partial/wrong status, the sound model clause for comparison, and the ending path recorded by the reducer. Teacher note per §6b.

Episode entry: status "available"; startSceneId `ep4-opening-court`; description "No one can petition — so the court appoints its own instrument to draft the entry that ends the record."; learningGoal "Build the Concordat of Worms from the record's own findings: a settlement that divides the bishop's office along its true seam."

Misconception union gains the eight §6c tags (underscored: `custom_equals_right`, `reform_as_roman_absolutism`, `unstated_veto`, `election_abolished_by_its_defenders`, `investiture_in_gloves`, `purity_at_any_cost`, `one_rule_fits_all`, `crown_without_stake`) with teacher notes drafted at transcription from the reaction/refusal copy.

---

*End of spec. Addendum reviewed; ready for the parallel handoffs (builder engine batch, art batch, content transcription). The strong closing's last line is the course's last line.*

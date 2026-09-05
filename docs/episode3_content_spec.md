# Episode 3 Content Spec — "Snow at Canossa"

**Status:** Draft for review. No code or content has been changed.
**Basis:** Episode 2 shipped and playtested; this spec was designed section-by-section in review (witness structure, dual petitions, joint retainer, escalation, evidence architecture, and rooms all settled before drafting).
**Scope:** Full Episode 3 content plus verification items for the engine. All quoted dialogue, hotspot text, source excerpts, and rulings below are FINAL COPY — plain text, no markdown emphasis in any player-facing string. Internal tag names appear only in data tables, never in prose.

**Mechanics assumed (all shipped and exercised in Episode 2 — no respec):** sequential statements reacting to earlier losses; press exchanges; graded three-line failure exchanges; partial credit ("entered, in a smaller hand") with per-item partial exchanges; missPenalty on wrong presentations; source read-gate; NPC interview hotspots granting evidence mid-dialogue; performance-branched closings.

---

## 0. The stakes frame (governs everything below)

**Two petitions, one record.** For the first time, the court has received rival petitions about the same event — the three days at Canossa, January 1077 — and it cannot seal both.

- **The king's petition** (Henry, in a quieter, lawyerly register — this Henry has knelt in snow): penance was performed and accepted; the absolution loosed the bond; the matter is closed; Rudolf's election at Forchheim is naked treason against a reconciled king.
- **The papal party's petition** arrives as **a chronicler's account** submitted by papal partisans (Gregory himself does not petition — a pope petitioning a court is beneath the office): a penitent king barefoot in the snow, a pope moved by mercy alone with no thought of earthly things, the Church's authority vindicated, the matter resolved.

Each petition is built from true material and each stops early. The player's job is not to pick a winner — it is to get the whole truth entered so that neither half-story becomes the record.

**Joint retainer (resolves the patron problem structurally):** Chancellor Otto retains the Advocate to test the papal account; Magister Canon retains the Advocate to test the king's. Each patron's motive is strictly PROCEDURAL — Otto's is that his own side's account was written by a man who was not there; Canon's is that a king who has knelt writes carefully, and careful documents want careful readers. **Neither patron ever states or gestures at the finding.** Historia consolidates the double retention in one dry line and the player's mandate is the record itself.

**Witnesses:** Henry IV (2 statements) then Gregory VII (3 statements), chained — Gregory's first on-screen appearance in the series, and the episode's summit. Matilda of Tuscany and Abbot Hugh of Cluny are NPC interviews, each granting one evidence item.

**Framing constraint (non-negotiable, applies to every line):** The finding is both/and — a real absolution, real politics, and no ending. The Whig trap is double-sided this episode: "cynical pope humiliates king" and "pious pope above politics" are BOTH failures. Gregory must be the strongest, most sincere version of himself: a reformer who believes God's order requires what he did — never a schemer, never a saint. **Every correction against Gregory makes him larger, not smaller**: he negotiated while absolving (the sacrament was real and so were the terms); he hesitated (a schemer does not agonize); he knew it was not over (his own letter reserved the question). Witness dignity is absolute for both men in both closings.

**Ruleset:** Episode 2's, held steady. The escalation is structural — five contradictions across two chained testimonies, two petitions, two interviews. `maxMissesForStrong: 3` (scaled to volume; partials still do not count). One cross-reference moment: a finding entered in Henry's cross-examination is cited during Gregory's (§5c, built into the G1 press so every player sees it).

---

## 1. Opening and closings

### 1a. Cold open — new dialogue scene `ep3-opening-court` (Content, data only)

Background: court. Present: Historia, Otto, Canon, Advocate.

> **Historia** (stern): "Two petitions, Advocate. One gate. The court has been asked to seal two accounts of the same three days, and they cannot both be the record."
>
> **Otto** (formal): "The papal party submits a chronicler's account: a penitent king, barefoot in the snow, and a pope moved by mercy alone — the Church's authority vindicated, the matter resolved. The Chancellery asks only that the account be tested before it is sealed."
>
> **Canon** (formal): "And the king submits his own: penance performed, absolution granted, the slate wiped — and every quarrel since laid at other men's feet. I ask what the Chancellor asks. Test it."
>
> **Advocate:** "You have both retained me?"
>
> **Historia** (stern): "The court notes the Advocate has been retained twice, by opposing parties, to the identical end — that no account be sealed untested. The court finds the arrangement efficient, and declines to examine it further."
>
> **Otto** (thoughtful): "Understand my ground, Advocate. My side's account was written by a man who was not there. I would rather it survive questioning now than fail it in front of history."
>
> **Canon** (dry): "And mine: a king who has knelt writes more carefully than a king who has not. Careful documents want careful readers."
>
> **Historia** (stern): "The ground itself has been preserved — the gatehouse, the great hall, the inner courtyard. The Countess Matilda and the Abbot Hugh have consented to be questioned. The king and the pope will testify, in that order. The court's patience is priced as it was. Begin at the gate."

Design notes:
- Both patron motives are procedural (provenance and drafting care); neither touches the verdict. This is the playtest lesson from Episode 2 applied at the architecture level: no patron CAN announce the both/and finding, because each only sees half of it.
- Line 5 is the joint-retainer consolidation — one line, dry, done.
- Line 8 names the rooms, the interviews, the witness order, and the standing penalty in the court's own voice; no new-rules paragraph needed.

### 1b. Closings — `ep3-closing-strong` / `ep3-closing-weak` (Content, data only)

`nextSceneIdByPerformance` on the SECOND testimony scene (Gregory's); `maxMissesForStrong: 3`, counting wrong presentations across BOTH testimony scenes (see punch list item 1). Partials never count.

**Strong performance (≤ 3 wrong presentations) — `ep3-closing-strong`:**

> **Historia** (formal): "The court rules on both petitions at once, because the three days will not be divided. To the king's petition: granted, that the penance was real, the absolution valid, and the reconciliation of a soul complete. Denied, that the matter closed — the kingdom's case was never heard at that gate, and less than seven weeks later it was heard elsewhere. To the papal party's petition: granted, that the pope acted as a priest, that he hesitated as an honest judge hesitates, and that mercy — the court will use his word — was truly in it. Denied, that politics stood outside the gate, and denied that the story ends there. The record will carry one account now, and it is longer than either petition wished: a true absolution, sought under a deadline, granted on terms, followed by a war. Sealed."
>
> **Henry** (composed): "Longer than I wished. Not crueler. I have been judged worse by better-dressed courts."
>
> **Gregory** (calm): "The record says I let the world in on conditions. So does every confessor who has ever set a penance. I can live in that record, Advocate. I have lived in harder ones."
>
> **Otto** (dry): "Magister. For the first time in three cases, I find nothing in the ruling to protest."
>
> **Canon** (dry): "Nor I, Chancellor — which the record should note as the day's second miracle. Well argued, Advocate."
>
> **Historia** (thoughtful): "Enjoy the agreement, gentlemen. The last case will ask what fifty years of war did to it — and what kind of settlement can end a quarrel both sides were right about. The court stands adjourned."

**Weak performance (≥ 4 wrong presentations) — `ep3-closing-weak`:**

> **Historia** (stern): "The court rules on both petitions, and the ruling is what it would have been — the record keeps what is proven, however long the proving takes. It took long today. The record will note that the court's patience was spent on a road with many wrong turnings, and that the truth arrived cold."
>
> **Henry** (composed): "You found your way to my failings eventually, Advocate. I know the feeling of arriving late through snow. It is the only sympathy I have to offer."
>
> **Gregory** (stern): "The record is just, and justice does not require elegance. But a word, Advocate: a man who handles holy things carelessly is not wicked — only unready. Be readier."
>
> **Otto** (stern): "Two retainers today, Advocate, and both of us wincing. The verdict holds. The last case is next, and it will not be argued with guesses."

Design notes:
- The strong ruling is the double tally the dual-petition frame promised: granted in part and denied in part, twice, with the completed account stated in one sentence — "a true absolution, sought under a deadline, granted on terms, followed by a war."
- Otto and Canon agreeing for the first time is the quiet Concordat foreshadow; Historia's last line makes it explicit and seeds Episode 4.
- Gregory's weak-closing line is his dignity mechanic: correction delivered as pastoral counsel, not scorn. Henry's is cold fellow-feeling. Neither man is diminished.

---

## 2. Investigation — three rooms, two interviews

New art is cheap this cycle (see punch list item 3), so two of three rooms are new locations. The gatehouse-to-hall-to-courtyard progression quietly enacts the lesson: politics at the gate, negotiation in the hall, sacrament at the chapel — one event, three rooms, all true. Suggested order as listed; the cold open sends the player to the gate first, which puts them on Henry's ground before they hear him testify.

### 2a. Room 1 — The Gatehouse at Canossa (`ep3-gatehouse`)

**Art:** NEW background — the famous gate seen from outside, snow drifted against it, the wall rising above: Henry's vantage point.

**EVIDENCE hotspots (2):**
- **A courier's satchel by the gate** → evidence `ep3-ev-excommunication` (the Excommunication Decree — the document that put him outside this gate)
- **The petition case** → evidence `ep3-ev-chronicle` (the Chronicler's Account, attached to the papal petition — the deliberate false lead)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The threshold stone:** "The stone before the gate, dished by centuries of feet. For three days in January, the most powerful man in Europe stood on it and could not make it move."
- **The arrow loops:** "Narrow eyes in the wall, watching the approach. Canossa was chosen for this. The pope did not climb a mountain for the view — he climbed it because assemblies were gathering in Germany and the roads were no longer safe for the man invited to judge them."
- **The guards' brazier:** "Cold ash now. The garrison kept a fire through those January nights. Down the wall, close enough to smell the smoke, a king kept nothing."
- **The triple wall:** "Three rings of wall, one inside the next — contemporaries called Canossa impregnable. Worth remembering: the gate everyone argues about was the outermost of three. However far the king got, there was always another gate."

### 2b. Room 2 — The Great Hall of Countess Matilda (`ep3-great-hall`)

**Art:** NEW background — a Tuscan castle hall: long hearth, maps, correspondence chests, a woman's seat at the head of the table.

**NPC hotspot (1):**
- **Countess Matilda** (sprite exists). Launches `ep3-matilda-interview` (§2d); completing it grants evidence `ep3-ev-oath`.

**EVIDENCE hotspots (1):**
- **The correspondence table** → evidence `ep3-ev-resolution` (the Resolution of the Princes — her political intelligence; she corresponded with everyone)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The countess's maps:** "Roads, passes, fords — northern Italy drawn as a thing to be held. The pope needed her castle. The king needed her road. Whoever tells you this story has no third power in it has not read her maps."
- **Her signet:** "Matilda's seal, and her formula beneath it: Matilda, by the grace of God, if she is anything. Emperors signed with more confidence and held less ground."
- **The hearth:** "Large enough to roast an ox and warm enough to thaw a January. The kneeling happened in the snow. Whatever talking there was happened in here."
- **The correspondence chest:** "Letter-boxes for Rome, for the German princes, for Cluny. The countess wrote to everyone in this quarrel, and everyone wrote back. Neutrality was never among her assets."

### 2c. Room 3 — The Inner Courtyard (`ep3-courtyard`)

**Art:** existing Canossa courtyard background.

**NPC hotspot (1):**
- **Abbot Hugh of Cluny** (sprite exists). Launches `ep3-hugh-interview` (§2d); completing it grants evidence `ep3-ev-hugh`.

**EVIDENCE hotspots (2):**
- **A writing desk by the chapel** → evidence `ep3-ev-gregory-letter` (the Pope's Letter to the Princes, drafted in the days after)
- **A rider's dispatch, filed late** → evidence `ep3-ev-rudolf` (the Dispatch from Forchheim — the court has preserved a document that reached the pope's party as it prepared to leave; dated less than seven weeks after)

**FLAVOR hotspots (4, no evidenceId — plain text):**

- **The chapel door:** "Small, plain, and the destination of the whole affair. Whatever was negotiated elsewhere, what happened past this door was a sacrament — and every witness, friendly or hostile, agrees it was performed."
- **The swept ground:** "A patch of courtyard kept clear of snow. Someone knelt here long enough that the garrison began sweeping it. Pity is a habit; it starts small."
- **The traveling altar:** "The pope's portable altar, packed for a journey he never finished. He was bound for Augsburg, to sit in judgment on a king in Germany. The king arrived first, and the journey became unnecessary."
- **The mule:** "Abbot Hugh's mule, patient in the cold. Cluny's abbot crossed the Alps in winter in his early fifties, because his godson and his friend were about to destroy each other. Some journeys in this story were undoubtedly made for love."

### 2d. The interviews (Content, data only)

**`ep3-matilda-interview`** — great hall. Grants `ep3-ev-oath` at the marked line. Matilda's function: the political intelligence of the episode, the guarantor whose copy of the oath is honest because her name is on it.

> **Matilda** (dry): "Otto's advocate, or Canon's? I hear you are both — which makes you the only person in this affair with my problem."
>
> **Advocate:** "Your problem, Countess?"
>
> **Matilda** (formal): "Everyone in this story needed me, and none of them quite trusts me for it. The pope is my soul's friend. The king is my kinsman. The road between them is mine. When the mountain froze, whatever passed between gate and hall passed through my house — where else could it?"
>
> **Advocate:** "The petitions say nothing passed at all."
>
> **Matilda** (amused): "The petitions were not at my hearth. I was. So was the abbot, half-dead from his crossing. For three days we went between the gate and the pope — carrying words down the wall, carrying words back up it."
>
> **Advocate:** "And carrying paper?"
>
> **Matilda** (formal): "At the end, yes. Sworn and sealed before the gate opened — and my name upon it as surety. I guaranteed the king's word to the pope, Advocate. A guarantor keeps her documents, and keeps them honest."
>
> *(Evidence added: The Oath at Canossa.)*
>
> **Matilda** (dry): "Read it before you wave it about. Historia charges for enthusiasm now — and my name is on that parchment. Handle it like it matters."

**`ep3-hugh-interview`** — courtyard. Grants `ep3-ev-hugh` at the marked line. Hugh's function: the affectionate-partisan eyewitness — Episode 2's weigh-the-source lesson deepened, because his bias is love for both parties.

> **Hugh** (warm): "You are the advocate. Sit — the bench is cold, but the sun reaches it. I have answered questions on this mountain for three days already. A few more will not kill me, though the crossing nearly did."
>
> **Advocate:** "You came for the king, Father Abbot, or for the pope?"
>
> **Hugh** (gentle): "Yes. Henry is my godson — I held him at the font. Gregory has been my friend forty years; he was a monk under my roof before he was anything at all. When the two people you love most take hold of each other's throats, you do not choose. You go."
>
> **Advocate:** "Then your account will favor —"
>
> **Hugh** (firm): "Both. Which is to say neither, which is to say you should not take my word for what moved either heart. I have sworn a deposition for the court: what I saw, and only what I saw. The wool. The bare feet. The weeping — true weeping, Advocate; I have heard confessions for forty years and I know the performed kind. And the counsel, taken and taken again, up in the hall. All of it."
>
> *(Evidence added: Deposition of Abbot Hugh.)*
>
> **Hugh** (warm): "One thing more, freely. Whatever the court rules about those three days, two men I love came out of them alive and reconciled — for a while. Rule gently, if the record permits gentleness. It rarely does."

Design notes:
- Neither interview states the finding. Matilda attests to mediation and the oath's existence (her factual knowledge as a source, the Canon pattern); Hugh attests to observations and explicitly refuses motive claims — his refusal IS the source-criticism lesson, spoken in character.
- Hugh's "I know the performed kind" is the line that makes his deposition worth partial credit later: an affectionate witness whose eye is nonetheless expert.

---

## 3. Mechanics — held steady (no new engine features)

No new mechanics this episode. Escalation is structural: five contradictions, two chained testimonies, two petitions, two interviews. Values:

- `missPenalty` per contradiction as listed in §5 (−1 to one axis, floor 0, as Episode 2).
- `maxMissesForStrong: 3` — scaled to volume so the proportional standard roughly matches Episode 2's 2-of-3; partial-credit presentations never count as misses.
- Partial tier used on all five contradictions.
- The one novelty is data-only: the same evidence item (`ep3-ev-rudolf`) is the ACCEPTED answer for two different contradictions (§5b and §5e) — the episode's thesis in mechanical form. This needs engine verification, not engine work (punch list item 2).

---

## 4. Evidence items (7) and source documents

**Read-gate:** every item has a `sourceDocumentId`; the chaff's source note is, as in Episode 2, itself the lesson.

**Title discipline:** no title names the answer to any contradiction. The princes' terms are titled by their origin (Tribur), not by the Augsburg deadline they contain.

### 4a. Evidence items (Content — FINAL COPY)

| id | Title | Short description | Inspect text | Teaching point | Source doc | Art |
|---|---|---|---|---|---|---|
| `ep3-ev-resolution` | Resolution of the Princes | The German princes' sworn terms after the excommunication. | "The princes' terms, sworn at Tribur: a tribunal at Augsburg, the pope invited to preside, and a clock running on the king's crown." | Henry's crossing had a political deadline; the pope was the appointed judge of the tribunal it preempted. | `ep3-src-resolution` | exists (Augsburg notice pickup, retitled) |
| `ep3-ev-excommunication` | Excommunication Decree | The sentence of the Lenten synod, February 1076. | "The sentence of the Lenten synod: the kingdom withdrawn, the oaths dissolved. The bond everything else in this case is trying to loose, keep, or survive." | What excommunication cost a king — the stakes under the penance. | `ep3-src-excommunication` | exists |
| `ep3-ev-oath` | The Oath at Canossa | The king's sworn undertaking, sealed before the gate opened. | "Sworn before the gate opened, sealed, and guaranteed — the countess's name is on it, and she keeps her documents. Short, formal, and heavier than it looks." | Terms were negotiated inside the absolution; the sacrament was real and so was the diplomacy. | `ep3-src-oath` | **FLAG: new pickup art** (sealed oath with two sureties' seals) |
| `ep3-ev-gregory-letter` | The Pope's Letter to the Princes | Gregory's own account of the three days, written within days. | "Gregory's own account, written within days. It flatters him less than his friends' accounts flatter him — which is worth thinking about." | Gregory's own pen records his hesitation, his companions' accusations, and the reserved kingdom question. What complicates him is never an enemy's document. | `ep3-src-gregory-letter` | **FLAG: new pickup art** (papal letter; the Ep2 imperial-letter frame styling inverted) |
| `ep3-ev-hugh` | Deposition of Abbot Hugh | The eyewitness oath of Cluny's abbot. | "An old man's careful oath: what he saw, only what he saw, and a first line that hands you his bias before you can hunt for it." | An affectionate partisan can still establish observed facts; the court weighs the love, it does not discard the eyes. | `ep3-src-hugh` | **FLAG: new pickup art** (deposition scroll; generic sealed scroll acceptable) |
| `ep3-ev-rudolf` | Dispatch from Forchheim | Report of the princes' assembly, March 1077. | "Less than seven weeks after the gate: a second king, raised according to custom, with Rome's legates standing in the hall. Dated March. Dates matter in this case." | The double-duty item: it defeats BOTH sides' claims of an ending. Canossa closed a soul's case, not a kingdom's. | `ep3-src-rudolf` | exists (Rudolf notice pickup) |
| `ep3-ev-chronicle` | A Chronicler's Account of Canossa | The dramatic account attached to the papal petition. | "Snow melted by tears, a pope above all earthly things, Christendom triumphant. Stirring. The author was hundreds of miles away." | The false lead. Drama is not evidence, and no document can see inside a heart. | `ep3-src-chronicle` | **FLAG: new pickup art** (an ornate chronicle leaf — should look more beautiful than any honest document in the deck; that is the joke, as Episode 2's Proclamation looked more official) |

### 4b. Source documents (Content — FINAL COPY)

All court "reconstructions," honest in-world prepared excerpts, per the established fiction.

**`ep3-src-resolution` — scroll frame. Title: "Resolution of the Princes at Tribur"**

Source note: "Prepared from the resolution of the German princes at Tribur, October 1076, after the king's excommunication. The court's copyists attest the excerpts faithful."

> "That the king shall present himself at Augsburg at the feast of the Purification, there to answer the charges of the princes, the lord pope being invited to preside in judgment."
>
> "That if he remain bound by anathema a year and a day from its pronouncement, his royal dignity shall be held forfeit, and the princes freed to choose another."

Key lines: both. Glossary: **the Purification** — the feast of February 2, called Candlemas. **anathema** — the formal bond of excommunication.

**`ep3-src-excommunication` — scroll frame. Title: "Sentence of the Lenten Synod"**

Source note: "Prepared from the sentence pronounced by Pope Gregory at the Lenten synod of Rome, February 1076, in answer to the king's letter from Worms."

> "I deprive King Henry, son of the emperor Henry, who has risen against the Church with unheard-of arrogance, of the government of the whole kingdom of the Germans and of Italy."
>
> "And I absolve all Christians from the bond of the oath which they have made or shall make to him."

Key lines: 2. Glossary: **absolve (as used here)** — to release from a sworn obligation. **synod** — a formal council of churchmen.

**`ep3-src-oath` — scroll frame. Title: "The Undertaking Sworn at Canossa"**

Source note: "Prepared from the register of Pope Gregory: the undertaking sworn by the king before the gate was opened, with the names of the sureties who guaranteed it."

> "I, Henry, king: within the term the lord pope shall set, I will either do justice according to his judgment, concerning the complaint of the archbishops, bishops, dukes, and princes of the German kingdom — or I will make peace according to his counsel."
>
> "And for the fulfillment of this, the lady countess Matilda and the lord abbot Hugh of Cluny stand as sureties, with others whose names are subscribed."

Key lines: both. Glossary: **surety** — one who guarantees another's promise with their own standing.

**`ep3-src-gregory-letter` — letter frame. Title: "The Pope's Letter to the German Princes"**

Source note: "Prepared from the letter of Pope Gregory to the princes of the German kingdom, written within days of the events at Canossa, giving his own account of them."

> "For three days, before the gate of the castle, having laid aside all royal apparel, barefoot and clad in wool, he ceased not with many tears to beseech the apostolic help and comfort."
>
> "All who were present were moved to such pity that they interceded for him with prayers and tears, wondering at the unaccustomed hardness of our heart. Some even cried out that we showed not the gravity of a pontiff but the cruelty of a tyrant."
>
> "At length, overcome by his persistence and by the entreaties of all present, we loosed the bond of anathema and received him again into the grace of communion. But concerning the affair of the kingdom, we have deferred judgment, until a fuller hearing may be had."

Key lines: 2 and 3. Glossary: **apostolic** — belonging to the office of the pope, successor of the apostle Peter. **communion** — full membership in the Church's sacramental life.

**`ep3-src-hugh` — scroll frame. Title: "Deposition of Abbot Hugh of Cluny"**

Source note: "The sworn deposition of Hugh, abbot of Cluny, reduced to writing and entered as an exhibit. The court reminds the reader: the deponent is godfather to one party and friend of forty years to the other. He says so himself, in his first line."

> "I attest first that I love both men in this cause, and the reader shall weigh all that follows accordingly."
>
> "I attest that I saw the king barefoot and in wool before the gate through three days of January, and that his weeping was, in my judgment, true weeping — and I have heard confessions for forty years."
>
> "I attest that within the walls, counsel was taken and taken again; that words passed between hall and gate; and that the lord pope decided neither quickly, nor easily, nor alone."
>
> "Of what moved either heart, I attest nothing. I attest what I saw."

Key lines: 3 and 4. Glossary: **deposition** — sworn testimony reduced to writing. **counsel** — formal advice and deliberation.

**`ep3-src-rudolf` — scroll frame. Title: "Dispatch from the Assembly at Forchheim"**

Source note: "Prepared from reports of the assembly of the German princes at Forchheim, March 1077 — less than seven weeks after the events at Canossa."

> "The princes of the German kingdom, assembled at Forchheim, have elected Rudolf, duke of Swabia, to be king of the Germans, and he has been raised according to custom."
>
> "The legates of the lord pope were present at the assembly. The lord pope has neither confirmed nor condemned the election, reserving judgment between the two kings."

Key lines: both. Glossary: **legate** — an official representative of the pope. **anti-king** — a rival king raised against a reigning one.

**`ep3-src-chronicle` — scroll frame. Title: "A Chronicler's Account of Canossa"**

Source note: "The account attached to the papal party's petition, by a chronicler writing at a great distance from the events. Entered so that the reader may compare what a story becomes when it travels."

> "Barefoot upon the ice stood the king, fasting from all food, three days and three nights, until the very snow was melted by his tears."
>
> "And the lord pope, moved by mercy alone, with no thought of earthly things, raised him up — and all Christendom knew the triumph of Peter over the pride of kings."

Key lines: 2. Glossary: **chronicler** — a writer of historical accounts, often compiling reports at second or third hand.

---

## 5. Testimony — Henry IV (two statements), then Gregory VII (three)

Two chained testimony scenes with a short bridge dialogue between them (§5c intro). Temperature runs trial-wide across the five statements: H1 patient, H2 brisk, G1 brisk, G2 sharp, G3 sharp. Pacing rule unchanged: every failure exchange is exactly three lines — Historia's rebuke, one character beat, then the statement's Judge's question (byte-identical within a statement, always last). Patron beats swap sides with the retainers: **Canon reacts to misses during Henry's testimony** (his retainer), **Otto during Gregory's** (his).

Score axes: historicalClarity, nuance, sourceUse.

### 5a. Henry, Statement 1 — "Grief moved me. Nothing else."

**Misconception tag (data only):** `henry-crossing-purely-penitential`

> **Henry** (composed): "I crossed the Alps in the dead of winter, with my wife and my infant son, through passes the mule-drivers refused. Men do not do that for advantage, Advocate. I went because my soul could not bear the bond it was under. Grief moved me. Nothing else."

**Press exchange (4 lines):**

> **Advocate:** "Nothing else, Majesty? The winter you chose was the hardest in living memory."
>
> **Henry** (composed): "The hardest roads are the sincerest, are they not? A comfortable pilgrimage proves little."
>
> **Advocate:** "And the month — January, of all months?"
>
> **Henry** (quiet): "Grief does not consult the calendar."

**Contradiction H1:**
- **Accepted:** `ep3-ev-resolution`
- **Partial:** `ep3-ev-excommunication`
- **Wrong:** `ep3-ev-oath`, `ep3-ev-gregory-letter`, `ep3-ev-hugh`, `ep3-ev-rudolf`, `ep3-ev-chronicle`
- **scoreDelta (accepted):** historicalClarity +2, nuance +1, sourceUse +1
- **partialScoreDelta:** historicalClarity +1, sourceUse +1
- **missPenalty:** −1 historicalClarity

**Success exchange (resolution):**

> **Advocate:** "The princes' resolution, Judge. Sworn at Tribur after the excommunication: the king answers at Augsburg at Candlemas, the pope invited to preside — and if he stands bound by anathema a year and a day, the throne is forfeit and the princes free to choose. Candlemas, Judge. He knelt at Canossa in January."
>
> **Henry** (defensive): "And if a man's soul and his crown point down the same road? Must I choose the road that loses both, to prove the grief?"
>
> **Historia** (formal): "No, Majesty, and this court will not ask it of you. Accepted, and entered: the penance was performed, and nothing before this court proves it insincere. Entered beside it: the calendar was political — an absolution in January dissolved a tribunal in February. Repentance and rescue arrived in the same act, and the record will not pretend to divide what the king himself could not."

**Partial exchange (excommunication decree):**

> **Advocate:** "The decree, Judge. Excommunication loosed his subjects from their oaths — a king under that bond is a king dissolving. Grief was not the only thing on the mountain with him."
>
> **Henry** (composed): "You have proven my danger, Advocate. Danger and grief are not strangers."
>
> **Historia** (thoughtful): "Accepted, though a stronger proof sat in the Advocate's file. The decree shows what the king stood to lose; it does not show when. Entered, in a smaller hand: the crossing was made under political peril as well as spiritual grief."

**Failure exchanges (patient).** Judge's question for all H1 misses, byte-identical, always line 3:

> **Historia:** "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Oath | "The oath was sworn at the gate's opening, Advocate. The king's claim is about what carried him to the gate. Order matters in this court." | **Henry** (composed): "Take your time, Advocate. I have stood in colder places than this courtroom." |
| Gregory's letter | "The pope's letter recounts the gate from within. The king's claim is about the road before it." | **Henry** (composed): "Take your time, Advocate. I have stood in colder places than this courtroom." |
| Hugh's deposition | "The abbot attests what he saw in the courtyard. The king's claim is about his heart on the mountain. No witness saw that." | **Henry** (composed): "Take your time, Advocate. I have stood in colder places than this courtroom." |
| Forchheim dispatch | "That dispatch is dated March, Advocate. The king's crossing is January. You are answering a claim no one has made yet." | **Henry** (composed): "Take your time, Advocate. I have stood in colder places than this courtroom." |
| Chronicle | "The chronicler was not on the mountain, not at the gate, and not in the king's heart — though his account visits all three. The court does not accept imagination as proof." | **Canon** (stern): "That account is my opponents' filing, Advocate, and even I am asking you to put it down." |

### 5b. Henry, Statement 2 — "The matter is closed"

Reacts to the loss of H1: the mixed motive is entered, so Henry pivots to the result.

**Misconception tag (data only):** `canossa-closed-the-matter`

> **Henry** (confident): "Motives, then — let the record tangle them as it likes. Here is what is untangled: I did what was demanded, and it was accepted. The bond is loosed. The Church and I are reconciled, and the matter is closed. What the princes did at Forchheim is not grievance — it is naked treason against a reconciled king."

**Press exchange (4 lines):**

> **Advocate:** "Closed, Majesty. Sealed by whom?"
>
> **Henry** (confident): "By the only seal that matters. The pope's own hand lifted me from the snow. Ask the Church whether her absolution counts for something."
>
> **Advocate:** "And your crown rose with you?"
>
> **Henry** (dismissive): "A king absolved is a king restored. What else would he be?"

**Contradiction H2:**
- **Accepted:** `ep3-ev-rudolf`
- **Partial:** `ep3-ev-gregory-letter`
- **Wrong:** `ep3-ev-resolution`, `ep3-ev-excommunication`, `ep3-ev-oath`, `ep3-ev-hugh`, `ep3-ev-chronicle`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +1
- **partialScoreDelta:** historicalClarity +1, nuance +1
- **missPenalty:** −1 historicalClarity

**Success exchange (Forchheim dispatch):**

> **Advocate:** "The dispatch from Forchheim, Judge. March — less than seven weeks after the gate. The princes assembled and elected Rudolf of Swabia king of the Germans. And note the witnesses: the pope's own legates, present in the hall, and Rome saying neither yes nor no."
>
> **Henry** (angry): "Then Rome's silence is the scandal — not my claim!"
>
> **Historia** (formal): "The court hears the king's anger and does not enter it as error. Accepted, and entered: the absolution was real, and the king left the gate reconciled to the Church. Entered beside it: the kingdom's case was never heard at that gate, and less than seven weeks later the princes proceeded as if no gate existed. Canossa closed a soul's account. It closed nothing else."

**Partial exchange (Gregory's letter):**

> **Advocate:** "The pope's own letter to the princes, Judge — absolution granted, and the question of the kingdom expressly reserved for a fuller hearing."
>
> **Henry** (composed): "Reserved is not refused, Advocate."
>
> **Historia** (thoughtful): "The king reads carefully — kneeling teaches that. Accepted, in part: by the pope's own pen, absolution and restoration were not the same act, and the second was never performed at the gate. What the princes then did, the letter cannot say. Entered, in a smaller hand."

**Failure exchanges (brisk).** Judge's question for all H2 misses:

> **Historia:** "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Resolution | "The resolution is entered and argued, Advocate. The king now claims an ending, not a beginning." | **Henry** (confident): "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest." |
| Excommunication | "The decree was lifted at the gate — that is the king's point, not yours. Presenting the bond he escaped does not answer whether escaping it closed the matter." | **Henry** (confident): "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest." |
| Oath | "Close — the oath shows the absolution came with terms, which sits uneasily beside the word closed. But terms kept or terms broken, the court asked about the months after the gate. What happened in them?" | **Henry** (composed): "My oath is my honor, Advocate. Tread there carefully." |
| Hugh's deposition | "The abbot saw the penance and the tears, and then the abbot went home. The king's claim is about the months that followed." | **Canon** (stern): "The court is charging you for these, Advocate, and so — in patience — am I." |
| Chronicle | "The chronicle ends at the gate. The court has asked what happened after it. A document cannot answer questions about events it declined to contain." | **Henry** (confident): "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest." |

### 5c. Bridge — Gregory takes the stand (`ep3-gregory-entrance`, Content, data only)

Short dialogue scene between the two testimony scenes. Gregory's first appearance in the series; give it one beat of weight and no more.

> **Historia** (formal): "The court calls Gregory, bishop of Rome."
>
> **Gregory** (calm): "The court has my letter; it may have my voice as well. I have answered for those three days to God already, Advocate. Answering to a record will be the easier of the two."
>
> **Otto** (dry): "Do not be certain, Holiness. The record has been taking lessons."

### 5d. Gregory, Statement 1 — "I judged a soul, not a kingdom"

**Misconception tag (data only):** `gregory-above-politics`

> **Gregory** (calm): "At that gate I was not a lord weighing a rival. I was a priest, and before me stood a penitent. I judged a soul, Advocate. Kingdoms did not pass my threshold."

**Press exchange (6 lines — contains the cross-reference moment, so every player sees it):**

> **Advocate:** "The court has already entered, Holiness, that the king raced a political calendar to your gate. Did the calendar pass through the gate with him?"
>
> **Gregory** (calm): "Men bring the world with them to confession. The priest is not obliged to receive it."
>
> **Advocate:** "Three days is long to leave a penitent in the snow."
>
> **Gregory** (stern): "Three days is short to test a king's sorrow. I have waited longer on smaller men."
>
> **Advocate:** "Then what ended the waiting, Holiness?"
>
> **Gregory** (calm): "Mercy. Write that down; it will be doubted, and it will still be true."

**Contradiction G1:**
- **Accepted:** `ep3-ev-oath`
- **Partial:** `ep3-ev-resolution`
- **Wrong:** `ep3-ev-excommunication`, `ep3-ev-gregory-letter`, `ep3-ev-hugh`, `ep3-ev-rudolf`, `ep3-ev-chronicle`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +1
- **partialScoreDelta:** historicalClarity +1, nuance +1
- **missPenalty:** −1 nuance *(the one nuance-axis penalty in the series so far: misses here are almost always one of the two Whig traps)*

**Success exchange (the oath):**

> **Advocate:** "The oath, Judge — from the pope's own register. Before the bond was loosed, the king swore terms: to answer the princes' complaint at a time of the pope's judgment, or to make peace by his counsel — sureties named, the countess and the abbot among them. Sworn first, Judge. Absolved after."
>
> **Gregory** (stern): "A confessor may bind a penance to an absolution, Advocate. The terms were the penance."
>
> **Historia** (formal): "The court has weighed that answer and finds it has force; the record will carry it in the pope's own words. Accepted, and entered: the absolution was a priest's act, and nothing before this court proves it feigned. Entered beside it: the priest took sworn, witnessed, guaranteed terms before he loosed the bond — terms concerning assemblies and judgments, not fasts and psalms. The gate did not keep the world out, Holiness. It admitted the world on conditions."

**Partial exchange (resolution):**

> **Advocate:** "The princes' resolution again, Judge — the pope was invited to preside at Augsburg. His Holiness was not a bystander to the politics. He was its appointed judge, already on the road."
>
> **Gregory** (calm): "A judge summoned is not a judge corrupted, Advocate."
>
> **Historia** (thoughtful): "True, Holiness, and the court will not confuse the two. Accepted, in part: the pope stood inside the political frame — invited, expected, en route. What passed at the gate itself, the resolution cannot see. Entered, in a smaller hand."

**Failure exchanges (brisk).** Judge's question for all G1 misses:

> **Historia:** "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Excommunication | "The decree is the bond, Advocate. The pope's claim is about the loosing of it. You have brought the lock to a question about the key." | **Gregory** (calm): "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there." |
| Gregory's letter | "Close — the pope's letter walks to the gate and through it. But on the question of thresholds, it recounts and reserves; it does not swear. Something at that gate was sworn. Find it." | **Gregory** (calm): "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there." |
| Hugh's deposition | "The abbot saw tears, wool, and three cold days. He attests to no terms and no thresholds. Match the evidence to the claim." | **Gregory** (calm): "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there." |
| Forchheim dispatch | "March again, Advocate. The pope's claim is about January. Keep the order of events, or the events will not keep you." | **Otto** (stern): "The Chancellery is now paying the court's fees on both sides of this case, Advocate. Aim." |
| Chronicle | "The chronicle agrees with the pope's claim — which is why the papal party filed it. Agreement is not proof. You should know the difference by now." | **Gregory** (calm): "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there." |

### 5e. Gregory, Statement 2 — "There was no doubt in me"

Reacts to the loss of G1: conditions entered, so he fortifies the interior — the mind behind the gate was single and untroubled.

**Misconception tag (data only):** `gregory-cold-calculator`

> **Gregory** (stern): "Conditions, then — the record may keep its conditions. But hear what it will not shake: I did not waver. The Church acted with one mind at that gate, her judgment untroubled, her course clear. There was no doubt in me, Advocate. There was only the office."

**Press exchange (4 lines):**

> **Advocate:** "Untroubled, Holiness. For all three days?"
>
> **Gregory** (stern): "The office does not tremble because the man is cold."
>
> **Advocate:** "And the men around you — your companions, your host?"
>
> **Gregory** (calm): "Good souls. They saw a weeping king, and they wept. The judgment was not theirs to carry, so they could afford tears. I could not."

**Contradiction G2:**
- **Accepted:** `ep3-ev-gregory-letter`
- **Partial:** `ep3-ev-hugh`
- **Wrong:** `ep3-ev-resolution`, `ep3-ev-excommunication`, `ep3-ev-oath`, `ep3-ev-rudolf`, `ep3-ev-chronicle`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +2
- **partialScoreDelta:** historicalClarity +1, sourceUse +1
- **missPenalty:** −1 sourceUse

**Success exchange (Gregory's letter):**

> **Advocate:** "His Holiness's own letter, Judge — written to the German princes within days. All who were present, it says, pleaded for the king with tears, and wondered at the unaccustomed hardness of our heart. Some cried out that this was not a pontiff's gravity but a tyrant's cruelty. Three days, Judge — while his own companions accused him to his face. And he records every word of it himself."
>
> **Gregory** (quiet): "...I wrote it because it was true. I will not unwrite it here."
>
> **Historia** (formal): "No, Holiness, and the court honors a pen that would not flatter its own hand. Accepted, and entered: the pope hesitated three days while his companions wept and called him cruel — and the hesitation is entered as gravity, not weakness. A schemer does not agonize; the record will show that this man did. Entered beside it, from the petition: when at last he acted, he acted wholly, and never took it back."

**Partial exchange (Hugh's deposition):**

> **Advocate:** "The abbot's deposition, Judge — he stood beside the pope those three days. Counsel taken and taken again, he swears. A man weighing, not a man decided."
>
> **Gregory** (calm): "Hugh loves me, Advocate. Loving witnesses see struggle in stillness."
>
> **Historia** (thoughtful): "The pope names the difficulty precisely. Accepted, in part: an eyewitness attests to visible deliberation — an eyewitness who loves both parties, which the court weighs without discarding. What passed within, only the pope's own words could say. Entered, in a smaller hand."

**Failure exchanges (sharp).** Judge's question for all G2 misses:

> **Historia:** "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Resolution | "Entered, argued, and about princes. The pope's claim is about the mind behind the gate. Sharply now, Advocate." | **Gregory** (stern): "I have been accused of many things, Advocate — never yet of ease. Continue." |
| Excommunication | "The decree shows the bond was laid. The claim is about the loosing — and the three days before it. Read the claim." | **Gregory** (stern): "I have been accused of many things, Advocate — never yet of ease. Continue." |
| Oath | "The oath is entered against another statement. Terms prove conditions, not composure. You are re-arguing a finding." | **Gregory** (stern): "I have been accused of many things, Advocate — never yet of ease. Continue." |
| Forchheim dispatch | "March. Again. The court is beginning to suspect you own a single dispatch." | **Otto** (stern): "It is a good dispatch, Advocate. It is not a universal one." |
| Chronicle | "The chronicle gives the pope marble serenity, because marble sells. This court prefers testimony with a pulse." | **Gregory** (stern): "I have been accused of many things, Advocate — never yet of ease. Continue." |

### 5f. Gregory, Statement 3 — "My part in this story is finished"

Reacts to the loss of G2: his agonizing is entered, so he claims the clean exit — the soul's case closed rightly, and everything after belongs to other men.

**Misconception tag (data only):** `canossa-ends-the-story`

> **Gregory** (calm): "Then let the record say it plainly. I restored a penitent, and my part in the quarrel was finished. What princes did afterward with crowns is their sin or their right — I made no king, and I unmade none. The story, for me, ends at the gate."

**Press exchange (6 lines):**

> **Advocate:** "Ends, Holiness. Rome heard nothing further?"
>
> **Gregory** (calm): "Rome hears everything. Hearing is not doing."
>
> **Advocate:** "And when the princes acted — Rome said?"
>
> **Gregory** (stern): "Rome said what a careful judge says while men are still shouting. Rome reserved judgment."
>
> **Advocate:** "Reserved it. As something still hers to give."
>
> **Gregory** (calm): "...As something still God's to give, through whatever instrument He has appointed. Yes."

*(De-narration check: the finding surfaces from the WITNESS — Gregory, in full sincerity, claims the judge's seat between two kings as God's appointment. The Advocate names no evidence; the player must still produce the document that proves where Rome stood in March.)*

**Contradiction G3:**
- **Accepted:** `ep3-ev-rudolf` *(second use as accepted evidence — the thesis in mechanical form; see punch list item 2)*
- **Partial:** `ep3-ev-gregory-letter`
- **Wrong:** `ep3-ev-resolution`, `ep3-ev-excommunication`, `ep3-ev-oath`, `ep3-ev-hugh`, `ep3-ev-chronicle`
- **scoreDelta (accepted):** historicalClarity +2, nuance +2, sourceUse +2
- **partialScoreDelta:** historicalClarity +1, nuance +1
- **missPenalty:** −1 sourceUse

**Success exchange (Forchheim dispatch):**

> **Advocate:** "Forchheim again, Judge — but read the witnesses this time. The pope's legates, present at the raising of a rival king. Rome in the hall. Rome not saying no. Rome reserving the question of two crowns to herself. His Holiness's part did not end at the gate. It grew."
>
> **Gregory** (stern): "I did not raise Rudolf. Let the record be exact."
>
> **Historia** (formal): "It will be, Holiness — exactness is the only mercy this court owns. Accepted, and entered: the pope neither made the anti-king nor blessed him. Entered beside it: when the princes made one, Rome stood in the hall and did not forbid it — and the question of the kingdom remained where the pope's own letter had placed it: open, and awaiting his judgment. The storm had not passed; it had changed quarter. Both petitions end their accounts at the gate, and the court now sees why. It is the last moment either side can call a victory."

**Partial exchange (Gregory's letter):**

> **Advocate:** "His Holiness's letter once more, Judge. The question of the kingdom, expressly deferred until a fuller hearing. His own pen kept his part open."
>
> **Gregory** (calm): "A reservation is a duty deferred, Advocate. It is not an ambition declared."
>
> **Historia** (thoughtful): "Both true, Holiness, and the court will carry both. Accepted, in part: by his own letter, the pope's part was not finished — he had reserved it. What became of the reservation, the letter cannot show; for that, the court would want what happened in March. Entered, in a smaller hand."

**Failure exchanges (sharp).** Judge's question for all G3 misses:

> **Historia:** "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"

| Presented | Historia's rebuke (line 1, stern) | Character beat (line 2) |
|---|---|---|
| Resolution | "The resolution died at the gate the pope opened — its tribunal never met. You are presenting a cancelled summons against a claim about what followed." | **Gregory** (calm): "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that." |
| Excommunication | "Lifted, Advocate — fourteen months ago in the world's time, and an hour ago in yours. The claim is about endings." | **Gregory** (calm): "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that." |
| Oath | "Close — the oath binds the king to a future judgment, which gestures at an unfinished part. But a gesture is not a hall in March with legates standing in it." | **Gregory** (calm): "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that." |
| Hugh's deposition | "The abbot left for Cluny when the gate closed. His deposition ends where the pope claims the story does — which is precisely why it cannot test the claim." | **Otto** (stern): "Last statement of the case, Advocate. Spend it like it is your last." |
| Chronicle | "No. Three witnesses, two patrons, and one judge have now told you what that document is worth. The record remembers who would not listen." | **Gregory** (calm): "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that." |

---

## 6. Failure cost — unchanged

Episode 2's values carry forward: −1 to one axis per wrong presentation (axes as listed per contradiction in §5), floor 0, partials cost nothing and never count toward the strong/weak threshold. `maxMissesForStrong: 3` across the whole episode (both testimony scenes). Design intent unchanged: the penalty makes the Present button consequential; the closing does the real work; a maximally clumsy run still ends recognizably above the floor. With five contradictions, total penalty exposure is naturally higher than Episode 2's — that IS the promised escalation ("the snow will not forgive"); do not also raise per-miss values.

---

## 7. Reflection and teacher note

### 7a. Reflection takeaways (Content — FINAL COPY, plain text)

- Canossa was both at once: a real absolution and real politics. Henry's grief and his deadline traveled the same road; Gregory's mercy and his terms passed through the same gate. The honest record refuses to choose between them, because the men themselves could not.
- No document can see inside a heart. Motive has to be inferred from what was done — what was sworn, when, and before whom. The dramatic chronicle asserted motives; the oath, the letters, and the dispatches proved acts. Trust the documents that know their own limits.
- Canossa ended nothing except an excommunication. Less than seven weeks later the princes raised a rival king with Rome's legates watching in silence. Both sides' stories stop at the gate — because the gate is the last scene that flatters either of them.

### 7b. Teacher note (Content — FINAL COPY; no internal tag names in prose)

> This episode assesses whether the student can hold a both-and finding under pressure from two directions at once. The five contradictions target, in plain terms: the belief that Henry's crossing was purely penitential; the belief that Canossa settled the conflict; the belief that Gregory stood above politics; the belief that Gregory was a cold calculator — the correction shows him agonizing, and the proof is his own letter; and the belief that either side's story truly ends at the gate. The strongest sign of understanding is the student's handling of Gregory's testimony: every correction should make him larger, not smaller — a reformer who saw the politics and chose the sacrament anyway. Abbot Hugh's deposition extends the earlier lesson about weighing partisan sources: his bias is affection for both men, and the court weighs his love without discarding his eyes. The Forchheim dispatch defeating both witnesses' final claims is the episode's thesis in mechanical form — no ending is the one thing both sides left out. Partial-credit entries mark places the student resolved a claim with a weaker document than the file contained; treat these as discussion openers, not errors. A good post-play discussion question is the second reflection point: how do historians infer motive when no source can see a heart? Pairs with the Investiture Controversy lectures and the Gregory VII and Henry IV handouts from the course.


### 7c. Misconception tags (data only — never rendered in prose)

| Contradiction | Tag |
|---|---|
| H1 | `henry-crossing-purely-penitential` |
| H2 | `canossa-closed-the-matter` |
| G1 | `gregory-above-politics` |
| G2 | `gregory-cold-calculator` |
| G3 | `canossa-ends-the-story` |

### 7d. Teacher source notes for historical corrections

The timing language uses "less than seven weeks" because Canossa ended on January 28, 1077, and the princes elected Rudolf at Forchheim on March 15, 1077. See [Deutsche Biographie's Rudolf von Rheinfelden entry](https://www.deutsche-biographie.de/sfz56239.html), which records the March 15 election in the presence of papal legates. The age language describes Hugh of Cluny as being in his early fifties at Canossa; the [Catholic Encyclopedia entry on St. Hugh the Great](https://www.newadvent.org/cathen/07524a.htm) places him at age twenty-five in 1049 and records his journey to Canossa after 1076, supporting that correction.

---

## 8. Appendix — engine punch list

Nothing new to build; three things to verify (V) and one batch to produce (A):

1. **(V) Miss count across chained testimony scenes.** The strong/weak branch lives on Gregory's testimony scene with `maxMissesForStrong: 3`, but the count must aggregate wrong presentations from BOTH testimony scenes. The Episode 1 derivation counted per-episode feedback records, which should already do this — verify, don't assume.
2. **(V) Re-accepted evidence.** `ep3-ev-rudolf` is the accepted answer for two contradictions (H2 and G3). No prior episode reused an accepted item as accepted again; verify the reducer and the evidence-deck UI (used/spent markers, if any) permit it cleanly.
3. **(A) Art batch (new art is cheap this cycle — design intent below):**
   - Gatehouse background: the gate from outside, snow against it, wall above — Henry's vantage point.
   - Great hall background: Tuscan castle hall, long hearth, maps, a woman's seat at the head of the table.
   - Pickups: the Oath (sealed, two sureties' seals visible), the Pope's Letter (papal letter dressing), Hugh's deposition (sealed scroll, generic acceptable), the Chronicle leaf (ornate, illuminated — deliberately more beautiful than any honest document in the deck).
   - Character sheets: verify Gregory's expression range covers calm / stern / quiet; verify Matilda and Hugh sheets have the expressions used in §2d (dry, amused, formal / warm, gentle, firm); optional penitent variant for young Henry (wool, bare feet) for the closing or entrance beats — nice-to-have, not required by any line above.
4. **(V) Five-contradiction score maxima.** Derived maxima (shipped) should handle the larger totals automatically; verify the meter renders sensibly with the bigger denominators.

---

## 9. Build order recommendation

1. **Verification pass:** punch list items 1, 2, 4 — all three are cheap to check and expensive to discover late.
2. **Testimony (§5):** the spine; five statements across two chained scenes plus the entrance bridge. Landing it first locks the trial-wide temperature arc.
3. **Opening and closings (§1):** the double-tally strong closing should be written into data only after §5 is final, so its callbacks quote real entered findings.
4. **Rooms, interviews, evidence, sources (§2, §4):** pure data; can run in parallel with 3. The two interviews reuse the shipped NPC pattern exactly.
5. **Art batch (punch list 3):** backgrounds first (they block room layout tuning), pickups second, expression verification alongside.
6. **Playtest, then tune:** threshold feel at `maxMissesForStrong: 3` and the G1 nuance-axis penalty — if the double-Whig-trap misses cluster there in playtest, that penalty is working as designed; if students feel randomly punished, move it to historicalClarity.

Each step leaves the game shippable.

---

## 10. Addendum — implementation gap-fill (Claude Code, reviewed by Rachel)

Engine verifications from §8: items 1, 2, and 4 PASS by inspection — the miss threshold counts per-episode (aggregates across chained testimony scenes), accepted evidence has no spent state (the dispatch can win twice), and maxima derive automatically (Episode 3 computes historicalClarity 10, nuance 9, sourceUse 7 + 7 source reads = 14). All quoted text below is FINAL COPY.

### 10a. Frame vocabulary (the one engine touch)

`CharacterFrameId` gains: `quiet, calm, warm, gentle, firm`. Aliases in sharedFrames for all sheets: calm→neutral, quiet→humbled, warm→thoughtful, gentle→humbled, firm→stern. (Gregory's register is calm/stern/quiet; Hugh's is warm/gentle/firm — both render acceptably on existing cells; a Gregory expressive sheet is optional later via the shipped per-frame path override.)

### 10b. Room topology, intros, and transitions

Linear with backtracking: opening → **gatehouse** ⇄ **great hall** ⇄ **courtyard**. Exit labels: "Go to the Great Hall" / "Go to the Gatehouse" / "Go to the Courtyard". `requiredEvidenceIds` (all rooms): all seven items. NPC rects follow the invariant (scene-square, bottom-anchored); exact x/width tuned against the new backgrounds at implementation.

Room `introduction` strings:
- **Gatehouse:** "The gate as the king saw it: snow to the knee, three rings of wall above, and no way in but waiting. Begin where he stood."
- **Great hall:** "The countess's hall, where the words traveled while the king stood still. Whatever was negotiable passed through this room."
- **Courtyard:** "Inside the walls at last: the chapel, the swept ground, and the end of the affair — or so both petitions say."

`incompleteFeedback` (all rooms): "The court needs the full file before testimony: the decree and the chronicle from the gatehouse; the princes' resolution and the countess's sworn copy from the hall; the pope's letter, the Forchheim dispatch, and the abbot's deposition from the courtyard."

Court-transition `completeFeedbackLines`:

> **Historia** (stern): "Seven exhibits, from a gate, a hall, and a courtyard — and no two of them saw the same three days. The court will hear the king first. Then, for the first time in its history, a pope."
>
> **Canon** (dry): "The king is mine, Advocate — my retainer, my half of the record. Test his account as though the Chancellor were watching. He will be."

Testimony scene strings:
- Henry's `openingPrompt`: "The king defends his petition. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record."
- Henry's `completeFeedback`: "The king's statements are answered. The court will hear the pope."
- Gregory's `openingPrompt`: "The pope answers for the papal party's account. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record."
- Gregory's `completeFeedback`: "Both petitions are answered. The court will enter its ruling."

Bridge scene `ep3-gregory-entrance` (§5c): background courtMemory, focusSpeakerOnly, placements Historia center (formal), Gregory left (calm), Otto right (thoughtful); `nextSceneId` → Gregory's testimony scene.

Scene chain: `ep3-opening-court` → `ep3-gatehouse` ⇄ `ep3-great-hall` ⇄ `ep3-courtyard`; investigation completion → `ep3-henry-testimony` → `ep3-gregory-entrance` → `ep3-gregory-testimony` → (performance branch, `maxMissesForStrong: 3`) → `ep3-closing-strong` / `ep3-closing-weak` → `ep3-reflection` → `ep3-complete`.

### 10c. Source document metadata

| Source | historicalDate | citation |
|---|---|---|
| `ep3-src-resolution` | "Tribur, October 1076" | "Prepared by the court's archivists from the resolution of the princes at Tribur." |
| `ep3-src-excommunication` | "Rome, Lent 1076" | "Prepared by the court's archivists from the sentence of the Lenten synod." |
| `ep3-src-oath` | "Canossa, January 1077" | "Prepared from the register of Pope Gregory the Seventh, with the sureties' subscriptions." |
| `ep3-src-gregory-letter` | "Canossa, January 1077" | "Prepared by the court's archivists from the letter of Pope Gregory to the German princes." |
| `ep3-src-hugh` | "Sworn this term" | "The deposition of Hugh, abbot of Cluny, sworn before the court and entered as an exhibit." |
| `ep3-src-rudolf` | "Forchheim, March 1077" | "Prepared from reports of the assembly of the princes at Forchheim." |
| `ep3-src-chronicle` | "Written far away, and later" | "Attached to the papal party's petition. Entered for comparison, not for proof." |

### 10d. Evidence plumbing

| Evidence | affiliation | assetId | Art |
|---|---|---|---|
| `ep3-ev-resolution` | archive | `augsburgNotice` | exists |
| `ep3-ev-excommunication` | papal | `excommunication` | exists |
| `ep3-ev-oath` | mixed | `canossaOath` | new (§8 item 3) |
| `ep3-ev-gregory-letter` | papal | `gregoryLetter` | new (§8 item 3) |
| `ep3-ev-hugh` | mixed | `hughDeposition` | new (§8 item 3; generic sealed scroll acceptable) |
| `ep3-ev-rudolf` | archive | `rudolfNotice` | exists |
| `ep3-ev-chronicle` | papal | `chronicleLeaf` | new (§8 item 3) |

### 10e. Reflection body, summary scene, episode entry

Reflection `body`: "Canossa is the hardest kind of history: an event where everyone told the truth and no one told all of it. The king's grief was real, and so was his deadline. The pope's mercy was real, and so were his terms. The court entered all of it — and entered what both petitions left out: less than seven weeks later, the princes raised a rival king; the war began anyway."

Summary scene: title "Episode 3 Complete"; body "You refused both half-stories of Canossa. The record now carries one account, longer than either petition wished: a true absolution, sought under a deadline, granted on terms, followed by a war." Teacher note per §7b.

Episode entry (`episodes.ts`): status "available"; startSceneId `ep3-opening-court`; description "Rival petitions ask the court to seal two accounts of the three days at Canossa — and it cannot seal both."; learningGoal "Explain how Canossa was both genuinely religious and genuinely political, and why it ended nothing."

---

*End of spec. Addendum reviewed; ready for the art and implementation handoffs.*

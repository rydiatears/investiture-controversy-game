import { episodeFourCalixtusStatements, episodeFourHenryVStatements } from "./testimony4";
import type { FeedbackLine, Scene } from "./types";

// Episode 4 scenes, excluding the settlement builder and ending scenes,
// which live in settlement4.ts (built with the engine batch).

const episodeFourRequiredEvidenceIds = [
  "ep4-ev-extorted",
  "ep4-ev-exchange",
  "ep4-ev-record",
  "ep4-ev-imperial-lines",
  "ep4-ev-papal-lines"
];

const episodeFourIncompleteFeedback =
  "The court needs the full file before the hearing: the two failed settlements of 1111 and the court's own register from the chamber; the two memoranda from the counsel in the antechamber.";

const episodeFourInvestigationCompleteFeedbackLines: FeedbackLine[] = [
  {
    id: "ep4-investigation-complete-judge-1",
    speakerId: "judge_historia",
    frameId: "stern",
    text:
      "Five documents, Advocate: two failures, two confessions of interest, and your own three findings. That is everything anyone knows about how this war ends. The envoys will speak now — press them, and mark what each will not say."
  },
  {
    id: "ep4-investigation-complete-otto-1",
    speakerId: "chancellor_otto",
    frameId: "dry",
    text:
      "And when the talking is done, the table is waiting. It has waited fifty years. It is patient, but it is not infinite."
  }
];

export const episodeFourScenes: Scene[] = [
  {
    id: "ep4-opening-court",
    episodeId: "episode-4",
    type: "dialogue",
    title: "The Entry That Ends the Record",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "chancellor_otto", position: "right", frameId: "formal" },
      { characterId: "magister_canon", position: "left", frameId: "formal" }
    ],
    lines: [
      {
        id: "ep4-open-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text: "No petition today, Advocate. The court has waited fifty years for one, and it now understands that none is coming."
      },
      {
        id: "ep4-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "None can come. The side that proposes peace admits its claim was never winnable. My king will not say the first word. Neither will Rome."
      },
      {
        id: "ep4-open-3",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "So two old men sit in an antechamber, counsel to envoys who are forbidden to speak first, in a war that has outlived every man who started it."
      },
      {
        id: "ep4-open-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record of this controversy is complete except for its ending, and a record that ends in a contradiction cannot be sealed — it teaches nothing, and teaching is the only thing this court is for. The court therefore appoints its own instrument. Advocate: your client, as it has always been, is the record. This time you will not test an account of the past. You will draft the entry that ends it."
      },
      {
        id: "ep4-open-5",
        speakerId: "junior_advocate",
        text: "On whose authority?"
      },
      {
        id: "ep4-open-6",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "On the record's. Three findings stand entered and sealed — you argued them yourself. Build with them. The envoys of the king and of the pope will answer questions; their counsel wait in the antechamber; the failures of other drafters are preserved for study. Read everything. This court has never sealed a guess, and it will not end on one."
      },
      {
        id: "ep4-open-7",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "I ask one thing, Advocate. When it is done, I must be able to stand before the king and call it no surrender. Draft me that."
      },
      {
        id: "ep4-open-8",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        text:
          "And I before the pope, the same. If we can both say it, you will have done what fifty years could not."
      }
    ],
    nextSceneId: "ep4-settlement-chamber"
  },
  {
    id: "ep4-settlement-chamber",
    episodeId: "episode-4",
    type: "investigation",
    title: "The Settlement Chamber at Worms",
    backgroundId: "wormsSettlement",
    introduction:
      "The table where it must end: fifty years of dead drafts in a chest, two chairs at the same height, and room for one more attempt.",
    requiredEvidenceIds: episodeFourRequiredEvidenceIds,
    incompleteFeedback: episodeFourIncompleteFeedback,
    completeFeedbackLines: episodeFourInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep4-exit-chamber-to-antechamber",
        label: "Go to the Antechamber",
        targetSceneId: "ep4-antechamber",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep4-hotspot-extorted",
        label: "A charter under glass",
        rect: { xPct: 60.35, yPct: 57, widthPct: 12.94, heightPct: 12 },
        evidenceId: "ep4-ev-extorted",
        description: "The imperial-maximal settlement of 1111 — and how it was obtained.",
        collectFeedback:
          "Evidence added: the Privilege of 1111. The parchment is flawless. Ask how the signature was got."
      },
      {
        id: "ep4-hotspot-exchange",
        label: "A withdrawn proposal, filed",
        rect: { xPct: 28.43, yPct: 61, widthPct: 12.08, heightPct: 12 },
        evidenceId: "ep4-ev-exchange",
        description: "Paschal's radical exchange of 1111 — read aloud once, withdrawn before sunset.",
        collectFeedback:
          "Evidence added: the Proposal of the Exchange. The most spiritual clause ever drafted, and the margins are furious."
      },
      {
        id: "ep4-hotspot-register",
        label: "The court's own register",
        rect: { xPct: 41.37, yPct: 56, widthPct: 12.08, heightPct: 12 },
        evidenceId: "ep4-ev-record",
        description: "The sealed findings of three cases — the ground this draft must be built on.",
        collectFeedback:
          "Evidence added: the Sealed Findings of the Court. Three cases, three findings, one hand — yours."
      },
      {
        id: "ep4-hotspot-two-chairs",
        label: "Two chairs",
        rect: { xPct: 21.53, yPct: 34, widthPct: 12.08, heightPct: 28 },
        description:
          "Two chairs at the head of the table, carved to exactly the same height. Someone measured. Fifty years of war, and the first thing the carpenters were told was that neither man may sit higher.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-long-table",
        label: "The long table",
        rect: { xPct: 32.74, yPct: 74, widthPct: 34.51, heightPct: 14 },
        description:
          "Scarred oak, older than the quarrel. Treaties are drafted at tables like this because a table is the one piece of furniture where men face each other as equals and are still too far apart to reach.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-window",
        label: "The window over Worms",
        rect: { xPct: 53.45, yPct: 4, widthPct: 10.35, heightPct: 32 },
        description:
          "The same city where twenty-six bishops signed a renunciation, fifty years ago. Worms keeps being where this quarrel does its paperwork. Cities get reputations the way men do.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-draft-chest",
        label: "A chest of drafts",
        rect: { xPct: 32.74, yPct: 45, widthPct: 11.22, heightPct: 10 },
        description:
          "Half a century of attempted settlements, folded and filed. None of them is stupid. Every one of them is dead. Whatever killed each draft is the real syllabus of this room.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep4-hearing-henry"
  },
  {
    id: "ep4-antechamber",
    episodeId: "episode-4",
    type: "investigation",
    title: "The Envoys' Antechamber",
    backgroundId: "envoysAntechamber",
    introduction:
      "The counsel of both sides wait here — forty years of opposition, one shared fire, and nothing left to hide.",
    requiredEvidenceIds: episodeFourRequiredEvidenceIds,
    incompleteFeedback: episodeFourIncompleteFeedback,
    completeFeedbackLines: episodeFourInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep4-exit-antechamber-to-chamber",
        label: "Go to the Settlement Chamber",
        targetSceneId: "ep4-settlement-chamber",
        position: "bottomLeft"
      }
    ],
    hotspots: [
      {
        id: "ep4-hotspot-benches",
        label: "The facing benches",
        rect: { xPct: 9.45, yPct: 44, widthPct: 13.81, heightPct: 16 },
        description:
          "Two benches, set facing, close enough to talk and far enough to deny it. The counsel of both sides have waited here through every failed draft. The benches are the most experienced negotiators in the building.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-shared-fire",
        label: "The shared fire",
        rect: { xPct: 38.78, yPct: 45, widthPct: 9.49, heightPct: 18 },
        description:
          "One hearth for both benches — the room is too small for two. Whoever laid out this antechamber understood something about peace that the treaties kept missing.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-dispatch-pouches",
        label: "The dispatch pouches",
        // Starts below the Call Court button (bottom edge ~20.5% of the
        // frame); a taller rect intercepts the button's lower strip.
        rect: { xPct: 81.93, yPct: 22, widthPct: 6.9, heightPct: 13 },
        description:
          "Imperial leather on one peg, papal red on the other. Both worn at the same corners, from the same journeys, over the same passes. The couriers have been sharing inns for decades.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-chess",
        label: "A game of chess, abandoned",
        rect: { xPct: 35.33, yPct: 64, widthPct: 13.81, heightPct: 13 },
        description:
          "Mid-game, dust on the pieces, neither king in check. Someone will insist the players were an imperial clerk and a papal one. Nobody remembers whose move it was, which may be why it survived.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-otto",
        label: "Chancellor Otto",
        // NPC rects: pixel-square, bottom-anchored, declared last.
        rect: { xPct: 13.76, yPct: 66.27, widthPct: 18.98, heightPct: 33.73 },
        characterId: "chancellor_otto",
        dialogueSceneId: "ep4-otto-interview",
        description: "The imperial counsel, with nothing left to hide.",
        collectFeedback: ""
      },
      {
        id: "ep4-hotspot-canon",
        label: "Magister Canon",
        rect: { xPct: 67.26, yPct: 66.27, widthPct: 18.98, heightPct: 33.73 },
        characterId: "magister_canon",
        dialogueSceneId: "ep4-canon-interview",
        description: "The papal counsel, drafting as carefully as he argues.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep4-hearing-henry"
  },
  {
    id: "ep4-otto-interview",
    episodeId: "episode-4",
    type: "dialogue",
    title: "The Imperial Counsel",
    backgroundId: "envoysAntechamber",
    focusSpeakerOnly: true,
    characterPlacements: [{ characterId: "chancellor_otto", position: "center", frameId: "formal" }],
    lines: [
      {
        id: "ep4-otto-int-1",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text: "The last interview, Advocate. I find I have nothing left to hide, which is a strange feeling for a chancellor."
      },
      {
        id: "ep4-otto-int-2",
        speakerId: "junior_advocate",
        text: "Then tell me plainly: what can the crown not lose?"
      },
      {
        id: "ep4-otto-int-3",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "Not the ring. Not the staff. Hear me say it in a room with a door, because the king cannot say it anywhere: the symbols were never the treasure. What the crown cannot lose is what stands behind them — the service of the bishops' lands, the counsel of the bishops, and the sure knowledge that a man holding a third of the kingdom is bound to the kingdom."
      },
      {
        id: "ep4-otto-int-4",
        speakerId: "junior_advocate",
        text: "And if a draft protects the bond but surrenders the ceremony?"
      },
      {
        id: "ep4-otto-int-5",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        grantsEvidenceId: "ep4-ev-imperial-lines",
        text:
          "Then I have a long night's work with the king, and a case I believe I can make. I have put it in writing for the court — what we must keep, what we can grieve and survive. Do not quote it to my side. Build with it."
      },
      {
        id: "ep4-otto-int-6",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text:
          "One more thing. The pope's people have a memorandum too — Canon drafts as carefully as he argues. Read both before you touch that table. The last five drafts died of reading only one."
      }
    ],
    nextSceneId: "ep4-antechamber"
  },
  {
    id: "ep4-canon-interview",
    episodeId: "episode-4",
    type: "dialogue",
    title: "The Papal Counsel",
    backgroundId: "envoysAntechamber",
    focusSpeakerOnly: true,
    characterPlacements: [{ characterId: "magister_canon", position: "center", frameId: "formal" }],
    lines: [
      {
        id: "ep4-canon-int-1",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "Otto sent you to me. Forty years of opposition, and we have ended as each other's clerks. There is a sermon in that; I decline to give it."
      },
      {
        id: "ep4-canon-int-2",
        speakerId: "junior_advocate",
        text: "Then give me the Church's floor instead. What can Rome not lose?"
      },
      {
        id: "ep4-canon-int-3",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "Free election. Free consecration. And no lay hand — none, ever again — on the ring or the staff. Those three are the reform, Advocate. Everything else Gregory's heirs have fought about is furniture."
      },
      {
        id: "ep4-canon-int-4",
        speakerId: "junior_advocate",
        text: "Everything else? The lands? The king standing in the room?"
      },
      {
        id: "ep4-canon-int-5",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        grantsEvidenceId: "ep4-ev-papal-lines",
        text:
          "The lands were never the sacrament — a truth Rome has known longer than it has said. And a king present at an election is a king watching, not a king choosing, provided the draft keeps those two things distinct. Whether it can is the whole art. I have sworn a memorandum for the court: the claims that are the treasure, and the claims that are only the box it came in."
      },
      {
        id: "ep4-canon-int-6",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "Read the failures of 1111 before you draft, Advocate. One of them was my side's idea. I would rather you learn from it than repeat it — the first is considerably cheaper."
      }
    ],
    nextSceneId: "ep4-antechamber"
  },
  {
    id: "ep4-hearing-henry",
    episodeId: "episode-4",
    type: "testimony",
    title: "The Hearing: The Crown's Position",
    backgroundId: "wormsSettlement",
    witnessId: "henry_v",
    openingPrompt:
      "The imperial envoy states the crown's position. There is nothing to break here — press for what stands beneath the words.",
    statements: episodeFourHenryVStatements,
    contradictions: [],
    completeFeedback: "The crown's position is heard. The court calls the pope's envoy.",
    nextSceneId: "ep4-hearing-calixtus"
  },
  {
    id: "ep4-hearing-calixtus",
    episodeId: "episode-4",
    type: "testimony",
    title: "The Hearing: The Church's Position",
    backgroundId: "wormsSettlement",
    witnessId: "calixtus_ii",
    openingPrompt:
      "The papal envoy states the Church's position. Press for what stands beneath the words.",
    statements: episodeFourCalixtusStatements,
    contradictions: [],
    completeFeedback: "Both positions are heard. The table is ready, Advocate.",
    nextSceneId: "ep4-builder"
  },
  {
    id: "ep4-reflection",
    episodeId: "episode-4",
    type: "reflection",
    title: "Reflection: The True Seam",
    body:
      "The Concordat of Worms did what fifty years of war could not, because it finally agreed with the record: the bishop's office stood in both worlds, and no draft that pretended otherwise could hold. The peace divided the office along its true seam — and was sealed as two free gifts, so that neither side ever had to say it lost.",
    keyTakeaways: [
      "The Concordat worked because it accepted what the whole record proved: the bishop's office stood in both worlds, and the peace divided the office along that seam — spiritual signs from spiritual hands, lands and duties from the crown, one man standing in both.",
      "Neither side won, and that is why both sides could live. A settlement either side could call victory would have restarted the war. Sealing the peace as two free grants — each side giving, neither side asking — let both keep their dignity, which turned out to be a working part of the treaty, not a decoration on it.",
      "Compromise is not the absence of principle. Rome never yielded the ring; the crown never yielded its bond with the men who held its lands. The negotiators' art was telling which claims were the treasure and which were only the box it came in."
    ],
    nextSceneId: "ep4-complete"
  },
  {
    id: "ep4-complete",
    episodeId: "episode-4",
    type: "summary",
    title: "The Record Is Complete",
    body:
      "Your sealed draft is entered with the court's findings beside it. Read each clause below to see where it follows the record, where it leaves a seam, and where it overreaches.",
    teacherNote:
      "This finale assesses whether the student can apply the series' three findings rather than merely recall them: the dual office, the reality of both sides' claims, and the impossibility of simple victory. The wrong clauses are not hypotheticals — the imperial-maximal and papal-maximal settlements were both genuinely attempted in 1111, and the refusal feedback cites what actually happened to each. The hardest choice by design is the German exception: the historically correct clause looks like a concession to the crown, and a student who has concluded that the Church was simply right will balk exactly there — that hesitation is the teaching moment, and a good post-play discussion opener is which clause was hardest to commit and why. The two clauses accepted at partial credit are defensible drafting errors, not moral ones; treat a sealed partial as a discussion opener about why vague treaty language fails. A student who reaches a failure ending has still met the episode's richest content — the refusal exchanges and the ending's named consequences — and the endings are written so that replaying to reach the Concordat is a natural next step rather than a punishment lap. Pairs with the course's Investiture Controversy materials; the settlement's actual text is short and rewarding to read side by side with the student's own sealed draft."
  }
];

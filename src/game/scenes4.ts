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
      "Five documents, Advocate. Two failures, two confessions of interest and three findings under our seal. Now the emperor and the pope will speak. Press them, and mark what each will not say."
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
        text: "Worms again, Advocate. September 1122. Forty-six years have passed since the bishops sent their letter. Where is the draft of the peace?"
      },
      {
        id: "ep4-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "In how many pieces would you like it, Judge? We have a chest full of drafts. Ask Canon what became of the men who began this quarrel."
      },
      {
        id: "ep4-open-3",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "Henry IV backed a rival to Gregory, the antipope Clement III, who crowned him emperor in Rome in 1084. Gregory died in exile at Salerno the next year. Henry died in 1106. And here we sit, Otto, two old men still arguing their case."
      },
      {
        id: "ep4-open-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Then let us put that chest to use. Advocate, examine the bargains that failed. Hear what the emperor and the pope ask today. Then draft a peace that could survive the men who sign it."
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
          "On the court’s. We call Emperor Henry V, son of Henry IV, and Pope Calixtus II. You may question them both here, whatever distance lay between them in life. Their counsel wait in the antechamber. Read the two failed bargains of 1111 before you offer a third."
      },
      {
        id: "ep4-open-7",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "Remember Anselm’s bridge, Advocate. The emperor must know who has the right to collect the toll and who has the duty to keep that bridge standing."
      },
      {
        id: "ep4-open-8",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        text:
          "And if the emperor takes an unjust toll himself, Anselm must be free to tell him so. Put that freedom into your draft."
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
        description: "The April 1111 concession Henry won from a captive pope.",
        collectFeedback:
          "Evidence added: the Privilege of 1111. The parchment is flawless. Ask how the signature was got."
      },
      {
        id: "ep4-hotspot-exchange",
        label: "A withdrawn proposal, filed",
        rect: { xPct: 28.43, yPct: 61, widthPct: 12.08, heightPct: 12 },
        evidenceId: "ep4-ev-exchange",
        description: "Paschal’s proposal of February 1111, abandoned amid protests.",
        collectFeedback:
          "Evidence added. The Proposal of the Exchange. Read what Paschal hoped to free bishops to do, then look at the margins."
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
          "Forty-six years ago the bishops sent their letter from this city. Worms keeps being where this quarrel does its paperwork. Cities get reputations the way men do.",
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
    title: "The Counsel’s Antechamber",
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
          "A court on the road needs a roof. A town needs a judge. If the emperor grants a church the right to hold a court or take a toll, he must know who will answer for it."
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
          "Then I have a long night’s work ahead of me, and a case I believe I can make. I have written down which duties must survive if the king gives up the ring and staff. Read it before you draft."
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
        text: "Then tell me what the Church must be free to do."
      },
      {
        id: "ep4-canon-int-3",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "Choose a shepherd according to her law. Consecrate him freely. And let no emperor hand him ring and staff as if Christ had entrusted the flock to the emperor."
      },
      {
        id: "ep4-canon-int-4",
        speakerId: "junior_advocate",
        text: "Could the emperor witness an election? Could he still grant lands?"
      },
      {
        id: "ep4-canon-int-5",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        grantsEvidenceId: "ep4-ev-papal-lines",
        text:
          "Yes. He might even help the better claim in a disputed election, guided by the bishops of the province. But if he can simply name his man, what remains of the election? I have set my answer down for you."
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
      "Press Henry V to learn which duties he needs to protect and why he fears losing the ring and staff.",
    statements: episodeFourHenryVStatements,
    contradictions: [],
    completeFeedback: "The crown’s position is heard. The court calls Pope Calixtus II.",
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
      "Press Calixtus II to learn how he would protect the Church’s freedom and what part the emperor could still play.",
    statements: episodeFourCalixtusStatements,
    contradictions: [],
    completeFeedback: "Both witnesses heard. Check the five exhibits before you draft.",
    nextSceneId: "ep4-builder"
  },
  {
    id: "ep4-reflection",
    episodeId: "episode-4",
    type: "reflection",
    title: "What Happened at Worms",
    references: [
      { label: "Read both grants of the Concordat of Worms, 1122", url: "https://avalon.law.yale.edu/medieval/inv16.asp" },
      { label: "Appointments today • Code of Canon Law, canon 377 §1", url: "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann368-430_en.html" }
    ],
    body:
      "On 23 September 1122 Henry V and Calixtus II made peace in two grants. Henry opened his by invoking the love of God and the healing of his own soul. Compare the promises below with your draft.",
    keyTakeaways: [
      "Henry renounced investiture with ring and staff and guaranteed canonical election and free consecration. Calixtus allowed the emperor to grant the regalia by the scepter and receive the service due for them.",
      "In the German kingdom the emperor could attend elections, which were to be free of simony and violence. In a dispute he could help the side with the better claim, guided by the archbishop and the other bishops of the province.",
      "The German grant speaks of the bishop-elect receiving the regalia. In Italy and Burgundy the consecrated bishop had up to six months to receive them. Why might the order matter to a ruler?",
      "A note for readers of the translation below. Where it says “lance,” the Latin reads per sceptrum, meaning “by the scepter.”"
    ],
    nextSceneId: "ep4-complete"
  },
  {
    id: "ep4-complete",
    episodeId: "episode-4",
    type: "summary",
    title: "The Record Is Complete",
    body:
      "The court has sealed your draft. Read the findings on each clause and compare your choices with the promises made in 1122.",
    teacherNote:
      "What could the emperor do in a disputed election? What could he no longer do with the ring and staff? The Church’s procedures can change. Today the pope freely appoints bishops or confirms those lawfully elected (canon 377 §1). The game models the terms at Worms. The grants also cover peace and restitution. Two alternatives draw on 1111. Other alternatives and their outcomes are imagined."
  }
];

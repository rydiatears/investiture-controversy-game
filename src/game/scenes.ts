import { episodeOneContradictions, episodeOneTestimonyStatements } from "./testimony";
import { episodeTwoScenes } from "./scenes2";
import { episodeThreeScenes } from "./scenes3";
import { episodeFourScenes } from "./scenes4";
import { episodeFourSettlementScenes } from "./settlement4";
import type { FeedbackLine, Scene } from "./types";

const episodeOneRequiredEvidenceIds = [
  "ep1-ring-staff",
  "ep1-oath-fealty",
  "ep1-bishopric-lands",
  "ep1-royal-service-ledger"
];

const episodeOneInvestigationCompleteFeedbackLines: FeedbackLine[] = [
  {
    id: "ep1-investigation-complete-judge-1",
    speakerId: "judge_historia",
    text:
      "Willow Mill, west of the river. Six sacks to the royal household. The clerk has restored both names in the ledger. Now tell me, Advocate, did the bishop owe the king that flour?"
  },
  {
    id: "ep1-investigation-complete-otto-1",
    speakerId: "chancellor_otto",
    text:
      "A gift and a debt look much the same on a cart. You’ll need the terms of service. Read the exhibits before presenting them, and ask the bishop what he remembers."
  }
];

const episodeOneScenes: Scene[] = [
  {
    id: "ep1-opening-court",
    episodeId: "episode-1",
    type: "dialogue",
    title: "Court of Historical Memory",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "chancellor_otto", position: "right", frameId: "confident" }
    ],
    lines: [
      {
        id: "ep1-open-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "This court does not try men. It tries accounts. Today it rules on what the record will say about the investiture of bishops — and what this record says, every chronicle and schoolroom will repeat."
      },
      {
        id: "ep1-open-context",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "An eleventh-century king places a ring on a bishop’s finger and a pastoral staff in his hand. This is royal investiture. If you stood in that chapel, whose gift would you think it was to make a man a shepherd of souls?"
      },
      {
        id: "ep1-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "That question will divide popes and kings in the Investiture Controversy. We’ve imagined a bishop, Anselm, to bring the case before you. He says the king was simply doing him an honor."
      },
      {
        id: "ep1-open-3",
        speakerId: "junior_advocate",
        text: "And if the court grants the petition?"
      },
      {
        id: "ep1-open-4",
        speakerId: "chancellor_otto",
        frameId: "confident",
        text:
          "Then the next clerk who copies this record will wonder why the king bothered to come. I have retained you to find out what the bishop has left out."
      },
      {
        id: "ep1-open-5",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "One thing we can settle now. When bishops lay hands on a man and pray over him at his consecration, it is Christ who makes him a shepherd of His Church. No king can give that grace."
      },
      {
        id: "ep1-open-6",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "Agreed, Judge. Yet the king rode three days to be there. I should like the record to say what business brought him."
      },
      {
        id: "ep1-open-7",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "Then bring evidence. The record keeps what is proven — not what is argued loudly. Advocate, the investiture chapel has been preserved for examination. Begin there."
      }
    ],
    nextSceneId: "ep1-royal-chapel-investigation"
  },
  {
    id: "ep1-royal-chapel-investigation",
    episodeId: "episode-1",
    type: "investigation",
    title: "Royal Chapel Investigation",
    backgroundId: "royalChapel",
    introduction:
      "Examine the chapel for evidence. You can also speak with the widow kneeling beside the aisle.",
    requiredEvidenceIds: episodeOneRequiredEvidenceIds,
    incompleteFeedback:
      "The court needs two items from the chapel — ring and staff, and the oath of fealty — plus two from the chancery: the map of bishopric lands and the royal service ledger.",
    completeFeedbackLines: episodeOneInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep1-exit-left-to-chancery",
        label: "Go to the Chancery",
        targetSceneId: "ep1-royal-chancery-antechamber",
        position: "bottomLeft"
      }
    ],
    hotspots: [
      {
        id: "ep1-hotspot-ring-staff",
        label: "Ring and Staff",
        rect: { xPct: 15.49, yPct: 52, widthPct: 17.26, heightPct: 22 },
        evidenceId: "ep1-ring-staff",
        description:
          "Symbols given in a bishop's investiture ceremony.",
        collectFeedback:
          "Evidence added: Ring and Staff. The symbols are spiritual, but the question is who had authority to bestow them."
      },
      {
        id: "ep1-hotspot-oath",
        label: "Oath of Fealty",
        rect: { xPct: 56.9, yPct: 60, widthPct: 13.81, heightPct: 24 },
        evidenceId: "ep1-oath-fealty",
        description:
          "A promise of loyalty and service tied to office and land.",
        collectFeedback:
          "Evidence added: Oath of Fealty. This points toward obligations, not ceremony alone."
      },
      {
        id: "ep1-hotspot-altar-cloth",
        label: "The altar cloth",
        rect: { xPct: 47.41, yPct: 43, widthPct: 26.75, heightPct: 9 },
        description:
          "Fresh linen on the altar. Tomorrow the bishop will offer Mass here. The widow kneeling beside the aisle has come to ask him a favor.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-altar-candles",
        label: "The altar candles",
        rect: { xPct: 49.14, yPct: 32, widthPct: 10.35, heightPct: 10 },
        description:
          "Lit for the ceremony and never allowed to gutter. The chronicle will record who invested whom; it will not record the candlelight, which is most of what anyone present remembered.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-processional-carpet",
        label: "The processional carpet",
        rect: { xPct: 48.5, yPct: 75, widthPct: 8.1, heightPct: 16 },
        description:
          "A woven cross runs its length, straight to the altar steps. Everyone who walked it — bishop, chancellor, king — ended it kneeling. Worth remembering when someone tells you this was simple.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-donor-fresco",
        label: "Donor portrait in the fresco",
        rect: { xPct: 18.94, yPct: 26, widthPct: 11.22, heightPct: 19 },
        description:
          "A painted nobleman offers a tiny church held in both hands. His name is worn away. His gift is not. Land given to God — and someone's grandson still argues about who administers it.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-agnes",
        label: "Speak with Agnes",
        description: "The widow kneeling beside the aisle.",
        rect: { xPct: 33, yPct: 52, widthPct: 15, heightPct: 40 },
        characterId: "agnes",
        dialogueSceneId: "ep1-agnes",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep1-cross-examination"
  },
  {
    id: "ep1-agnes",
    episodeId: "episode-1",
    type: "dialogue",
    title: "A Prayer for Martin",
    backgroundId: "royalChapel",
    characterPlacements: [{ characterId: "agnes", position: "center" }],
    lines: [
      {
        id: "ep1-agnes-1",
        speakerId: "agnes",
        text: "You may kneel here if you like. My husband always knelt on this side. He said the stone was softer."
      },
      {
        id: "ep1-agnes-2",
        speakerId: "junior_advocate",
        text: "I’m sorry for your loss. Have you come to see Bishop Anselm?"
      },
      {
        id: "ep1-agnes-3",
        speakerId: "agnes",
        text: "Yes. Tomorrow it will be a year since Martin died. I’ve come to ask the bishop to offer Mass for the repose of his soul. I thought of him when I paid my penny at the bridge this morning."
      }
    ],
    finalChoices: [
      { label: "Who collected the toll?", targetSceneId: "ep1-agnes-bridge" },
      { label: "Leave her to pray", targetSceneId: "ep1-royal-chapel-investigation" }
    ],
    nextSceneId: "ep1-royal-chapel-investigation"
  },
  {
    id: "ep1-agnes-bridge",
    episodeId: "episode-1",
    type: "dialogue",
    title: "The Bridge Toll",
    backgroundId: "royalChapel",
    characterPlacements: [{ characterId: "agnes", position: "center" }],
    lines: [
      {
        id: "ep1-agnes-bridge-1",
        speakerId: "agnes",
        text: "The bishop’s man. When the floods took the bridge, it was the bishop who sent the carpenters, too. Martin was one of them."
      },
      {
        id: "ep1-agnes-bridge-2",
        speakerId: "junior_advocate",
        text: "Thank you, Agnes. I’ll remember Martin in my prayers. And when Anselm takes the stand, I can ask him about that bridge."
      }
    ],
    nextSceneId: "ep1-royal-chapel-investigation"
  },
  {
    id: "ep1-royal-chancery-antechamber",
    episodeId: "episode-1",
    type: "investigation",
    title: "Royal Chancery Antechamber",
    backgroundId: "royalChanceryAntechamber",
    introduction:
      "The clerk has blotted two names in the service ledger. Find the ledger and the map. The bridge keeper may have seen the missing cart.",
    requiredEvidenceIds: episodeOneRequiredEvidenceIds,
    incompleteFeedback:
      "The court still needs the complete two-and-two set: ring and staff and the oath of fealty from the chapel; the map of bishopric lands and the royal service ledger from the chancery.",
    completeFeedbackLines: episodeOneInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep1-exit-right-to-chapel",
        label: "Go to the Chapel",
        targetSceneId: "ep1-royal-chapel-investigation",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep1-hotspot-scribes-lectern",
        label: "The scribe's lectern",
        rect: { xPct: 8.58, yPct: 50, widthPct: 20.71, heightPct: 28 },
        description:
          "A fair copy, half-finished — the chancery registers what the chapel swears. The original went back to the altar. Even promises to God get filed in duplicate.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-map",
        label: "Map of Bishopric Lands",
        rect: { xPct: 67.26, yPct: 23, widthPct: 23.3, heightPct: 25 },
        evidenceId: "ep1-bishopric-lands",
        description:
          "Lands, towns, mills, and rights attached to a bishopric.",
        collectFeedback:
          "Map added. The bishop’s mills stand on both sides of the river. A bridge keeper has marked the direction of a cart in the margin."
      },
      {
        id: "ep1-hotspot-ledger",
        label: "Royal Service Ledger",
        rect: { xPct: 56.04, yPct: 56, widthPct: 25.02, heightPct: 20 },
        evidenceId: "ep1-royal-service-ledger",
        description:
          "Duties owed from a bishopric to the ruler.",
        collectFeedback:
          "Ledger added. Two ink stains hide the origin and destination of a flour cart. Bring all four exhibits to the clerk to restore the entry."
      },
      {
        id: "ep1-hotspot-pigeonholes",
        label: "Pigeonholes of correspondence",
        rect: { xPct: 56.04, yPct: 11, widthPct: 10.35, heightPct: 33 },
        description:
          "Letters sorted by diocese. The chancery writes to bishops more often than to counts. Draw no conclusion yet — but notice who fills the shelves.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-seal-matrix",
        label: "The seal matrix",
        rect: { xPct: 43.96, yPct: 43, widthPct: 11.22, heightPct: 13 },
        description:
          "The royal seal, kept an arm's reach from the chapel door. Ceremonies happened in there. Paperwork happened out here. The distance between the two rooms is four steps.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-worn-bench",
        label: "A worn bench",
        rect: { xPct: 33.61, yPct: 36, widthPct: 8.63, heightPct: 18 },
        description:
          "A bench worn smooth. Here a man might wait to ask the bishop to send a priest to his village. Or to hear an appeal over the toll at the bridge. Often enough it was the same man.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep1-cross-examination"
  },
  {
    id: "ep1-cross-examination",
    episodeId: "episode-1",
    type: "testimony",
    title: "Cross-Examination: The Bishop's Office",
    backgroundId: "courtMemory",
    witnessId: "bishop_anselm",
    openingPrompt:
      "Choose a question, then use a document to challenge the bishop’s claim.",
    statements: episodeOneTestimonyStatements,
    contradictions: episodeOneContradictions,
    completeFeedback:
      "The record now distinguishes Anselm’s pastoral care from the duties he owes for his lands.",
    nextSceneIdByPerformance: { strong: "ep1-closing-strong", weak: "ep1-closing-weak", maxMissesForStrong: 2 },
    nextSceneId: "ep1-closing-strong"
  },
  {
    id: "ep1-closing-strong",
    episodeId: "episode-1",
    type: "dialogue",
    title: "The Court’s Judgment",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "formal" },
      { characterId: "bishop_anselm", position: "left", frameId: "humbled" },
      { characterId: "chancellor_otto", position: "right", frameId: "confident" }
    ],
    lines: [
      {
        id: "ep1-closing-strong-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court finds that the king had a claim on Anselm’s service for these lands. He had no power to make him a bishop. Yet he handed over the very signs of a shepherd’s care. Now I see how a child in that chapel might mistake the one gift for the other."
      },
      {
        id: "ep1-closing-strong-2",
        speakerId: "bishop_anselm",
        frameId: "humbled",
        text:
          "Then write also that we prayed, Judge. That the men who held these lands also kept vigils, fed the poor, and buried the dead. If the record must keep both, let it keep both."
      },
      {
        id: "ep1-closing-strong-3",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text: "It will. Agnes, a widow in your diocese, crossed the bridge to ask you to offer Mass for her husband. She needed that bridge. She needed her shepherd even more."
      },
      {
        id: "ep1-closing-strong-4",
        speakerId: "chancellor_otto",
        frameId: "confident",
        text:
          "A clean day's work, Advocate. Half-truths die quietly when someone makes them answer questions. Remember how this felt — the next case will not be so gentle."
      }
    ],
    nextSceneId: "ep1-reflection"
  },
  {
    id: "ep1-closing-weak",
    episodeId: "episode-1",
    type: "dialogue",
    title: "The Court’s Judgment",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "bishop_anselm", position: "left", frameId: "neutral" },
      { characterId: "chancellor_otto", position: "right", frameId: "stern" }
    ],
    lines: [
      {
        id: "ep1-closing-weak-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The king could rightly ask service for the lands. He could never make Anselm a successor of the Apostles. Giving him the shepherd’s staff made it perilously easy to confuse those things. We took a long road to that finding, Advocate."
      },
      {
        id: "ep1-closing-weak-2",
        speakerId: "bishop_anselm",
        frameId: "neutral",
        text:
          "The finding is fair. I confess I hoped, once or twice today, that it would go otherwise. Your missteps were… encouraging."
      },
      {
        id: "ep1-closing-weak-3",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "I had my doubts, Advocate. But you went back to the record and made a better case. I shall need that persistence at Worms."
      }
    ],
    nextSceneId: "ep1-reflection"
  },
  {
    id: "ep1-reflection",
    episodeId: "episode-1",
    type: "reflection",
    title: "Reflection: Why the Ring Mattered",
    references: [
      { label: "Catholic teaching on episcopal consecration • Catechism 1555–1561", url: "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_three/article_6/iii_the_three_degrees_of_the_sacrament_of_holy_orders.html" }
    ],
    body:
      "A bishop succeeds the Apostles. Christ entrusts him with teaching the faith, celebrating the sacraments and governing the people in his care. Anselm was right to put their salvation first.",
    keyTakeaways: [
      "At episcopal consecration, bishops lay hands on the man chosen and pray for the gift of the Holy Spirit. The fullness of Holy Orders comes through this sacrament.",
      "In our case, the bishopric’s lands also carried duties to the king. A bishop could serve his neighbors by maintaining a bridge as well as by feeding the poor.",
      "If the king handed him the ring and staff, what might people think the bishop owed the king when he preached?"
    ],
    nextSceneId: "ep1-complete"
  },
  {
    id: "ep1-complete",
    episodeId: "episode-1",
    type: "summary",
    title: "Episode 1 Complete",
    body:
      "You showed why the king cared who held Anselm’s lands and why the ring and staff mattered to the Church.",
    teacherNote:
      "Ask the student to imagine a bishop with no lands at all. Which of Anselm’s duties would remain? Then ask whether a king who endowed a church could demand that its bishop stay silent about an injustice."
  }
];

export const scenes: Scene[] = [
  ...episodeOneScenes,
  ...episodeTwoScenes,
  ...episodeThreeScenes,
  ...episodeFourScenes,
  ...episodeFourSettlementScenes
];

export function getScene(sceneId: string | undefined): Scene | undefined {
  return scenes.find((scene) => scene.id === sceneId);
}

export function getEpisodeScenes(episodeId: string): Scene[] {
  return scenes.filter((scene) => scene.episodeId === episodeId);
}

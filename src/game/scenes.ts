import { episodeOneContradictions, episodeOneTestimonyStatements } from "./testimony";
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
      "Four items — two sworn in the chapel, two filed in the chancery. Notice that the ceremony and the accounting each supplied half. The court will now hear Bishop Anselm."
  },
  {
    id: "ep1-investigation-complete-otto-1",
    speakerId: "chancellor_otto",
    text:
      "A word of advice, Advocate. The bishop is not lying. He is telling you the truth as he sees it. Your task is to show this court what he is leaving out."
  }
];

export const scenes: Scene[] = [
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
          "The Court of Historical Memory is now in session. Today's question is why kings cared so fiercely about appointing bishops."
      },
      {
        id: "ep1-open-2",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "Do not begin by choosing a favorite side. Begin by asking what a bishop actually held."
      },
      {
        id: "ep1-open-3",
        speakerId: "junior_advocate",
        text: "Spiritual office, surely. But the case file suggests there is more hidden under the vestments."
      },
      {
        id: "ep1-open-4",
        speakerId: "chancellor_otto",
        frameId: "confident",
        text:
          "Hidden? Hardly. Lands, income, rights, counsel, service. A careful ruler notices those things."
      },
      {
        id: "ep1-open-5",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "Then investigate the investiture setting. Bring this court evidence, not guesses."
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
      "The chapel has been preserved at the moment of investiture. Examine the objects that reveal why the office mattered.",
    requiredEvidenceIds: episodeOneRequiredEvidenceIds,
    incompleteFeedback:
      "The court needs two items from the chapel — ring and staff, and the oath of fealty — plus two from the chancery: the map of bishopric lands and the royal service ledger.",
    completeFeedback:
      "Four items of evidence have been collected. The court can now hear Bishop Anselm's testimony.",
    completeFeedbackLines: episodeOneInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep1-exit-left-to-chancery",
        label: "Exit Left",
        targetSceneId: "ep1-royal-chancery-antechamber",
        position: "bottomLeft"
      }
    ],
    hotspots: [
      {
        id: "ep1-hotspot-ring-staff",
        label: "Ring and Staff",
        rect: { xPct: 10, yPct: 52, widthPct: 20, heightPct: 22 },
        evidenceId: "ep1-ring-staff",
        description:
          "Symbols given in a bishop's investiture ceremony.",
        collectFeedback:
          "Evidence added: Ring and Staff. The symbols are spiritual, but the question is who had authority to bestow them."
      },
      {
        id: "ep1-hotspot-oath",
        label: "Oath of Fealty",
        rect: { xPct: 58, yPct: 60, widthPct: 16, heightPct: 24 },
        evidenceId: "ep1-oath-fealty",
        description:
          "A promise of loyalty and service tied to office and land.",
        collectFeedback:
          "Evidence added: Oath of Fealty. This points toward obligations, not ceremony alone."
      },
      {
        id: "ep1-hotspot-altar-cloth",
        label: "The altar cloth",
        rect: { xPct: 47, yPct: 43, widthPct: 31, heightPct: 9 },
        description:
          "Silk, and recently cleaned. Someone knelt here within the week. Whatever this court decides investiture meant, men treated the place where it happened with fear and love.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-altar-candles",
        label: "The altar candles",
        rect: { xPct: 49, yPct: 32, widthPct: 12, heightPct: 10 },
        description:
          "Lit for the ceremony and never allowed to gutter. The chronicle will record who invested whom; it will not record the candlelight, which is most of what anyone present remembered.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-processional-carpet",
        label: "The processional carpet",
        rect: { xPct: 38, yPct: 68, widthPct: 18, heightPct: 18 },
        description:
          "A woven cross runs its length, straight to the altar steps. Everyone who walked it — bishop, chancellor, king — ended it kneeling. Worth remembering when someone tells you this was simple.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-donor-fresco",
        label: "Donor portrait in the fresco",
        rect: { xPct: 14, yPct: 26, widthPct: 13, heightPct: 19 },
        description:
          "A painted nobleman offers a tiny church held in both hands. His name is worn away. His gift is not. Land given to God — and someone's grandson still argues about who administers it.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep1-cross-examination"
  },
  {
    id: "ep1-royal-chancery-antechamber",
    episodeId: "episode-1",
    type: "investigation",
    title: "Royal Chancery Antechamber",
    backgroundId: "royalChanceryAntechamber",
    introduction:
      "A side room connects the chapel to the royal records, where oaths, lands, and services pass through official hands.",
    requiredEvidenceIds: episodeOneRequiredEvidenceIds,
    incompleteFeedback:
      "The court still needs the complete two-and-two set: ring and staff and the oath of fealty from the chapel; the map of bishopric lands and the royal service ledger from the chancery.",
    completeFeedback:
      "Four items of evidence have been collected. The court can now hear Bishop Anselm's testimony.",
    completeFeedbackLines: episodeOneInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep1-exit-right-to-chapel",
        label: "Go Right",
        targetSceneId: "ep1-royal-chapel-investigation",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep1-hotspot-scribes-lectern",
        label: "The scribe's lectern",
        rect: { xPct: 2, yPct: 50, widthPct: 24, heightPct: 28 },
        description:
          "A fair copy, half-finished — the chancery registers what the chapel swears. The original went back to the altar. Even promises to God get filed in duplicate.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-map",
        label: "Map of Bishopric Lands",
        rect: { xPct: 70, yPct: 19, widthPct: 27, heightPct: 29 },
        evidenceId: "ep1-bishopric-lands",
        description:
          "Lands, towns, mills, and rights attached to a bishopric.",
        collectFeedback:
          "Evidence added: Map of Bishopric Lands. Land and rights made a bishopric politically valuable."
      },
      {
        id: "ep1-hotspot-ledger",
        label: "Royal Service Ledger",
        rect: { xPct: 57, yPct: 56, widthPct: 29, heightPct: 20 },
        evidenceId: "ep1-royal-service-ledger",
        description:
          "Duties owed from a bishopric to the ruler.",
        collectFeedback:
          "Evidence added: Royal Service Ledger. The office could support royal administration and travel."
      },
      {
        id: "ep1-hotspot-pigeonholes",
        label: "Pigeonholes of correspondence",
        rect: { xPct: 57, yPct: 11, widthPct: 12, heightPct: 33 },
        description:
          "Letters sorted by diocese. The chancery writes to bishops more often than to counts. Draw no conclusion yet — but notice who fills the shelves.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-seal-matrix",
        label: "The seal matrix",
        rect: { xPct: 43, yPct: 43, widthPct: 13, heightPct: 13 },
        description:
          "The royal seal, kept an arm's reach from the chapel door. Ceremonies happened in there. Paperwork happened out here. The distance between the two rooms is four steps.",
        collectFeedback: ""
      },
      {
        id: "ep1-hotspot-worn-bench",
        label: "A worn bench",
        rect: { xPct: 31, yPct: 36, widthPct: 10, heightPct: 18 },
        description:
          "Polished by generations of waiting petitioners. Bishops-elect sat here too, before the ceremony. What did they think about while they waited? The staff? Or the lands?",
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
      "Press each statement for its full meaning. When a statement contradicts the evidence, present the item that exposes the gap.",
    statements: episodeOneTestimonyStatements,
    contradictions: episodeOneContradictions,
    completeFeedback:
      "The contradictions are resolved. The court can now explain why the bishop's office stood in two worlds.",
    nextSceneId: "ep1-reflection"
  },
  {
    id: "ep1-reflection",
    episodeId: "episode-1",
    type: "reflection",
    title: "Reflection: Why the Ring Mattered",
    body:
      "A bishop was not merely a private religious teacher. He cared for souls and performed sacred duties, but a bishopric could also include land, income, courts, legal rights, loyalty obligations, and service to a ruler. That dual role explains why investiture became politically explosive.",
    keyTakeaways: [
      "The ring and staff were spiritual symbols.",
      "The office could also carry secular power.",
      "Kings cared because bishoprics could help govern land, income, and loyalty."
    ],
    nextSceneId: "ep1-complete"
  },
  {
    id: "ep1-complete",
    episodeId: "episode-1",
    type: "summary",
    title: "Episode 1 Complete",
    body:
      "You proved that bishops mattered politically because their offices could carry both sacred authority and practical power.",
    teacherNote:
      "Episode 1 checks the core misconception that investiture was only symbolic or only religious. The completed case supports the idea that bishoprics sat at the overlap of spiritual office and secular authority."
  }
];

export function getScene(sceneId: string | undefined): Scene | undefined {
  return scenes.find((scene) => scene.id === sceneId);
}

export function getEpisodeScenes(episodeId: string): Scene[] {
  return scenes.filter((scene) => scene.episodeId === episodeId);
}

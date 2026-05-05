import { episodeOneContradictions, episodeOneTestimonyStatements } from "./testimony";
import type { Scene } from "./types";

export const scenes: Scene[] = [
  {
    id: "ep1-opening-court",
    episodeId: "episode-1",
    type: "dialogue",
    title: "Court of Historical Memory",
    backgroundId: "courtMemory",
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
    requiredEvidenceIds: [
      "ep1-ring-staff",
      "ep1-oath-fealty",
      "ep1-bishopric-lands",
      "ep1-royal-service-ledger"
    ],
    incompleteFeedback:
      "The court needs the full set before testimony: ring and staff, oath of fealty, map of bishopric lands, and royal service ledger.",
    completeFeedback:
      "The evidence set is complete. The court can now test Bishop Anselm's claims.",
    hotspots: [
      {
        id: "ep1-hotspot-ring-staff",
        label: "Ring and Staff",
        rect: { xPct: 43, yPct: 48, widthPct: 12, heightPct: 24 },
        evidenceId: "ep1-ring-staff",
        description:
          "The bishop's ring and staff mark the spiritual office at the center of the ceremony.",
        collectFeedback:
          "Evidence added: Ring and Staff. The symbols are spiritual, but the question is who had authority to bestow them."
      },
      {
        id: "ep1-hotspot-oath",
        label: "Oath of Fealty",
        rect: { xPct: 22, yPct: 62, widthPct: 17, heightPct: 16 },
        evidenceId: "ep1-oath-fealty",
        description:
          "A sealed oath records loyalty and service connected to the office.",
        collectFeedback:
          "Evidence added: Oath of Fealty. This points toward obligations, not ceremony alone."
      },
      {
        id: "ep1-hotspot-map",
        label: "Bishopric Lands",
        rect: { xPct: 61, yPct: 58, widthPct: 21, heightPct: 18 },
        evidenceId: "ep1-bishopric-lands",
        description:
          "A map marks lands, towns, mills, and rights attached to the bishopric.",
        collectFeedback:
          "Evidence added: Map of Bishopric Lands. Land and rights made a bishopric politically valuable."
      },
      {
        id: "ep1-hotspot-ledger",
        label: "Service Ledger",
        rect: { xPct: 75, yPct: 35, widthPct: 14, heightPct: 16 },
        evidenceId: "ep1-royal-service-ledger",
        description:
          "A ledger records practical services expected from the bishopric.",
        collectFeedback:
          "Evidence added: Royal Service Ledger. The office could support royal administration and travel."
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
      "Bishop Anselm will testify. Press statements for clarification, then present the evidence that directly contradicts a claim.",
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

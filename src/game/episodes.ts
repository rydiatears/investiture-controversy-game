import type { Episode } from "./types";

export const episodes: Episode[] = [
  {
    id: "episode-1",
    title: "Episode 1",
    subtitle: "The Bishop's Ring",
    sequence: 1,
    status: "available",
    description: "A bishop receives a staff from a king. What can the king give him, and what must come from Christ?",
    learningGoal:
      "Distinguish a bishop’s calling as a successor of the Apostles from the duties attached to his lands.",
    startSceneId: "ep1-opening-court",
    thumbnailBackgroundId: "royalChapel"
  },
  {
    id: "episode-2",
    title: "Episode 2",
    subtitle: "The King and the Keys",
    sequence: 2,
    status: "available",
    description: "Henry IV petitions the court to seal the verdict of Worms as the official record.",
    learningGoal:
      "Explain why the Church fought simony and lay investiture, and why an anointed king resisted Gregory VII.",
    startSceneId: "ep2-opening-court",
    thumbnailBackgroundId: "wormsAssembly"
  },
  {
    id: "episode-3",
    title: "Episode 3",
    subtitle: "Snow at Canossa",
    sequence: 3,
    status: "available",
    description: "Rival petitions ask the court to seal two accounts of the three days at Canossa — and it cannot seal both.",
    learningGoal: "Explain what returning to communion meant for Henry as a Christian and what remained unsettled for him as king.",
    startSceneId: "ep3-opening-court",
    thumbnailBackgroundId: "canossaCourtyard"
  },
  {
    id: "episode-4",
    title: "Episode 4",
    subtitle: "The Concordat Clause",
    sequence: 4,
    status: "available",
    description: "The court asks you to draft a peace that Henry V and Calixtus II can sign.",
    learningGoal:
      "Protect the Church’s freedom to choose and consecrate bishops while settling what holders of royal lands owe the crown.",
    startSceneId: "ep4-opening-court",
    thumbnailBackgroundId: "wormsSettlement"
  }
];

export function getEpisode(episodeId: string | undefined): Episode | undefined {
  return episodes.find((episode) => episode.id === episodeId);
}

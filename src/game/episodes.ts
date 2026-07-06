import type { Episode } from "./types";

export const episodes: Episode[] = [
  {
    id: "episode-1",
    title: "Episode 1",
    subtitle: "The Bishop's Ring",
    sequence: 1,
    status: "available",
    description: "Investigate why bishops mattered to royal power before the larger conflict begins.",
    learningGoal:
      "Explain that bishops were spiritual leaders whose offices could also hold land, income, legal rights, loyalty obligations, and political power.",
    startSceneId: "ep1-opening-court",
    thumbnailBackgroundId: "royalChapel"
  },
  {
    id: "episode-2",
    title: "Episode 2",
    subtitle: "False Monk, False King",
    sequence: 2,
    status: "available",
    description: "Henry IV petitions the court to seal the verdict of Worms as the official record.",
    learningGoal:
      "Show that in 1076 both king and pope claimed real authority from real institutions — neither side invented its case.",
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
    learningGoal: "Explain how Canossa was both genuinely religious and genuinely political, and why it ended nothing.",
    startSceneId: "ep3-opening-court",
    thumbnailBackgroundId: "canossaCourtyard"
  },
  {
    id: "episode-4",
    title: "Episode 4",
    subtitle: "The Concordat Clause",
    sequence: 4,
    status: "available",
    description: "No one can petition — so the court appoints its own instrument to draft the entry that ends the record.",
    learningGoal:
      "Build the Concordat of Worms from the record's own findings: a settlement that divides the bishop's office along its true seam.",
    startSceneId: "ep4-opening-court",
    thumbnailBackgroundId: "wormsSettlement"
  }
];

export function getEpisode(episodeId: string | undefined): Episode | undefined {
  return episodes.find((episode) => episode.id === episodeId);
}

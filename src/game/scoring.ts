import { getEpisodeScenes } from "./scenes";
import { sourceDocuments } from "./sources";
import type { AuthorityScore, AuthorityScoreKey } from "./types";

const authorityScoreKeys: AuthorityScoreKey[] = [
  "historicalClarity",
  "nuance",
  "sourceUse",
  "settlementQuality"
];

function emptyScore(): AuthorityScore {
  return {
    historicalClarity: 0,
    nuance: 0,
    sourceUse: 0,
    settlementQuality: 0
  };
}

export function getAuthorityScoreMaxima(episodeId: string | undefined): AuthorityScore | undefined {
  if (!episodeId) return undefined;

  const maxima = emptyScore();

  getEpisodeScenes(episodeId).forEach((scene) => {
    if (scene.type === "settlement") {
      maxima.settlementQuality += scene.issues.length * 3;
      return;
    }

    if (scene.type !== "testimony") return;
    scene.contradictions.forEach((contradiction) => {
      authorityScoreKeys.forEach((key) => {
        maxima[key] += contradiction.scoreDelta[key] ?? 0;
      });
    });
  });

  maxima.sourceUse += sourceDocuments.filter((source) => source.episodeId === episodeId).length;

  return maxima;
}

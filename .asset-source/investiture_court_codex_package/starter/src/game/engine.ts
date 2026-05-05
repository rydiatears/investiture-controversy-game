import type { AuthorityScore, GameState, SettlementClause } from "./types";
import { evidenceDeck } from "./evidence";

export const initialScore: AuthorityScore = {
  clarity: 0,
  nuance: 0,
  sourceUse: 0,
  settlementQuality: 0
};

export const initialGameState: GameState = {
  sceneIndex: 0,
  unlockedEvidenceIds: evidenceDeck.map((item) => item.id),
  selectedEvidenceId: evidenceDeck[0]?.id,
  score: initialScore,
  solvedStatementIds: []
};

export function addScores(
  score: AuthorityScore,
  delta: Partial<AuthorityScore> | undefined
): AuthorityScore {
  if (!delta) return score;
  return {
    clarity: score.clarity + (delta.clarity ?? 0),
    nuance: score.nuance + (delta.nuance ?? 0),
    sourceUse: score.sourceUse + (delta.sourceUse ?? 0),
    settlementQuality: score.settlementQuality + (delta.settlementQuality ?? 0)
  };
}

export function evaluateSettlement(selectedIds: string[], clauses: SettlementClause[]) {
  const selected = clauses.filter((clause) => selectedIds.includes(clause.id));
  const correct = clauses.filter((clause) => clause.historicallyCorrect);
  const selectedCorrect = selected.filter((clause) => clause.historicallyCorrect);
  const selectedIncorrect = selected.filter((clause) => !clause.historicallyCorrect);
  const allCorrectSelected = correct.every((clause) => selectedIds.includes(clause.id));

  if (allCorrectSelected && selectedIncorrect.length === 0) {
    return {
      ending: "Concordat Reached",
      score: 4,
      text:
        "You have separated spiritual investiture from secular regalia. The settlement is historically sound."
    };
  }

  if (selectedIds.includes("emperor_ring_staff")) {
    return {
      ending: "Imperial Overreach",
      score: 1,
      text:
        "The emperor still controls ring-and-staff investiture. This preserves the central abuse the settlement was meant to end."
    };
  }

  if (selectedIds.includes("pope_direct_appointments") || selectedIds.includes("no_emperor_role")) {
    return {
      ending: "Papal Overreach",
      score: 1,
      text:
        "The settlement removes too much local or secular structure. This is not the Concordat of Worms."
    };
  }

  if (selectedCorrect.length >= 2) {
    return {
      ending: "Partial Settlement",
      score: 2,
      text:
        "You have part of the compromise, but the terms are incomplete. Medieval lawyers are already sharpening quills."
    };
  }

  return {
    ending: "Chaos Continues",
    score: 0,
    text:
      "The selected clauses do not resolve the core dispute. The court recommends fewer contradictions and stronger parchment."
  };
}

export function saveGame(state: GameState) {
  localStorage.setItem("investiture-court-save", JSON.stringify(state));
}

export function loadGame(): GameState | undefined {
  const saved = localStorage.getItem("investiture-court-save");
  if (!saved) return undefined;
  try {
    return JSON.parse(saved) as GameState;
  } catch {
    return undefined;
  }
}

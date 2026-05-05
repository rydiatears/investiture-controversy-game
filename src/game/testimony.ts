import type { Contradiction, TestimonyStatement } from "./types";

export const episodeOneTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep1-statement-symbolic",
    speakerId: "bishop_anselm",
    text: "The investiture ceremony is only symbolic.",
    pressFeedback:
      "Bishop Anselm admits the ring and staff are religious symbols, but he has not addressed whether the office also carried duties, land, or loyalty.",
    contradictionId: "ep1-contradiction-symbolic"
  },
  {
    id: "ep1-statement-lands",
    speakerId: "bishop_anselm",
    text: "Bishopric lands are not useful to royal power.",
    pressFeedback:
      "The bishop is separating land from power too neatly. Ask whether land, income, courts, and service could help a ruler govern.",
    contradictionId: "ep1-contradiction-lands"
  },
  {
    id: "ep1-statement-prayer",
    speakerId: "bishop_anselm",
    text: "My prayers and teaching duties are real; the court should not ignore them.",
    pressFeedback:
      "That is true. The point is not to erase the bishop's spiritual role, but to prove that the same office also carried secular power."
  }
];

export const episodeOneContradictions: Contradiction[] = [
  {
    id: "ep1-contradiction-symbolic",
    statementId: "ep1-statement-symbolic",
    acceptedEvidenceIds: ["ep1-oath-fealty", "ep1-bishopric-lands"],
    successFeedback:
      "Accepted. The ceremony was not merely decorative. The oath and lands show that investiture signaled obligations and power attached to the bishop's office.",
    failureFeedback:
      "That evidence does not answer the claim closely enough. Look for proof that investiture connected the bishop to loyalty, land, or obligations.",
    misconception: "investiture_only_symbolic",
    scoreDelta: {
      historicalClarity: 2,
      sourceUse: 1
    }
  },
  {
    id: "ep1-contradiction-lands",
    statementId: "ep1-statement-lands",
    acceptedEvidenceIds: ["ep1-royal-service-ledger", "ep1-bishopric-lands"],
    successFeedback:
      "Accepted. The map and ledger show why bishoprics mattered to rulers: land, income, administration, legal rights, and political support could all flow through the office.",
    failureFeedback:
      "That evidence is not the strongest answer. Use evidence that shows bishoprics supplied resources, administration, or service to royal power.",
    misconception: "bishoprics_not_political",
    scoreDelta: {
      historicalClarity: 2,
      nuance: 1,
      sourceUse: 1
    }
  }
];

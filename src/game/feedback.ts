import type { FeedbackRecord, Misconception } from "./types";

export const uiFeedback = {
  chooseEvidenceFirst: "Select an evidence card before presenting.",
  statementHasNoContradiction:
    "Pressing helps clarify this statement, but there is no contradiction to expose here.",
  statementAlreadySolved: "The court has already accepted evidence for that contradiction.",
  sourceMustBeRead:
    "Not yet, Advocate. In this court we do not wave documents we have not read. Consult the record; then make your claim.",
  allEvidenceNeeded:
    "The court needs the full evidence set before testimony begins: ring and staff, oath, lands map, and service ledger.",
  inventoryEmpty: "No evidence has been collected for this episode yet."
};

export const misconceptionNotes: Record<Misconception, string> = {
  bishops_only_religious:
    "A bishop was a spiritual leader, but a bishopric could also carry land, income, legal rights, and public obligations.",
  investiture_only_symbolic:
    "The ring and staff were symbols, but the ceremony also pointed to who controlled an office with real obligations.",
  bishoprics_not_political:
    "Bishopric lands could support royal government through income, administration, hospitality, and local influence.",
  single_side_simple_answer:
    "The controversy was not just religion against politics. Bishops stood in both worlds at once.",
  source_not_connected:
    "Evidence works best when it directly answers the claim being challenged.",
  worms_bishops_neutral:
    "The bishops at Worms were churchmen with stakes of their own: their offices came from royal investiture, the very practice under dispute.",
  gregory_case_ad_hoc:
    "Gregory's case was not invented against Henry personally; the reform decrees accumulated for decades before 1076.",
  gregory_no_institutional_argument:
    "Gregory's claims were institutional and written — numbered in his own registry — even though turning them against a crowned king was new."
};

export function makeFeedbackRecord(
  episodeId: string,
  message: string,
  kind: FeedbackRecord["kind"],
  misconception?: Misconception,
  evidenceUsed?: string[]
): FeedbackRecord {
  return {
    id: `${episodeId}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    episodeId,
    kind,
    misconception,
    evidenceUsed,
    message
  };
}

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
    "Gregory's claims were institutional and written — numbered in his own registry — even though turning them against a crowned king was new.",
  henry_crossing_purely_penitential:
    "Henry's winter crossing was real penance under a real deadline: the princes' tribunal at Augsburg was weeks away, with the crown forfeit if the ban held a year and a day.",
  canossa_closed_the_matter:
    "The absolution reconciled a soul; it did not restore a kingdom. Less than seven weeks later the princes elected an anti-king.",
  gregory_above_politics:
    "Gregory acted as a priest inside a political frame: sworn, witnessed terms preceded the absolution.",
  gregory_cold_calculator:
    "Gregory hesitated three days while his own companions accused him of cruelty — his own letter records it. A schemer does not agonize.",
  canossa_ends_the_story:
    "Both sides' accounts stop at the gate because everything after flatters neither: Rome's legates stood by at Forchheim and the question of the kingdom stayed open.",
  custom_equals_right:
    "Eight generations of custom did not make lay investiture defensible; the extorted Privilege of 1111 restored it and was repudiated within the year.",
  reform_as_roman_absolutism:
    "The reform's claim was freedom from lay hands, not a Roman monopoly on every ring; a draft more papal than the pope is invention, not piety.",
  unstated_veto:
    "A clause that leaves royal assent ambiguous leaves the war a place to winter; unsaid things in treaties are where quarrels survive.",
  election_abolished_by_its_defenders:
    "Direct papal appointment would abolish the very elections the reform fought to free — trampling both parties at once.",
  investiture_in_gloves:
    "Granting the regalia before election, to royal candidates, chooses the man by choosing whom to endow — investiture continued by paperwork.",
  purity_at_any_cost:
    "The 1111 exchange was tried: stripping the bishops beggared the shepherds, decapitated the kingdom's administration, and collapsed the same day.",
  one_rule_fits_all:
    "The Burgundian timing everywhere ignores the German kingdom's need; the crown will sign it, then lean on it, and leaning breaks things.",
  crown_without_stake:
    "A king with no bond to the men who hold a third of his lands is not a free Church's neighbor — he is a war that has not started yet."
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

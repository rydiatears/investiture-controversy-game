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
    "A bishop succeeds the Apostles. Some bishops also held lands, collected tolls and heard cases in their courts.",
  investiture_only_symbolic:
    "A king handing over the signs of a shepherd’s office could seem to confer that office. Bishops conferred Holy Orders at consecration.",
  bishoprics_not_political:
    "Bishopric lands could support royal government through income, administration, hospitality, and local influence.",
  single_side_simple_answer:
    "Caring for souls came first. Anselm also had duties to his neighbors and to the king for the lands he held.",
  source_not_connected:
    "Evidence works best when it directly answers the claim being challenged.",
  worms_bishops_neutral:
    "The bishops feared losing authority over ordinations. They could have a stake in the dispute and still speak sincerely.",
  gregory_case_ad_hoc:
    "At Reims in 1049 churchmen investigated simony. Lay investiture raised another question even when no money changed hands.",
  gregory_no_institutional_argument:
    "Gregory had a duty to correct sin. His register also records the disputed claim that he could depose an emperor.",
  henry_crossing_purely_penitential:
    "The princes planned to meet at Augsburg on 2 February 1077 and threatened a new election if the ban lasted a year. The deadline tells us why Henry hurried. God alone knew his heart.",
  canossa_closed_the_matter:
    "Henry could receive the Eucharist again. Less than seven weeks later, princes elected a rival king.",
  gregory_above_politics:
    "Henry’s return to communion went hand in hand with promises to answer the princes’ complaints and safeguard Gregory’s journey.",
  gregory_cold_calculator:
    "Gregory himself records pleas for mercy and accusations of cruelty. His letter cannot tell us every thought he had as he listened.",
  canossa_ends_the_story:
    "Papal legates attended the assembly at Forchheim in March 1077. Gregory declared for Rudolf in 1080.",
  custom_equals_right:
    "Long custom explains the emperor’s claim. Henry V obtained the Privilege of 1111 by coercion. A council repudiated it in 1112.",
  reform_as_roman_absolutism:
    "At Worms Henry renounced the ring and staff. The settlement did not require the pope to travel to every diocese or personally give the signs.",
  unstated_veto:
    "If the king withholds his assent, may the election proceed? The agreement allowed him to attend German elections without giving him a general veto.",
  election_abolished_by_its_defenders:
    "The grants of 1122 protected canonical elections. Direct appointment by the pope follows a different procedure, familiar in the Church today.",
  investiture_in_gloves:
    "Granting the regalia to a royal favorite before the election would put pressure on the electors to choose him.",
  purity_at_any_cost:
    "Paschal’s proposal would have returned royal rights to the crown. Consider who relied on those revenues and why the proposal met resistance.",
  one_rule_fits_all:
    "In the German kingdom the emperor wanted to settle duties with the bishop-elect. Elsewhere the bishop could receive the regalia after consecration.",
  crown_without_stake:
    "If the emperor has no part in granting the regalia, how will he establish who owes service for them?"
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

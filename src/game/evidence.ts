import type { Evidence } from "./types";

export const evidence: Evidence[] = [
  {
    id: "ep1-ring-staff",
    episodeId: "episode-1",
    title: "Ring and Staff",
    shortDescription: "Symbols given in a bishop's investiture ceremony.",
    inspectText:
      "The ring and staff identified a bishop's spiritual office. The controversy began because rulers also used these symbols in ceremonies that connected bishops to royal authority.",
    teachingPoint:
      "The symbols mattered because they stood at the point where spiritual office and political power met.",
    assetId: "ringStaff",
    sourceDocumentId: "ep1-ring-staff-source",
    sourceNote: "Artifact note prepared by the Court of Historical Memory.",
    affiliation: "mixed",
    tags: ["investiture", "bishop", "symbol"]
  },
  {
    id: "ep1-oath-fealty",
    episodeId: "episode-1",
    title: "Oath of Fealty",
    shortDescription: "A promise of loyalty and service tied to office and land.",
    inspectText:
      "A bishop could owe loyalty, counsel, and service connected to lands or rights. That made the appointment politically meaningful, not merely ceremonial.",
    teachingPoint:
      "An oath of fealty shows why investiture signaled obligations as well as religious status.",
    assetId: "oathFealty",
    sourceDocumentId: "ep1-oath-source",
    sourceNote: "Court reconstruction based on feudal oath language.",
    affiliation: "imperial",
    tags: ["fealty", "loyalty", "service"],
    glossary: {
      fealty: "A formal promise of loyalty owed by one person to another.",
      counsel: "Advice or attendance owed to a ruler's court."
    }
  },
  {
    id: "ep1-bishopric-lands",
    episodeId: "episode-1",
    title: "Map of Bishopric Lands",
    shortDescription: "A map of lands, towns, mills, and rights attached to a bishopric.",
    inspectText:
      "A bishopric could include income-producing land, legal rights, towns, mills, and local influence. Whoever influenced the bishop could gain a strong regional ally.",
    teachingPoint:
      "Bishopric lands made bishops politically useful to royal power.",
    assetId: "bishopricLands",
    sourceDocumentId: "ep1-lands-source",
    sourceNote: "Court map prepared from typical bishopric privileges.",
    affiliation: "archive",
    tags: ["land", "income", "rights", "administration"],
    glossary: {
      bishopric: "The territory, office, and resources associated with a bishop.",
      rights: "Legal privileges or claims, such as collecting income or holding courts."
    }
  },
  {
    id: "ep1-royal-service-ledger",
    episodeId: "episode-1",
    title: "Royal Service Ledger",
    shortDescription: "A record of duties owed from a bishopric to the ruler.",
    inspectText:
      "The ledger lists practical obligations such as court attendance, hospitality, payment, administration, and support for royal business.",
    teachingPoint:
      "The ledger shows how a bishopric could support government, travel, income, and political loyalty.",
    assetId: "royalServiceLedger",
    sourceDocumentId: "ep1-ledger-source",
    sourceNote: "Court reconstruction based on medieval service obligations.",
    affiliation: "imperial",
    tags: ["ledger", "income", "administration", "service"],
    glossary: {
      hospitality: "Food, lodging, and support owed when a ruler or officials traveled.",
      administration: "Work that helped a ruler govern, record decisions, and manage local affairs."
    }
  },
  {
    id: "ep2-ev-roll",
    episodeId: "episode-2",
    title: "The Worms Subscription Roll",
    shortDescription: "The signed renunciation from the assembly, with the clerk's annotations.",
    inspectText:
      "Twenty-six names, twenty-six sees, and a clerk's small hand beneath each noting how the see was filled. The names renounce the pope. The annotations complicate the names.",
    teachingPoint:
      "The judges of Worms were interested parties: their offices came from the practice under dispute.",
    assetId: "wormsRoll",
    sourceDocumentId: "ep2-src-roll",
    sourceNote: "Preserved subscription roll with the court clerk's annotations.",
    affiliation: "imperial",
    tags: ["worms", "bishops", "signatures"]
  },
  {
    id: "ep2-ev-oath",
    episodeId: "episode-2",
    title: "Oath of Fealty",
    shortDescription: "The sworn bond between bishop and king, entered last case.",
    inspectText:
      "The same oath entered last case: counsel and aid, sworn for the lands of the office. It bound Bishop Anselm. It bound the men of Worms no less.",
    teachingPoint:
      "Continuity item — the general bond it proves is real but less specific than the roll.",
    assetId: "oathFealty",
    sourceDocumentId: "ep2-src-oath",
    sourceNote: "Court reconstruction based on feudal oath language.",
    affiliation: "imperial",
    tags: ["fealty", "loyalty", "service"]
  },
  {
    id: "ep2-ev-attestation",
    episodeId: "episode-2",
    title: "Attestation of the Reform Synods",
    shortDescription: "Magister Canon's sworn deposition on the reform's paper trail.",
    inspectText:
      "A scholar's deposition, sworn and sealed. Canon lists synods and decrees the way other men list debts — precisely, and expecting to be checked.",
    teachingPoint:
      "The case against lay investiture predates the quarrel by decades; a partisan source can still establish dated facts.",
    assetId: "attestation",
    sourceDocumentId: "ep2-src-attestation",
    sourceNote: "Sworn deposition, entered as a court exhibit.",
    affiliation: "papal",
    tags: ["reform", "synods", "deposition"]
  },
  {
    id: "ep2-ev-codex",
    episodeId: "episode-2",
    title: "Codex from the Lateran Registry",
    shortDescription: "Numbered claims copied from the pope's own registry, dated 1075.",
    inspectText:
      "Numbered claims in a court hand, copied from the registry at the Lateran. They read less like theology and more like statutes.",
    teachingPoint:
      "Gregory's claims were institutional, written, and numbered — including claims that touch crowns.",
    assetId: "dictatusPapae",
    sourceDocumentId: "ep2-src-dictatus",
    sourceNote: "Court copy from the papal registry, 1075.",
    affiliation: "papal",
    tags: ["registry", "claims", "papacy"]
  },
  {
    id: "ep2-ev-letter",
    episodeId: "episode-2",
    title: "The King's Letter",
    shortDescription: "Henry's letter to Gregory, written at Worms, January 1076.",
    inspectText:
      "The king's letter to the pope — or to the false monk, as the salutation insists. The fury is articulate. Every line is dated January 1076: after Worms, after everything.",
    teachingPoint:
      "Required reading; as presented evidence it teaches chronology and the difference between a party's words and proof.",
    assetId: "henryLetter",
    sourceDocumentId: "ep2-src-letter",
    sourceNote: "Court excerpts from the king's letter of January 1076.",
    affiliation: "imperial",
    tags: ["henry", "letter", "1076"]
  },
  {
    id: "ep2-ev-proclamation",
    episodeId: "episode-2",
    title: "Proclamation of the Assembly's Righteousness",
    shortDescription: "The assembly's public declaration of its own good faith.",
    inspectText:
      "Red wax, fine parchment, and a great many words for one idea: that the assembly judged rightly, on the assembly's own word.",
    teachingPoint: "A claim is not evidence for the claim — not even sealed in red wax.",
    assetId: "proclamation",
    sourceDocumentId: "ep2-src-proclamation",
    sourceNote: "Issued by the assembly of Worms, concerning itself.",
    affiliation: "imperial",
    tags: ["worms", "proclamation", "assertion"]
  }
];

export function getEvidence(evidenceId: string): Evidence | undefined {
  return evidence.find((item) => item.id === evidenceId);
}

export function getEpisodeEvidence(episodeId: string): Evidence[] {
  return evidence.filter((item) => item.episodeId === episodeId);
}

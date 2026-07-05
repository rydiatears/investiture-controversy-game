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
  }
];

export function getEvidence(evidenceId: string): Evidence | undefined {
  return evidence.find((item) => item.id === evidenceId);
}

export function getEpisodeEvidence(episodeId: string): Evidence[] {
  return evidence.filter((item) => item.episodeId === episodeId);
}

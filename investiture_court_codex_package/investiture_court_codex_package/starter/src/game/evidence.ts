import type { Evidence } from "./types";

export const evidenceDeck: Evidence[] = [
  {
    id: "ring_staff",
    title: "Ring and Staff",
    shortDescription: "Symbols used in the investiture of bishops.",
    fullText:
      "The ring and staff represented episcopal office. The dispute centered on whether a secular ruler could bestow these symbols.",
    sourceNote: "Use with: lay investiture, spiritual authority, Concordat of Worms.",
    tags: ["investiture", "symbols", "bishop"]
  },
  {
    id: "oath_fealty",
    title: "Oath of Fealty",
    shortDescription: "A bishop could owe loyalty and service to a ruler.",
    fullText:
      "A medieval bishop did not only perform religious duties. He could owe a ruler advice, material support, and obligations tied to lands and regalia.",
    sourceNote: "Use with: royal power, bishoprics, contradiction in Episode 1.",
    tags: ["fealty", "secular power", "bishop"]
  },
  {
    id: "bishopric_lands",
    title: "Map of Bishopric Lands",
    shortDescription: "Bishoprics controlled land, income, and local influence.",
    fullText:
      "A bishopric could include lands, rights, income, and responsibilities. That made the bishop politically important to kings and emperors.",
    tags: ["land", "income", "power"]
  },
  {
    id: "royal_service_ledger",
    title: "Royal Service Ledger",
    shortDescription: "A record of services owed to the ruler.",
    fullText:
      "The ledger lists court attendance, hospitality, financial obligations, and support expected from a bishopric.",
    tags: ["service", "administration", "imperial"]
  },
  {
    id: "dictatus_card",
    title: "Papal Claims Card",
    shortDescription: "Gregory VII's reforming side claimed broad papal authority.",
    fullText:
      "Gregory VII's supporters argued that the Church must be free from secular interference in spiritual appointments.",
    tags: ["papacy", "reform", "authority"]
  },
  {
    id: "henry_letter",
    title: "Henry's Denunciation",
    shortDescription: "Henry IV rejected Gregory VII's authority.",
    fullText:
      "Henry IV and supporting bishops challenged Gregory's legitimacy during the escalation of 1076.",
    tags: ["Henry IV", "Worms", "1076"]
  },
  {
    id: "excommunication_decree",
    title: "Excommunication Decree",
    shortDescription: "Gregory excommunicated and deposed Henry IV.",
    fullText:
      "Gregory VII responded to Henry's challenge by excommunicating and deposing him, intensifying the political crisis.",
    tags: ["Gregory VII", "excommunication", "1076"]
  },
  {
    id: "augsburg_notice",
    title: "Augsburg Assembly Notice",
    shortDescription: "German princes threatened action against Henry.",
    fullText:
      "Henry's trip to Canossa took place under intense pressure from German princes after the excommunication.",
    tags: ["Canossa", "princes", "politics"]
  },
  {
    id: "rudolf_anti_king",
    title: "Rudolf Elected Anti-King",
    shortDescription: "Canossa did not end the political crisis.",
    fullText:
      "After Canossa, opposition to Henry continued. Rudolf of Rheinfelden was elected as rival king by Henry's opponents.",
    tags: ["civil war", "Canossa", "Rudolf"]
  },
  {
    id: "concordat_draft",
    title: "Concordat Draft",
    shortDescription: "A compromise that separates spiritual office from secular regalia.",
    fullText:
      "The Concordat of Worms split the issue. The emperor gave up investiture with ring and staff, while retaining a role involving elections and secular regalia.",
    tags: ["Worms", "1122", "settlement"]
  }
];

export function getEvidence(id: string): Evidence | undefined {
  return evidenceDeck.find((item) => item.id === id);
}

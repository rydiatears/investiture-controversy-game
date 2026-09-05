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
,
  {
    id: "ep3-ev-resolution",
    episodeId: "episode-3",
    title: "Resolution of the Princes",
    shortDescription: "The German princes' sworn terms after the excommunication.",
    inspectText:
      "The princes' terms, sworn at Tribur: a tribunal at Augsburg, the pope invited to preside, and a clock running on the king's crown.",
    teachingPoint:
      "Henry's crossing had a political deadline; the pope was the appointed judge of the tribunal it preempted.",
    assetId: "augsburgNotice",
    sourceDocumentId: "ep3-src-resolution",
    sourceNote: "Prepared from the resolution of the princes at Tribur.",
    affiliation: "archive",
    tags: ["tribur", "princes", "deadline"]
  },
  {
    id: "ep3-ev-excommunication",
    episodeId: "episode-3",
    title: "Excommunication Decree",
    shortDescription: "The sentence of the Lenten synod, February 1076.",
    inspectText:
      "The sentence of the Lenten synod: the kingdom withdrawn, the oaths dissolved. The bond everything else in this case is trying to loose, keep, or survive.",
    teachingPoint: "What excommunication cost a king — the stakes under the penance.",
    assetId: "excommunication",
    sourceDocumentId: "ep3-src-excommunication",
    sourceNote: "Prepared from the sentence of the Lenten synod.",
    affiliation: "papal",
    tags: ["excommunication", "synod", "1076"]
  },
  {
    id: "ep3-ev-oath",
    episodeId: "episode-3",
    title: "The Oath at Canossa",
    shortDescription: "The king's sworn undertaking, sealed before the gate opened.",
    inspectText:
      "Sworn before the gate opened, sealed, and guaranteed — the countess's name is on it, and she keeps her documents. Short, formal, and heavier than it looks.",
    teachingPoint:
      "Terms were negotiated inside the absolution; the sacrament was real and so was the diplomacy.",
    assetId: "canossaOath",
    sourceDocumentId: "ep3-src-oath",
    sourceNote: "From the register of Pope Gregory, with the sureties' subscriptions.",
    affiliation: "mixed",
    tags: ["oath", "canossa", "sureties"]
  },
  {
    id: "ep3-ev-gregory-letter",
    episodeId: "episode-3",
    title: "The Pope's Letter to the Princes",
    shortDescription: "Gregory's own account of the three days, written within days.",
    inspectText:
      "Gregory's own account, written within days. It flatters him less than his friends' accounts flatter him — which is worth thinking about.",
    teachingPoint:
      "Gregory's own pen records his hesitation, his companions' accusations, and the reserved kingdom question. What complicates him is never an enemy's document.",
    assetId: "gregoryLetter",
    sourceDocumentId: "ep3-src-gregory-letter",
    sourceNote: "Prepared from the letter of Pope Gregory to the German princes.",
    affiliation: "papal",
    tags: ["gregory", "letter", "canossa"]
  },
  {
    id: "ep3-ev-hugh",
    episodeId: "episode-3",
    title: "Deposition of Abbot Hugh",
    shortDescription: "The eyewitness oath of Cluny's abbot.",
    inspectText:
      "An old man's careful oath: what he saw, only what he saw, and a first line that hands you his bias before you can hunt for it.",
    teachingPoint:
      "An affectionate partisan can still establish observed facts; the court weighs the love, it does not discard the eyes.",
    assetId: "hughDeposition",
    sourceDocumentId: "ep3-src-hugh",
    sourceNote: "Sworn before the court and entered as an exhibit.",
    affiliation: "mixed",
    tags: ["hugh", "cluny", "eyewitness"]
  },
  {
    id: "ep3-ev-rudolf",
    episodeId: "episode-3",
    title: "Dispatch from Forchheim",
    shortDescription: "Report of the princes' assembly, March 1077.",
    inspectText:
      "Less than seven weeks after the gate: a second king, raised according to custom, with Rome's legates standing in the hall. Dated March. Dates matter in this case.",
    teachingPoint:
      "The double-duty item: it defeats both sides' claims of an ending. Canossa closed a soul's case, not a kingdom's.",
    assetId: "rudolfNotice",
    sourceDocumentId: "ep3-src-rudolf",
    sourceNote: "Prepared from reports of the assembly at Forchheim.",
    affiliation: "archive",
    tags: ["forchheim", "rudolf", "anti-king"]
  },
  {
    id: "ep3-ev-chronicle",
    episodeId: "episode-3",
    title: "A Chronicler's Account of Canossa",
    shortDescription: "The dramatic account attached to the papal petition.",
    inspectText:
      "Snow melted by tears, a pope above all earthly things, Christendom triumphant. Stirring. The author was hundreds of miles away.",
    teachingPoint: "The false lead. Drama is not evidence, and no document can see inside a heart.",
    assetId: "chronicleLeaf",
    sourceDocumentId: "ep3-src-chronicle",
    sourceNote: "Attached to the papal party's petition.",
    affiliation: "papal",
    tags: ["chronicle", "canossa", "assertion"]
  }
,
  {
    id: "ep4-ev-extorted",
    episodeId: "episode-4",
    title: "The Privilege of 1111",
    shortDescription: "The imperial-maximal settlement, and how it was obtained.",
    inspectText:
      "Full investiture rights, granted in the pope's own hand — while the pope sat under guard. The parchment is flawless. The signature is the problem.",
    teachingPoint: "Coerced settlements do not hold; the imperial-maximal draft was tried and repudiated.",
    assetId: "extortedPrivilege",
    sourceDocumentId: "ep4-src-extorted",
    sourceNote: "Prepared from the privilege extorted at Ponte Mammolo.",
    affiliation: "imperial",
    tags: ["1111", "privilege", "coercion"]
  },
  {
    id: "ep4-ev-exchange",
    episodeId: "episode-4",
    title: "The Proposal of the Exchange",
    shortDescription: "The radical trade offered in 1111.",
    inspectText:
      "The Church gives up every acre and the crown gives up the ring. Read aloud at a coronation. Withdrawn before sunset. The margins are full of other men's handwriting, none of it calm.",
    teachingPoint:
      "The papal-maximal (radical purity) draft was tried and collapsed at first contact with the people who had to live under it.",
    assetId: "exchangeProposal",
    sourceDocumentId: "ep4-src-exchange",
    sourceNote: "Prepared from the proposal of Pope Paschal the Second.",
    affiliation: "papal",
    tags: ["1111", "exchange", "regalia"]
  },
  {
    id: "ep4-ev-record",
    episodeId: "episode-4",
    title: "The Sealed Findings of the Court",
    shortDescription: "The court's own three rulings, compiled.",
    inspectText:
      "Three cases, three findings, one hand — yours. The only document in this room the court will not let anyone argue with, including you.",
    teachingPoint: "The series-coherence item: the player consults their own prior verdicts mid-draft.",
    assetId: "courtRegister",
    sourceDocumentId: "ep4-src-record",
    sourceNote: "The register of the Court of Historical Memory.",
    affiliation: "archive",
    tags: ["findings", "register", "record"]
  },
  {
    id: "ep4-ev-imperial-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Imperial Counsel",
    shortDescription: "Otto's sworn statement of the crown's true interests.",
    inspectText:
      "What the crown must keep, what it can grieve and survive — in the Chancellor's own careful hand. Fifty years of statecraft, folded once.",
    teachingPoint: "Stated maximums are not red lines; the crown's treasure is the bond, not the ceremony.",
    assetId: "imperialMemorandum",
    sourceDocumentId: "ep4-src-imperial-lines",
    sourceNote: "Sworn before the court; not to be quoted to his own side.",
    affiliation: "imperial",
    tags: ["memorandum", "interests", "crown"]
  },
  {
    id: "ep4-ev-papal-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Papal Counsel",
    shortDescription: "Canon's sworn statement of the Church's true interests.",
    inspectText:
      "The claims that are the treasure and the claims that are only the box — sworn, sealed, and shorter than you would expect. Forty years of scholarship knows what to cut.",
    teachingPoint:
      "The reform's treasure is election, consecration, and the signs; the lands were never the sacrament.",
    assetId: "papalMemorandum",
    sourceDocumentId: "ep4-src-papal-lines",
    sourceNote: "Sworn before the court; not to be quoted to his own side.",
    affiliation: "papal",
    tags: ["memorandum", "interests", "reform"]
  }
];

export function getEvidence(evidenceId: string): Evidence | undefined {
  return evidence.find((item) => item.id === evidenceId);
}

export function getEpisodeEvidence(episodeId: string): Evidence[] {
  return evidence.filter((item) => item.episodeId === episodeId);
}

import type { Evidence } from "./types";

export const evidence: Evidence[] = [
  {
    id: "ep1-ring-staff",
    episodeId: "episode-1",
    title: "Ring and Staff",
    shortDescription: "Symbols given in a bishop's investiture ceremony.",
    inspectText:
      "The ring speaks of fidelity and the staff of a shepherd’s care. A king might hand them to a bishop-elect at investiture. Bishops conferred the sacrament of Holy Orders at his consecration.",
    teachingPoint:
      "Why did it matter whose hands gave the signs?",
    assetId: "ringStaff",
    sourceDocumentId: "ep1-ring-staff-source",
    affiliation: "mixed",
    tags: ["investiture", "bishop", "symbol"]
  },
  {
    id: "ep1-oath-fealty",
    episodeId: "episode-1",
    title: "Oath of Fealty",
    shortDescription: "A promise of loyalty and service tied to office and land.",
    inspectText:
      "Anselm promised counsel and service for the lands he held. A king depending on that service cared who would succeed him.",
    teachingPoint:
      "Which duties come from the land, and which would a bishop have even without it?",
    assetId: "oathFealty",
    sourceDocumentId: "ep1-oath-source",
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
      "Who looks after the bridge, collects the toll and hears the merchant’s case?",
    assetId: "bishopricLands",
    sourceDocumentId: "ep1-lands-source",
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
      "Hospitality, provisions, counsel and military service appear in the account for this bishopric.",
    teachingPoint:
      "The ledger shows how a bishopric could support government, travel, income, and political loyalty.",
    assetId: "royalServiceLedger",
    sourceDocumentId: "ep1-ledger-source",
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
    shortDescription: "Names and grievances from the bishops’ letter of January 1076.",
    inspectText:
      "Twenty-six bishops are named at the head of a letter renouncing obedience to Gregory. Beneath their names the court has copied their charge against him.",
    teachingPoint:
      "Which part of their own office did these bishops fear losing?",
    assetId: "wormsRoll",
    sourceDocumentId: "ep2-src-roll",
    affiliation: "imperial",
    tags: ["worms", "bishops", "signatures"]
  },
  {
    id: "ep2-ev-oath",
    episodeId: "episode-2",
    title: "Oath of Fealty",
    shortDescription: "The sworn bond between bishop and king, entered last case.",
    inspectText:
      "The promise made for Anselm’s lands, kept in the court’s files. Could a bishop who owed such service sit in judgment on a dispute involving the king?",
    teachingPoint:
      "How far can an example from one see take you at Worms?",
    assetId: "oathFealty",
    sourceDocumentId: "ep2-src-oath",
    affiliation: "imperial",
    tags: ["fealty", "loyalty", "service"]
  },
  {
    id: "ep2-ev-attestation",
    episodeId: "episode-2",
    title: "Attestation of the Reform Synods",
    shortDescription: "Magister Canon's sworn deposition on the reform's paper trail.",
    inspectText:
      "Canon has staked his reputation on the record of a council held in France long before Henry’s letter.",
    teachingPoint:
      "What date in Canon’s account can you check against a record from Reims?",
    assetId: "attestation",
    sourceDocumentId: "ep2-src-attestation",
    affiliation: "papal",
    tags: ["reform", "synods", "deposition"]
  },
  {
    id: "ep2-ev-codex",
    episodeId: "episode-2",
    title: "Codex from the Lateran Registry",
    shortDescription: "Numbered claims copied from the pope's own registry, dated 1075.",
    inspectText:
      "A list of twenty-seven propositions in the papal register. Four entries are marked for the court.",
    teachingPoint:
      "Which entries concern a ruler’s crown or his subjects’ oaths?",
    assetId: "dictatusPapae",
    sourceDocumentId: "ep2-src-dictatus",
    affiliation: "papal",
    tags: ["registry", "claims", "papacy"]
  },
  {
    id: "ep2-ev-letter",
    episodeId: "episode-2",
    title: "The King's Letter",
    shortDescription: "Henry's letter to Gregory, written at Worms, January 1076.",
    inspectText:
      "The king addresses Hildebrand by name. He will grant his opponent neither a title nor the right to sit in judgment on him.",
    teachingPoint:
      "What does it mean for a king to call himself anointed?",
    assetId: "henryLetter",
    sourceDocumentId: "ep2-src-letter",
    affiliation: "imperial",
    tags: ["henry", "letter", "1076"]
  },
  {
    id: "ep2-ev-proclamation",
    episodeId: "episode-2",
    title: "Proclamation of the Assembly's Righteousness",
    shortDescription: "A fictional declaration in defense of the assembly.",
    inspectText:
      "Red wax, fine parchment, and a great many words for one idea: that the assembly judged rightly, on the assembly's own word.",
    teachingPoint: "A claim is not evidence for the claim — not even sealed in red wax.",
    assetId: "proclamation",
    sourceDocumentId: "ep2-src-proclamation",
    affiliation: "imperial",
    tags: ["worms", "proclamation", "assertion"]
  }
,
  {
    id: "ep3-ev-resolution",
    episodeId: "episode-3",
    title: "Resolution of the Princes",
    shortDescription: "The princes’ plans after Henry’s excommunication.",
    inspectText:
      "A meeting at Augsburg. A deadline for lifting the ban. The court has put the two dates on one page.",
    teachingPoint:
      "Which of the two would come first?",
    assetId: "augsburgNotice",
    sourceDocumentId: "ep3-src-resolution",
    affiliation: "archive",
    tags: ["tribur", "princes", "deadline"]
  },
  {
    id: "ep3-ev-excommunication",
    episodeId: "episode-3",
    title: "Excommunication Decree",
    shortDescription: "The sentence of the Lenten synod, February 1076.",
    inspectText:
      "Gregory appeals to the power of the keys, binds Henry with excommunication and declares him deprived of his kingdoms. He releases Henry’s subjects from their oaths.",
    teachingPoint: "What did the sentence mean for Henry as a Christian? What else did Gregory declare about him as king?",
    assetId: "excommunication",
    sourceDocumentId: "ep3-src-excommunication",
    affiliation: "papal",
    tags: ["excommunication", "synod", "1076"]
  },
  {
    id: "ep3-ev-oath",
    episodeId: "episode-3",
    title: "The Oath at Canossa",
    shortDescription: "The promises Henry made at Canossa.",
    inspectText:
      "The countess brings a copy of Henry’s promises. Gregory’s covering letter names her among those who vouched for him.",
    teachingPoint:
      "Whose quarrel must Henry answer for once he leaves Canossa?",
    assetId: "canossaOath",
    sourceDocumentId: "ep3-src-oath",
    affiliation: "mixed",
    tags: ["oath", "canossa", "sureties"]
  },
  {
    id: "ep3-ev-gregory-letter",
    episodeId: "episode-3",
    title: "The Pope's Letter to the Princes",
    shortDescription: "Gregory's own account of the three days, written within days.",
    inspectText:
      "Gregory describes Henry’s promise to amend his life, the pleas of those around him and Henry’s return to communion with the Church.",
    teachingPoint:
      "Which questions remained open after the ban was lifted?",
    assetId: "gregoryLetter",
    sourceDocumentId: "ep3-src-gregory-letter",
    affiliation: "papal",
    tags: ["gregory", "letter", "canossa"]
  },
  {
    id: "ep3-ev-hugh",
    episodeId: "episode-3",
    title: "Deposition of Abbot Hugh",
    shortDescription: "An imagined interview with a participant at Canossa.",
    inspectText:
      "Hugh gives you a reason to weigh his words in the first line of his testimony.",
    teachingPoint:
      "Compare Hugh’s account with what Gregory himself put in writing.",
    assetId: "hughDeposition",
    sourceDocumentId: "ep3-src-hugh",
    affiliation: "mixed",
    tags: ["hugh", "cluny", "eyewitness"]
  },
  {
    id: "ep3-ev-rudolf",
    episodeId: "episode-3",
    title: "Dispatch from Forchheim",
    shortDescription: "Report of the princes' assembly, March 1077.",
    inspectText:
      "Rudolf of Swabia has been elected king. Papal legates were present at Forchheim. The courier’s news is dated March 1077.",
    teachingPoint:
      "Whose position was still uncertain when this news arrived?",
    assetId: "rudolfNotice",
    sourceDocumentId: "ep3-src-rudolf",
    affiliation: "archive",
    tags: ["forchheim", "rudolf", "anti-king"]
  },
  {
    id: "ep3-ev-chronicle",
    episodeId: "episode-3",
    title: "A Chronicler's Account of Canossa",
    shortDescription: "An invented chronicle attached to the papal petition.",
    inspectText:
      "The chronicler gives us miraculous snow, perfect agreement and a pope finished with the quarrel. He was far from Canossa.",
    teachingPoint: "How does this story compare with Gregory’s own account?",
    assetId: "chronicleLeaf",
    sourceDocumentId: "ep3-src-chronicle",
    affiliation: "papal",
    tags: ["chronicle", "canossa", "assertion"]
  }
,
  {
    id: "ep4-ev-extorted",
    episodeId: "episode-4",
    title: "The Privilege of 1111",
    shortDescription: "Paschal II’s concession to Henry V in April 1111.",
    inspectText:
      "Henry V had taken Paschal prisoner. During his captivity, Paschal granted the king the right to invest bishops and abbots.",
    teachingPoint: "What might happen to a concession once the prisoner goes free?",
    assetId: "extortedPrivilege",
    sourceDocumentId: "ep4-src-extorted",
    affiliation: "imperial",
    tags: ["1111", "privilege", "coercion"]
  },
  {
    id: "ep4-ev-exchange",
    episodeId: "episode-4",
    title: "The Proposal of the Exchange",
    shortDescription: "The radical trade offered in 1111.",
    inspectText:
      "In February 1111 Paschal proposed that bishops surrender rights held from the crown. Henry was to surrender investiture. The proposal collapsed amid protests before the planned coronation.",
    teachingPoint:
      "Which lands would still belong to churches under this proposal?",
    assetId: "exchangeProposal",
    sourceDocumentId: "ep4-src-exchange",
    affiliation: "papal",
    tags: ["1111", "exchange", "regalia"]
  },
  {
    id: "ep4-ev-record",
    episodeId: "episode-4",
    title: "The Sealed Findings of the Court",
    shortDescription: "The court's own three rulings, compiled.",
    inspectText:
      "Three cases. Three findings. Otto and Canon have both left fingerprints on this page.",
    teachingPoint: "Which part of each finding must your draft protect?",
    assetId: "courtRegister",
    sourceDocumentId: "ep4-src-record",
    affiliation: "archive",
    tags: ["findings", "register", "record"]
  },
  {
    id: "ep4-ev-imperial-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Imperial Counsel",
    shortDescription: "Otto's sworn statement of the crown's true interests.",
    inspectText:
      "The emperor wants to know who owes service and hospitality for the lands. Otto suggests the crown could grant them with a different sign.",
    teachingPoint: "Why would the emperor care when the bishop receives the regalia?",
    assetId: "imperialMemorandum",
    sourceDocumentId: "ep4-src-imperial-lines",
    affiliation: "imperial",
    tags: ["memorandum", "interests", "crown"]
  },
  {
    id: "ep4-ev-papal-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Papal Counsel",
    shortDescription: "Canon's sworn statement of the Church's true interests.",
    inspectText:
      "Canon asks for free election, free consecration and an end to royal investiture with ring and staff. He would allow the emperor to witness the election.",
    teachingPoint:
      "When would a witness become the man who chooses the bishop?",
    assetId: "papalMemorandum",
    sourceDocumentId: "ep4-src-papal-lines",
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

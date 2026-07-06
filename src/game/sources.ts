import type { SourceDocument } from "./types";

export const sourceDocuments: SourceDocument[] = [
  {
    id: "ep1-ring-staff-source",
    episodeId: "episode-1",
    title: "Rite for the Investing of a Bishop",
    artifactType: "codex",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "This reconstruction, prepared for the court, follows the form of investiture rites recorded in imperial ceremonial books.",
    citation: "Prepared by the court's archivists from medieval investiture rite descriptions.",
    evidenceId: "ep1-ring-staff",
    keyIdea: "The rite gives sacred symbols — and it is the king's hands that give them.",
    excerpt: [
      {
        id: "rite-1",
        isKey: true,
        text: "Let the king place the ring upon his hand, saying: receive this ring, as a seal of faith."
      },
      {
        id: "rite-2",
        isKey: true,
        glossaryTerms: ["committed"],
        text: "Let the staff be given into his hand, that he may be shepherd to the people committed to him."
      }
    ],
    glossary: {
      committed: "Entrusted to a person's care and authority."
    }
  },
  {
    id: "ep1-oath-source",
    episodeId: "episode-1",
    title: "Oath Formula for a Bishop's Lands",
    artifactType: "scroll",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "This reconstruction, prepared for the court, summarizes the kind of loyalty language that could connect office, land, and royal service.",
    citation: "Prepared by the court's archivists from medieval oath and vassalage formulas.",
    evidenceId: "ep1-oath-fealty",
    keyIdea: "The oath connects a bishop's office to loyalty and service.",
    excerpt: [
      {
        id: "oath-1",
        text: "I will be faithful in counsel and aid concerning the lands committed to my office.",
        isKey: true,
        glossaryTerms: ["counsel"]
      },
      {
        id: "oath-2",
        text: "I will not knowingly work against the peace or rights of the lord from whom these temporal holdings are received.",
        isKey: true,
        glossaryTerms: ["temporal holdings"]
      }
    ],
    glossary: {
      counsel: "Advice or attendance owed to a ruler's court.",
      "temporal holdings": "Lands or rights connected to worldly political power rather than spiritual authority alone."
    }
  },
  {
    id: "ep1-lands-source",
    episodeId: "episode-1",
    title: "Bishopric Lands Inventory",
    artifactType: "scroll",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "This reconstruction, prepared for the court, describes the kinds of resources that could belong to a bishopric.",
    citation: "Prepared by the court's archivists from medieval episcopal landholding records.",
    evidenceId: "ep1-bishopric-lands",
    keyIdea: "A bishopric could contain land, income, courts, and local influence.",
    excerpt: [
      {
        id: "lands-1",
        text: "The bishopric includes farms, mills, market tolls, and the right to hear certain local disputes.",
        isKey: true,
        glossaryTerms: ["tolls"]
      },
      {
        id: "lands-2",
        text: "Its holder can influence townspeople, tenants, knights, and neighboring lords.",
        isKey: true
      }
    ],
    glossary: {
      tolls: "Fees collected for trade, markets, bridges, roads, or other local rights."
    }
  },
  {
    id: "ep1-ledger-source",
    episodeId: "episode-1",
    title: "Royal Service Ledger",
    artifactType: "scroll",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "This reconstruction, prepared for the court, records the practical services a ruler might expect from a bishopric.",
    citation: "Prepared by the court's archivists from medieval royal service and administrative records.",
    evidenceId: "ep1-royal-service-ledger",
    keyIdea: "A bishopric could support royal government in practical ways.",
    excerpt: [
      {
        id: "ledger-1",
        text: "The bishopric shall provide lodging for royal messengers and send counsel to the court when summoned.",
        isKey: true,
        glossaryTerms: ["summoned"]
      },
      {
        id: "ledger-2",
        text: "Income from its lands may help sustain roads, records, and service owed to the royal household.",
        isKey: true
      }
    ],
    glossary: {
      summoned: "Called officially to attend or serve."
    }
  }
,
  {
    id: "ep2-src-dictatus",
    episodeId: "episode-2",
    title: "From the Registry of Pope Gregory VII",
    artifactType: "codex",
    historicalDate: "Registry of Gregory VII, 1075",
    sourceNote:
      "Prepared for the court from the registry of Pope Gregory the Seventh, set down in the year 1075 — twenty-seven claims in all. Four are reproduced here. The court's copyists attest the excerpts are faithful.",
    citation: "Prepared by the court's archivists from the registry of Pope Gregory the Seventh, 1075.",
    evidenceId: "ep2-ev-codex",
    keyIdea: "The pope's claims were written, numbered — and two of them reach crowns.",
    excerpt: [
      {
        id: "dictatus-1",
        glossaryTerms: ["pontiff"],
        text: "That the Roman pontiff alone can with right be called universal."
      },
      {
        id: "dictatus-2",
        glossaryTerms: ["depose"],
        text: "That he alone may depose or reinstate bishops."
      },
      {
        id: "dictatus-3",
        isKey: true,
        text: "That it may be permitted to him to depose emperors."
      },
      {
        id: "dictatus-4",
        isKey: true,
        text: "That he himself may be judged by no one."
      }
    ],
    glossary: {
      pontiff: "The bishop of Rome; the pope.",
      depose: "To remove from office."
    }
  },
  {
    id: "ep2-src-letter",
    episodeId: "episode-2",
    title: "The Letter of King Henry, Worms, January 1076",
    artifactType: "letter",
    historicalDate: "Worms, January 1076",
    sourceNote:
      "Prepared from the letter of King Henry the Fourth to Pope Gregory the Seventh, written at Worms after the assembly of bishops. The excerpts are faithful. The full letter is longer, and angrier.",
    citation: "Prepared by the court's archivists from the letter of King Henry the Fourth to Gregory the Seventh.",
    evidenceId: "ep2-ev-letter",
    keyIdea: "The king's answer — anointed kingship, judged by God alone — dated after Worms.",
    excerpt: [
      {
        id: "letter-1",
        isKey: true,
        glossaryTerms: ["Hildebrand"],
        text:
          "Henry, king not through usurpation but through the holy ordination of God, to Hildebrand, at present not pope but false monk."
      },
      {
        id: "letter-2",
        isKey: true,
        glossaryTerms: ["anointed"],
        text:
          "You have dared to touch me — who, though unworthy, am among the anointed of the Lord, and who, according to the tradition of the holy Fathers, am to be judged by God alone."
      },
      {
        id: "letter-3",
        text: "Descend, descend, to be damned throughout the ages."
      }
    ],
    glossary: {
      Hildebrand: "Gregory's name before he became pope; using it refuses him the papal title.",
      anointed: "Consecrated with holy oil at coronation; kings held that this made their office sacred."
    }
  },
  {
    id: "ep2-src-attestation",
    episodeId: "episode-2",
    title: "Deposition of Magister Canon",
    artifactType: "scroll",
    historicalDate: "Sworn this term",
    sourceNote:
      "The sworn deposition of Magister Canon, scholar of the papal court, reduced to writing and entered as an exhibit. The court reminds the reader: a deposition swears to facts; the deponent's loyalties are on his sleeve.",
    citation: "The deposition of Magister Canon, sworn before the court and entered as an exhibit.",
    evidenceId: "ep2-ev-attestation",
    keyIdea: "The reform decrees are dated decades before the quarrel.",
    excerpt: [
      {
        id: "attestation-1",
        glossaryTerms: ["synod"],
        text:
          "I attest that in the year 1049, Pope Leo the Ninth held synod at Reims, where bishops were made to declare how they had come by their offices — and some fled rather than answer."
      },
      {
        id: "attestation-2",
        isKey: true,
        glossaryTerms: ["simony"],
        text:
          "I attest that decrees against simony, the buying of holy office, and against investiture by lay hands were renewed at Roman synods through all the years of my study — long before the present quarrel had a name."
      },
      {
        id: "attestation-3",
        isKey: true,
        text:
          "Of the rightness of these decrees I say nothing here. I attest that they exist, that they are dated, and that they are older than the king's letter by a generation."
      }
    ],
    glossary: {
      synod: "A formal council of churchmen.",
      simony: "Buying or selling church office, named for Simon Magus."
    }
  },
  {
    id: "ep2-src-roll",
    episodeId: "episode-2",
    title: "The Subscription Roll of Worms",
    artifactType: "scroll",
    historicalDate: "Worms, January 1076",
    sourceNote:
      "The subscription roll of the assembly at Worms, January 1076, as preserved: the bishops who renounced obedience to Gregory, each name beside his see. The court's clerk has annotated how each see was filled.",
    citation: "Prepared from the subscription roll of the assembly at Worms, with the court clerk's annotations.",
    evidenceId: "ep2-ev-roll",
    keyIdea: "The sees of Worms were filled by royal investiture.",
    excerpt: [
      {
        id: "roll-1",
        glossaryTerms: ["subscribe"],
        text:
          "Siegfried of Mainz. William of Utrecht. Otto of Constance — with more than a score beside, each subscribing renunciation of the monk Hildebrand."
      },
      {
        id: "roll-2",
        isKey: true,
        glossaryTerms: ["see"],
        text:
          "Clerk's annotation: of the sees subscribing, the greater part were filled by royal investiture within living memory — several by the present king's own hand."
      }
    ],
    glossary: {
      see: "The seat and territory of a bishop's office.",
      subscribe: "To sign one's name beneath a document."
    }
  },
  {
    id: "ep2-src-oath",
    episodeId: "episode-2",
    title: "Oath Formula for a Bishop's Lands",
    artifactType: "scroll",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "This reconstruction, prepared for the court, summarizes the kind of loyalty language that could connect office, land, and royal service.",
    citation: "Prepared by the court's archivists from medieval oath and vassalage formulas.",
    evidenceId: "ep2-ev-oath",
    keyIdea: "The oath connects a bishop's office to loyalty and service.",
    excerpt: [
      {
        id: "ep2-oath-1",
        text: "I will be faithful in counsel and aid concerning the lands committed to my office.",
        isKey: true,
        glossaryTerms: ["counsel"]
      },
      {
        id: "ep2-oath-2",
        text: "I will not knowingly work against the peace or rights of the lord from whom these temporal holdings are received.",
        isKey: true,
        glossaryTerms: ["temporal holdings"]
      }
    ],
    glossary: {
      counsel: "Advice or attendance owed to a ruler's court.",
      "temporal holdings": "Lands or rights connected to worldly political power rather than spiritual authority alone."
    }
  },
  {
    id: "ep2-src-proclamation",
    episodeId: "episode-2",
    title: "Proclamation of the Assembly",
    artifactType: "scroll",
    historicalDate: "Worms, January 1076",
    sourceNote:
      "Issued at Worms by the assembly, proclaiming its own judgment. Entered so that the reader may see what assertion looks like when it dresses as proof.",
    citation: "Issued by the assembly of Worms, concerning itself. Entered without endorsement.",
    evidenceId: "ep2-ev-proclamation",
    keyIdea: "The assembly's only witness for itself is itself.",
    excerpt: [
      {
        id: "proclamation-1",
        text: "Let all Christendom know that the bishops here gathered have judged rightly, freely, and in the fear of God alone."
      },
      {
        id: "proclamation-2",
        isKey: true,
        glossaryTerms: ["witness"],
        text: "No man among us was moved by favor, by fear, or by worldly good — as we ourselves do witness."
      }
    ],
    glossary: {
      witness: "As used here: the signers vouching for themselves; the document's only source is its own authors."
    }
  }
];

export function getSourceDocument(sourceDocumentId: string): SourceDocument | undefined {
  return sourceDocuments.find((source) => source.id === sourceDocumentId);
}

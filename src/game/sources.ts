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
];

export function getSourceDocument(sourceDocumentId: string): SourceDocument | undefined {
  return sourceDocuments.find((source) => source.id === sourceDocumentId);
}

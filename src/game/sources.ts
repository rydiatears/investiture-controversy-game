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
,
  {
    id: "ep3-src-resolution",
    episodeId: "episode-3",
    title: "Resolution of the Princes at Tribur",
    artifactType: "scroll",
    historicalDate: "Tribur, October 1076",
    sourceNote:
      "Prepared from the resolution of the German princes at Tribur, October 1076, after the king's excommunication. The court's copyists attest the excerpts faithful.",
    citation: "Prepared by the court's archivists from the resolution of the princes at Tribur.",
    evidenceId: "ep3-ev-resolution",
    keyIdea: "The princes set a tribunal, a judge, and a deadline on the crown.",
    excerpt: [
      {
        id: "ep3-resolution-1",
        isKey: true,
        glossaryTerms: ["the Purification"],
        text:
          "That the king shall present himself at Augsburg at the feast of the Purification, there to answer the charges of the princes, the lord pope being invited to preside in judgment."
      },
      {
        id: "ep3-resolution-2",
        isKey: true,
        glossaryTerms: ["anathema"],
        text:
          "That if he remain bound by anathema a year and a day from its pronouncement, his royal dignity shall be held forfeit, and the princes freed to choose another."
      }
    ],
    glossary: {
      "the Purification": "The feast of February 2, called Candlemas.",
      anathema: "The formal bond of excommunication."
    }
  },
  {
    id: "ep3-src-excommunication",
    episodeId: "episode-3",
    title: "Sentence of the Lenten Synod",
    artifactType: "scroll",
    historicalDate: "Rome, Lent 1076",
    sourceNote:
      "Prepared from the sentence pronounced by Pope Gregory at the Lenten synod of Rome, February 1076, in answer to the king's letter from Worms.",
    citation: "Prepared by the court's archivists from the sentence of the Lenten synod.",
    evidenceId: "ep3-ev-excommunication",
    keyIdea: "The bond: kingdom withdrawn, oaths dissolved.",
    excerpt: [
      {
        id: "ep3-excomm-1",
        glossaryTerms: ["synod"],
        text:
          "I deprive King Henry, son of the emperor Henry, who has risen against the Church with unheard-of arrogance, of the government of the whole kingdom of the Germans and of Italy."
      },
      {
        id: "ep3-excomm-2",
        isKey: true,
        glossaryTerms: ["absolve"],
        text: "And I absolve all Christians from the bond of the oath which they have made or shall make to him."
      }
    ],
    glossary: {
      absolve: "As used here: to release from a sworn obligation.",
      synod: "A formal council of churchmen."
    }
  },
  {
    id: "ep3-src-oath",
    episodeId: "episode-3",
    title: "The Undertaking Sworn at Canossa",
    artifactType: "scroll",
    historicalDate: "Canossa, January 1077",
    sourceNote:
      "Prepared from the register of Pope Gregory: the undertaking sworn by the king before the gate was opened, with the names of the sureties who guaranteed it.",
    citation: "Prepared from the register of Pope Gregory the Seventh, with the sureties' subscriptions.",
    evidenceId: "ep3-ev-oath",
    keyIdea: "Sworn terms preceded the absolution — and third parties guaranteed them.",
    excerpt: [
      {
        id: "ep3-oath-1",
        isKey: true,
        text:
          "I, Henry, king: within the term the lord pope shall set, I will either do justice according to his judgment, concerning the complaint of the archbishops, bishops, dukes, and princes of the German kingdom — or I will make peace according to his counsel."
      },
      {
        id: "ep3-oath-2",
        isKey: true,
        glossaryTerms: ["surety"],
        text:
          "And for the fulfillment of this, the lady countess Matilda and the lord abbot Hugh of Cluny stand as sureties, with others whose names are subscribed."
      }
    ],
    glossary: {
      surety: "One who guarantees another's promise with their own standing."
    }
  },
  {
    id: "ep3-src-gregory-letter",
    episodeId: "episode-3",
    title: "The Pope's Letter to the German Princes",
    artifactType: "letter",
    historicalDate: "Canossa, January 1077",
    sourceNote:
      "Prepared from the letter of Pope Gregory to the princes of the German kingdom, written within days of the events at Canossa, giving his own account of them.",
    citation: "Prepared by the court's archivists from the letter of Pope Gregory to the German princes.",
    evidenceId: "ep3-ev-gregory-letter",
    keyIdea: "His own pen: the tears, the accusations of cruelty, and the kingdom question reserved.",
    excerpt: [
      {
        id: "ep3-gletter-1",
        glossaryTerms: ["apostolic"],
        text:
          "For three days, before the gate of the castle, having laid aside all royal apparel, barefoot and clad in wool, he ceased not with many tears to beseech the apostolic help and comfort."
      },
      {
        id: "ep3-gletter-2",
        isKey: true,
        text:
          "All who were present were moved to such pity that they interceded for him with prayers and tears, wondering at the unaccustomed hardness of our heart. Some even cried out that we showed not the gravity of a pontiff but the cruelty of a tyrant."
      },
      {
        id: "ep3-gletter-3",
        isKey: true,
        glossaryTerms: ["communion"],
        text:
          "At length, overcome by his persistence and by the entreaties of all present, we loosed the bond of anathema and received him again into the grace of communion. But concerning the affair of the kingdom, we have deferred judgment, until a fuller hearing may be had."
      }
    ],
    glossary: {
      apostolic: "Belonging to the office of the pope, successor of the apostle Peter.",
      communion: "Full membership in the Church's sacramental life."
    }
  },
  {
    id: "ep3-src-hugh",
    episodeId: "episode-3",
    title: "Deposition of Abbot Hugh of Cluny",
    artifactType: "scroll",
    historicalDate: "Sworn this term",
    sourceNote:
      "The sworn deposition of Hugh, abbot of Cluny, reduced to writing and entered as an exhibit. The court reminds the reader: the deponent is godfather to one party and friend of forty years to the other. He says so himself, in his first line.",
    citation: "The deposition of Hugh, abbot of Cluny, sworn before the court and entered as an exhibit.",
    evidenceId: "ep3-ev-hugh",
    keyIdea: "An eyewitness who declares his love first, and attests only what he saw.",
    excerpt: [
      {
        id: "ep3-hugh-1",
        text: "I attest first that I love both men in this cause, and the reader shall weigh all that follows accordingly."
      },
      {
        id: "ep3-hugh-2",
        glossaryTerms: ["deposition"],
        text:
          "I attest that I saw the king barefoot and in wool before the gate through three days of January, and that his weeping was, in my judgment, true weeping — and I have heard confessions for forty years."
      },
      {
        id: "ep3-hugh-3",
        isKey: true,
        glossaryTerms: ["counsel"],
        text:
          "I attest that within the walls, counsel was taken and taken again; that words passed between hall and gate; and that the lord pope decided neither quickly, nor easily, nor alone."
      },
      {
        id: "ep3-hugh-4",
        isKey: true,
        text: "Of what moved either heart, I attest nothing. I attest what I saw."
      }
    ],
    glossary: {
      deposition: "Sworn testimony reduced to writing.",
      counsel: "Formal advice and deliberation."
    }
  },
  {
    id: "ep3-src-rudolf",
    episodeId: "episode-3",
    title: "Dispatch from the Assembly at Forchheim",
    artifactType: "scroll",
    historicalDate: "Forchheim, March 1077",
    sourceNote:
      "Prepared from reports of the assembly of the German princes at Forchheim, March 1077 — less than seven weeks after the events at Canossa.",
    citation: "Prepared from reports of the assembly of the princes at Forchheim.",
    evidenceId: "ep3-ev-rudolf",
    keyIdea: "Less than seven weeks later: a rival king, and Rome saying neither yes nor no.",
    excerpt: [
      {
        id: "ep3-rudolf-1",
        glossaryTerms: ["anti-king"],
        text:
          "The princes of the German kingdom, assembled at Forchheim, have elected Rudolf, duke of Swabia, to be king of the Germans, and he has been raised according to custom."
      },
      {
        id: "ep3-rudolf-2",
        isKey: true,
        glossaryTerms: ["legate"],
        text:
          "The legates of the lord pope were present at the assembly. The lord pope has neither confirmed nor condemned the election, reserving judgment between the two kings."
      }
    ],
    glossary: {
      legate: "An official representative of the pope.",
      "anti-king": "A rival king raised against a reigning one."
    }
  },
  {
    id: "ep3-src-chronicle",
    episodeId: "episode-3",
    title: "A Chronicler's Account of Canossa",
    artifactType: "scroll",
    historicalDate: "Written far away, and later",
    sourceNote:
      "The account attached to the papal party's petition, by a chronicler writing at a great distance from the events. Entered so that the reader may compare what a story becomes when it travels.",
    citation: "Attached to the papal party's petition. Entered for comparison, not for proof.",
    evidenceId: "ep3-ev-chronicle",
    keyIdea: "The story as it traveled: grander, simpler, and further from the snow.",
    excerpt: [
      {
        id: "ep3-chronicle-1",
        text:
          "Barefoot upon the ice stood the king, fasting from all food, three days and three nights, until the very snow was melted by his tears."
      },
      {
        id: "ep3-chronicle-2",
        isKey: true,
        glossaryTerms: ["chronicler"],
        text:
          "And the lord pope, moved by mercy alone, with no thought of earthly things, raised him up — and all Christendom knew the triumph of Peter over the pride of kings."
      }
    ],
    glossary: {
      chronicler: "A writer of historical accounts, often compiling reports at second or third hand."
    }
  }
,
  {
    id: "ep4-src-extorted",
    episodeId: "episode-4",
    title: "The Privilege of 1111",
    artifactType: "scroll",
    historicalDate: "Ponte Mammolo, April 1111",
    sourceNote:
      "Prepared from the privilege granted at Ponte Mammolo, April 1111, while Pope Paschal was held under the king's guard. The court enters the circumstance beside the text, because the circumstance is the text's undoing.",
    citation: "Prepared by the court's archivists from the privilege extorted at Ponte Mammolo.",
    evidenceId: "ep4-ev-extorted",
    keyIdea: "The imperial-maximal settlement — flawless parchment, coerced signature, repudiated within the year.",
    excerpt: [
      {
        id: "ep4-extorted-1",
        isKey: true,
        glossaryTerms: ["privilege"],
        text:
          "That the king shall invest the bishops and abbots of his kingdom with ring and staff, freely elected though they be, and that none shall be consecrated until so invested."
      },
      {
        id: "ep4-extorted-2",
        glossaryTerms: ["Ponte Mammolo"],
        text: "Court's annotation: granted by the lord pope of his own free will — the guard at the door notwithstanding."
      }
    ],
    glossary: {
      privilege: "A formal grant of rights; here, one made under duress.",
      "Ponte Mammolo": "The bridge outside Rome where the captive pope's grant was sworn."
    }
  },
  {
    id: "ep4-src-exchange",
    episodeId: "episode-4",
    title: "The Proposal of the Exchange, February 1111",
    artifactType: "scroll",
    historicalDate: "Rome, February 1111",
    sourceNote:
      "Prepared from the proposal of Pope Paschal, offered before the coronation of 1111: the Church to surrender the regalia entire, the crown to surrender investiture. Read aloud once. The reading is the story.",
    citation: "Prepared by the court's archivists from the proposal of Pope Paschal the Second.",
    evidenceId: "ep4-ev-exchange",
    keyIdea: "The papal-maximal settlement — read aloud at a coronation, dead before sunset.",
    excerpt: [
      {
        id: "ep4-exchange-1",
        isKey: true,
        glossaryTerms: ["regalia"],
        text:
          "Let the churches restore to the crown the cities, duchies, tolls, courts, and all regalia whatsoever held of the kingdom; and let the bishops live as the Church first lived, upon tithes and offerings."
      },
      {
        id: "ep4-exchange-2",
        glossaryTerms: ["tithes"],
        text: "And let the king renounce forever the investiture of bishops, that the Church may be free."
      },
      {
        id: "ep4-exchange-3",
        isKey: true,
        text:
          "Court's annotation: read aloud at the coronation, the assembled bishops and princes rose in tumult; the proposal was withdrawn the same day, and the negotiation collapsed into the captivity from which the Privilege was afterward extorted."
      }
    ],
    glossary: {
      regalia: "The lands, revenues, courts, and secular rights attached to a bishopric, held of the crown.",
      tithes: "The tenth part of produce or income owed to the church."
    }
  },
  {
    id: "ep4-src-record",
    episodeId: "episode-4",
    title: "The Sealed Findings of the Court of Historical Memory",
    artifactType: "codex",
    historicalDate: "Entered across three cases",
    sourceNote:
      "The court's own register: the operative findings of the three cases previously heard, compiled for the drafter's use. These lines are already sealed. They are not evidence to be weighed. They are ground to be built on.",
    citation: "The register of the Court of Historical Memory, compiled by its own clerks.",
    evidenceId: "ep4-ev-record",
    keyIdea: "Three sealed findings: the ground the draft must be built on.",
    excerpt: [
      {
        id: "ep4-record-1",
        isKey: true,
        glossaryTerms: ["operative finding"],
        text:
          "First case: the rite that made a man a shepherd of souls made him, in the same hour, a sworn man of the king. Two promises, one ceremony."
      },
      {
        id: "ep4-record-2",
        isKey: true,
        text:
          "Second case: the doctrine was old; its use was new. Crown and altar each claimed the office with real authority, from real institutions."
      },
      {
        id: "ep4-record-3",
        isKey: true,
        text:
          "Third case: a true absolution, sought under a deadline, granted on terms, followed by a war. Neither side could simply win, and neither side's story truly ended."
      }
    ],
    glossary: {
      "operative finding": "The part of a ruling that binds what comes after."
    }
  },
  {
    id: "ep4-src-imperial-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Imperial Counsel",
    artifactType: "letter",
    historicalDate: "Sworn this term",
    sourceNote:
      "The sworn memorandum of Chancellor Otto, counsel to the imperial envoy, stating the crown's interests for the drafter's use. Sworn to the court; not to be quoted to his own side.",
    citation: "The memorandum of Chancellor Otto, sworn before the court and entered as an exhibit.",
    evidenceId: "ep4-ev-imperial-lines",
    keyIdea: "The crown's treasure is the bond, not the ceremony.",
    excerpt: [
      {
        id: "ep4-imperial-1",
        isKey: true,
        glossaryTerms: ["consecration"],
        text:
          "The crown must keep: the sworn bond of the men who hold imperial lands; the counsel and service of the bishops; and certain knowledge, before consecration where the kingdom's need is greatest, of who holds what of the empire."
      },
      {
        id: "ep4-imperial-2",
        isKey: true,
        glossaryTerms: ["memorandum"],
        text:
          "The crown can grieve and survive: the ring, the staff, and every ceremony that touches the soul and not the soil. The symbols were never the treasure."
      }
    ],
    glossary: {
      memorandum: "A formal written statement of position.",
      consecration: "The sacramental act that makes a man a bishop."
    }
  },
  {
    id: "ep4-src-papal-lines",
    episodeId: "episode-4",
    title: "Memorandum of the Papal Counsel",
    artifactType: "letter",
    historicalDate: "Sworn this term",
    sourceNote:
      "The sworn memorandum of Magister Canon, counsel to the papal envoy, stating the Church's interests for the drafter's use. Sworn to the court; not to be quoted to his own side.",
    citation: "The memorandum of Magister Canon, sworn before the court and entered as an exhibit.",
    evidenceId: "ep4-ev-papal-lines",
    keyIdea: "The reform's treasure is election, consecration, and the signs; the lands were never the sacrament.",
    excerpt: [
      {
        id: "ep4-papal-1",
        isKey: true,
        glossaryTerms: ["canonical election"],
        text:
          "The Church must keep: free canonical election; free consecration; and the ring and staff in spiritual hands alone, forever. These three are the reform. They are not for sale, for trade, or for softening."
      },
      {
        id: "ep4-papal-2",
        isKey: true,
        glossaryTerms: ["scepter"],
        text:
          "The Church can concede with honor: the king's presence at elections, for presence is not appointment; and the regalia from the king's hand by some sign that is not the ring — for the lands were never the sacrament."
      }
    ],
    glossary: {
      "canonical election": "The choosing of a bishop by the clergy of his church, according to church law.",
      scepter: "The royal staff of secular authority; a sign by which lands may pass without touching the spiritual signs."
    }
  }
];

export function getSourceDocument(sourceDocumentId: string): SourceDocument | undefined {
  return sourceDocuments.find((source) => source.id === sourceDocumentId);
}

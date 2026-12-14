import type { SourceDocument } from "./types";

export const sourceDocuments: SourceDocument[] = [
  {
    id: "ep1-ring-staff-source",
    episodeId: "episode-1",
    title: "An Investiture in the Royal Chapel",
    artifactType: "codex",
    historicalDate: "Reconstruction, 11th-century context",
    sourceNote:
      "The court imagines the ceremony of Anselm, a fictional bishop. The words are ours. In the empire, rulers did hand over these sacred signs. Consecration by bishops was a separate act.",
    provenance: "Historical reconstruction",
    citation: "Background • Paschal II on royal investiture, February 1111",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv15.asp",
    evidenceId: "ep1-ring-staff",
    keyIdea: "Why would a king hand over the signs of a shepherd’s care? Who would actually consecrate the bishop?",
    excerpt: [
      {
        id: "rite-1",
        isKey: true,
        text: "The king places a ring on the bishop-elect’s hand. It recalls his fidelity to the church entrusted to him."
      },
      {
        id: "rite-2",
        isKey: true,
        glossaryTerms: ["committed"],
        text: "The king gives him the pastoral staff, the sign of a shepherd’s care for his flock."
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
      "An imagined promise for the lands of Anselm’s see. What a bishop owed varied from place to place.",
    provenance: "Historical reconstruction",
    citation: "Background • Duties attached to the regalia, Concordat of Worms, 1122",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv16.asp",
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
      "An inventory to accompany the court’s map. The places and rights belong to our imagined diocese.",
    provenance: "Historical reconstruction",
    citation: "Background • Royal rights listed in Paschal II’s proposal, 1111",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv15.asp",
    evidenceId: "ep1-bishopric-lands",
    keyIdea: "A bishopric could contain land, income, courts, and local influence.",
    excerpt: [
      {
        id: "lands-1",
        text: "The bishopric holds towns, farms, mills and stretches of forest. It collects tolls on the road and at river crossings.",
        isKey: true,
        glossaryTerms: ["tolls"]
      },
      {
        id: "lands-2",
        text: "Its courts hear local disputes. Tenants bring their cases to the bishop’s officers.",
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
      "The court has drawn up a sample account for Anselm’s bishopric. The obligations of individual churches varied.",
    provenance: "Historical reconstruction",
    citation: "Background • I. S. Robinson, Henry IV of Germany, 1056–1106, introduction",
    citationUrl: "https://assets.cambridge.org/97805216/51134/excerpt/9780521651134_EXCERPT.pdf#page=9",
    evidenceId: "ep1-royal-service-ledger",
    keyIdea: "A bishopric could support royal government in practical ways.",
    excerpt: [
      {
        id: "ledger-1",
        text: "When the king travels, the bishopric must lodge his messengers and supply his household with provisions.",
        isKey: true,
        glossaryTerms: ["summoned"]
      },
      {
        id: "ledger-2",
        text: "When summoned, the bishop must give counsel at court. The bishopric must also provide knights for royal service.",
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
    title: "Dictatus Papae",
    artifactType: "codex",
    historicalDate: "Registry of Gregory VII, 1075",
    sourceNote:
      "Four entries from a list of twenty-seven claims in Gregory VII’s register, in English translation. Their presence in the register tells us little about who saw them in 1075.",
    provenance: "Primary source",
    citation: "Dictatus Papae, claims 2, 3, 12 and 27 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv11.asp",
    evidenceId: "ep2-ev-codex",
    keyIdea: "Which entries would trouble a bishop? Which would trouble a king?",
    excerpt: [
      {
        id: "dictatus-1",
        glossaryTerms: ["pontiff"],
        text: "2. That the Roman pontiff alone can with right be called universal."
      },
      {
        id: "dictatus-2",
        glossaryTerms: ["depose"],
        text: "3. That he alone can depose or reinstate bishops."
      },
      {
        id: "dictatus-3",
        isKey: true,
        text: "12. That it may be permitted to him to depose emperors."
      },
      {
        id: "dictatus-4",
        isKey: true,
        text: "27. That he may absolve subjects from their fealty to wicked men."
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
      "Henry addresses Gregory by his former name, Hildebrand. The court has shortened the letter and modernized its language.",
    provenance: "Adapted primary source",
    citation: "Henry IV to Gregory VII, January 1076 • Fordham, Medieval Sourcebook",
    citationUrl: "https://sourcebooks.web.fordham.edu/source/henry4-to-g7a.asp",
    evidenceId: "ep2-ev-letter",
    keyIdea: "What exception does Henry allow to his claim of immunity?",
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
          "You have dared to lay hands on me, an anointed king. I answer to God alone. The Fathers teach that I cannot be deposed for any crime unless I stray from the faith."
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
      "Canon is a character in this court. His testimony draws on the account of the Council of Reims by Anselm of Saint-Remi.",
    provenance: "Fictional court exhibit",
    citation: "Background • The Council of Reims in 1049, Journal of Ecclesiastical History",
    citationUrl: "https://www.cambridge.org/core/journals/journal-of-ecclesiastical-history/article/abs/sources-of-reform-in-the-episcopate-of-airard-of-nantes-10501054/71BF8625968905330B914590C315A9C1",
    evidenceId: "ep2-ev-attestation",
    keyIdea: "Which abuse was Leo IX investigating at Reims?",
    excerpt: [
      {
        id: "attestation-1",
        glossaryTerms: ["synod"],
        text:
          "In 1049 Pope Leo IX gathered bishops at Reims. Before the relics of Saint Remi they were asked to swear that they had obtained their offices without payment."
      },
      {
        id: "attestation-2",
        isKey: true,
        glossaryTerms: ["simony"],
        text:
          "Had a man tried to buy the care of souls? To trade in holy things is the sin of simony. Who could put a price on a gift of God?"
      },
      {
        id: "attestation-3",
        isKey: true,
        text:
          "I can give you a date for that inquiry. If you ask whether Leo had already forbidden every king to hand a bishop a staff, my record of Reims cannot tell you that."
      }
    ],
    glossary: {
      synod: "A formal council of churchmen.",
      simony: "Buying or selling spiritual things, including a sacred office. The name comes from Simon Magus."
    }
  },
  {
    id: "ep2-src-roll",
    episodeId: "episode-2",
    title: "The Bishops’ Letter from Worms",
    artifactType: "scroll",
    historicalDate: "Worms, January 1076",
    sourceNote:
      "The court calls this exhibit the roll. Here are three of the twenty-six names heading the bishops’ letter, followed by a shortened account of their protest.",
    provenance: "Adapted primary source",
    citation: "Bishops’ letter to Gregory VII, 24 January 1076 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv03.asp",
    evidenceId: "ep2-ev-roll",
    keyIdea: "Which powers did the signers say were at risk?",
    excerpt: [
      {
        id: "roll-1",
        glossaryTerms: ["subscribe"],
        text:
          "Siegfried of Mainz, William of Utrecht, Otto of Constance and their fellow bishops, to brother Hildebrand."
      },
      {
        id: "roll-2",
        isKey: true,
        glossaryTerms: ["see"],
        text:
          "You take away the authority given to bishops by the Holy Spirit, particularly in ordinations. You put the government of the Church into the hands of the crowd."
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
      "The court has brought Anselm’s example back for comparison. No signature from Worms appears on it.",
    provenance: "Historical reconstruction",
    citation: "Background • Duties attached to the regalia, Concordat of Worms, 1122",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv16.asp",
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
    historicalDate: "Set at Worms, January 1076",
    sourceNote:
      "The court imagines what a public defense of the assembly might have sounded like. This proclamation has no medieval original.",
    provenance: "Fictional court exhibit",
    citation: "Written for this case. The bishops’ surviving letter is in the Worms roll.",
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
      "The court has reconstructed the princes’ plans from accounts of the gathering at Tribur, also called Trebur. The wording is ours.",
    provenance: "Historical reconstruction",
    citation: "Background • Heinrich IV., Deutsche Biographie (German)",
    citationUrl: "https://www.deutsche-biographie.de/sfz70049.html",
    evidenceId: "ep3-ev-resolution",
    keyIdea: "Compare the planned assembly date with the anniversary of Henry’s excommunication.",
    excerpt: [
      {
        id: "ep3-resolution-1",
        isKey: true,
        glossaryTerms: ["the Purification"],
        text:
          "The princes plan to meet at Augsburg on the feast of the Purification, 2 February 1077. They have invited Gregory to help judge the dispute with Henry."
      },
      {
        id: "ep3-resolution-2",
        isKey: true,
        glossaryTerms: ["anathema"],
        text:
          "If Henry remains under the ban for a year, the princes threaten to choose another king."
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
      "Gregory prays to Saint Peter. Listen for his concern for Henry’s salvation, then mark what he declares about the crown.",
    provenance: "Adapted primary source",
    citation: "Gregory VII’s first sentence against Henry, February 1076 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv04.asp",
    evidenceId: "ep3-ev-excommunication",
    keyIdea: "What does Gregory bind? Whom does he release from an oath?",
    excerpt: [
      {
        id: "ep3-excomm-1",
        glossaryTerms: ["synod"],
        text:
          "Saint Peter, through you God has given me authority to bind and loose. Henry has spurned the commands I gave for his salvation. I deprive him of the government of the kingdoms of the Germans and of Italy."
      },
      {
        id: "ep3-excomm-2",
        isKey: true,
        glossaryTerms: ["absolve"],
        text: "I release Christians from their oaths of loyalty to him, forbid them to serve him as king and bind Henry with the sentence of excommunication."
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
      "Gregory sent Henry’s undertaking with his letter to the German princes. The letter names Hugh, Matilda and Adelaide among those who gave assurances for Henry.",
    provenance: "Adapted primary source",
    citation: "Henry’s oath appended to Gregory’s letter, January 1077 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv08.asp",
    evidenceId: "ep3-ev-oath",
    keyIdea: "What does Henry promise to do about his opponents in Germany?",
    excerpt: [
      {
        id: "ep3-oath-1",
        isKey: true,
        text:
          "I, King Henry, will answer the complaints of the German bishops and princes within the time set by Pope Gregory. I will accept his judgment or make peace according to his counsel, unless a serious obstacle delays us."
      },
      {
        id: "ep3-oath-2",
        isKey: true,
        glossaryTerms: ["surety"],
        text:
          "If the pope crosses the mountains, I pledge safe passage to him, his escort and his messengers wherever my authority reaches."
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
      "Gregory explains his decision to the princes who expected him in Germany. He needs them to understand why he received Henry.",
    provenance: "Adapted primary source",
    citation: "Gregory VII to the German princes, January 1077 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv08.asp",
    evidenceId: "ep3-ev-gregory-letter",
    keyIdea: "Who pressed Gregory to act, and what business remained?",
    excerpt: [
      {
        id: "ep3-gletter-1",
        glossaryTerms: ["apostolic"],
        text:
          "Henry sent messengers offering to make amends to God, to Saint Peter and to us. He promised to change his life. For three days outside the gate he laid aside his royal dress and pleaded with us in tears, barefoot and clothed in wool."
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
          "At last we lifted the ban and received him back into the communion of Holy Mother Church. Much remains unsettled. We must still come to take counsel with you. We hope to help him toward salvation and honor through justice or mercy, without danger to his soul or ours."
      }
    ],
    glossary: {
      apostolic: "Belonging to the office of the pope, successor of the apostle Peter.",
      communion: "Here, restored fellowship with the Church, including the freedom to receive the Eucharist."
    }
  },
  {
    id: "ep3-src-hugh",
    episodeId: "episode-3",
    title: "Deposition of Abbot Hugh of Cluny",
    artifactType: "scroll",
    historicalDate: "Sworn this term",
    sourceNote:
      "Gregory names Hugh among those who vouched for Henry. The court imagines how the abbot might have described those days.",
    provenance: "Fictional court exhibit",
    citation: "Background • Gregory names Hugh in his account of Canossa",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv08.asp",
    evidenceId: "ep3-ev-hugh",
    keyIdea: "Where does Hugh move from observation to judgment?",
    excerpt: [
      {
        id: "ep3-hugh-1",
        text: "I attest first that I love both men in this cause, and the reader shall weigh all that follows accordingly."
      },
      {
        id: "ep3-hugh-2",
        glossaryTerms: ["deposition"],
        text:
          "I saw the king barefoot and dressed in wool. I saw his tears. In thirty years of hearing confessions I have learned how little a man’s tears can tell me by themselves."
      },
      {
        id: "ep3-hugh-3",
        isKey: true,
        glossaryTerms: ["counsel"],
        text:
          "Inside the walls I heard repeated appeals for the king. Messages went back and forth between the hall and the gate."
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
      "The court imagines a courier’s report from March 1077. Read it as news from that month. Gregory would later take a side.",
    provenance: "Historical reconstruction",
    citation: "Background • Gregory’s retrospective account of Rudolf’s election, 1080",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv12.asp",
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
          "Papal representatives attended the assembly. As we send this report, Gregory has yet to declare for either king."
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
      "For this case the court invented a distant chronicler to tell the papal party’s version of events. Compare his account with Gregory’s letter.",
    provenance: "Fictional court exhibit",
    citation: "Written for the papal petition in this game. The chronicler is fictional.",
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
          "All stood of one mind with the pope. No business of the kingdom passed the gate. Gregory raised the penitent up, and there ended his part in the quarrel. He left the fate of the crown entirely to the princes."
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
      "Henry V held Paschal II prisoner after negotiations broke down in February. Here the court condenses the grant Henry obtained in April.",
    provenance: "Adapted primary source",
    citation: "Paschal II’s second privilege, April 1111 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv15.asp",
    evidenceId: "ep4-ev-extorted",
    keyIdea: "What difference does the pope’s captivity make to this agreement?",
    excerpt: [
      {
        id: "ep4-extorted-1",
        isKey: true,
        glossaryTerms: ["privilege"],
        text:
          "We grant you the right to invest the elected bishops and abbots of your kingdom with staff and ring, without simony or violence against the person elected."
      },
      {
        id: "ep4-extorted-2",
        glossaryTerms: ["Ponte Mammolo"],
        text: "An elected bishop or abbot may not receive consecration before receiving investiture from you."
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
      "In February Paschal II proposed returning royal rights in exchange for an end to lay investiture. These are the terms he wanted, before the negotiations broke down.",
    provenance: "Adapted primary source",
    citation: "Paschal II’s first proposal, February 1111 • Yale, Avalon Project",
    citationUrl: "https://avalon.law.yale.edu/medieval/inv15.asp",
    evidenceId: "ep4-ev-exchange",
    keyIdea: "Which possessions would the churches keep?",
    excerpt: [
      {
        id: "ep4-exchange-1",
        isKey: true,
        glossaryTerms: ["regalia"],
        text:
          "Bishops and abbots must return the rights of the crown, including its cities, duchies, tolls, markets and courts."
      },
      {
        id: "ep4-exchange-2",
        glossaryTerms: ["tithes"],
        text: "Churches shall keep their offerings and inherited possessions that never belonged to the crown."
      },
      {
        id: "ep4-exchange-3",
        isKey: true,
        text:
          "Freed from attending the royal court and performing military service, the bishops can remain with the people in their care."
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
    provenance: "Fictional court exhibit",
    citation: "Court of Historical Memory • Summary of Cases I–III",
    evidenceId: "ep4-ev-record",
    keyIdea: "Three sealed findings: the ground the draft must be built on.",
    excerpt: [
      {
        id: "ep4-record-1",
        isKey: true,
        glossaryTerms: ["operative finding"],
        text:
          "First case. A bishop succeeds the Apostles through episcopal consecration. The lands he holds may also carry duties to a king."
      },
      {
        id: "ep4-record-2",
        isKey: true,
        text:
          "Second case. The Church fought the sale of sacred office long before Worms. Gregory called the king to repentance and claimed authority to depose him."
      },
      {
        id: "ep4-record-3",
        isKey: true,
        text:
          "Third case. At Canossa Henry was restored to communion with the Church. His oath to answer the princes still bound him. A rival election followed."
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
      "Otto’s private advice on what Henry V might accept. Even a chancellor has to guess what his master will sign.",
    provenance: "Fictional court exhibit",
    citation: "Court of Historical Memory • Otto’s advice to the advocate",
    evidenceId: "ep4-ev-imperial-lines",
    keyIdea: "Which duties to the realm can survive the loss of the ring and staff?",
    excerpt: [
      {
        id: "ep4-imperial-1",
        isKey: true,
        glossaryTerms: ["consecration"],
        text:
          "The emperor needs to know who holds the lands, who owes service and who will give the court shelter on its journeys. In the German kingdom he asks to settle these duties with the bishop-elect before consecration."
      },
      {
        id: "ep4-imperial-2",
        isKey: true,
        glossaryTerms: ["memorandum"],
        text:
          "Let the emperor give the lands by another sign. He can give up the ring and staff if he knows the new bishop will answer for the rights entrusted to him."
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
      "Canon’s private advice on the interests of the Church. He has the ear of Calixtus II, but the decision belongs to the pope.",
    provenance: "Fictional court exhibit",
    citation: "Court of Historical Memory • Canon’s advice to the advocate",
    evidenceId: "ep4-ev-papal-lines",
    keyIdea: "How can an emperor protect an election without controlling its outcome?",
    excerpt: [
      {
        id: "ep4-papal-1",
        isKey: true,
        glossaryTerms: ["canonical election"],
        text:
          "Let the Church choose freely according to her law. Let the bishops consecrate freely. Let no ruler give ring and staff as though the care of souls were his to grant."
      },
      {
        id: "ep4-papal-2",
        isKey: true,
        glossaryTerms: ["scepter"],
        text:
          "The emperor may witness an election free of bribery and violence. He may grant the regalia with a different sign. A bishop can owe service for land and still be free to admonish the man who gave it."
      }
    ],
    glossary: {
      "canonical election": "In this settlement, choosing a bishop according to the Church’s law then in force.",
      scepter: "The royal staff of secular authority; a sign by which lands may pass without touching the spiritual signs."
    }
  }
];

export function getSourceDocument(sourceDocumentId: string): SourceDocument | undefined {
  return sourceDocuments.find((source) => source.id === sourceDocumentId);
}

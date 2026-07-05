import type { Contradiction, TestimonyStatement } from "./types";

export const episodeOneTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep1-statement-ceremony",
    speakerId: "bishop_anselm",
    text:
      "The investiture ceremony is a sacred rite. The ring represents my marriage to the diocese. The staff marks me as shepherd of souls. That is what the ceremony means.",
    pressFeedback:
      "Bishop Anselm admits there were oaths and administrative details, but he treats them as formalities.",
    pressFeedbackLines: [
      {
        id: "ep1-press-ceremony-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Bishop Anselm, you describe the ring and staff. But is the ceremony only those two symbols? Does nothing else happen during investiture?"
      },
      {
        id: "ep1-press-ceremony-bishop-1",
        speakerId: "bishop_anselm",
        text:
          "There are... formalities. Oaths of various kinds. Administrative details. But the heart of the ceremony is the bestowal of the ring and the staff. That is the moment a man becomes a bishop."
      },
      {
        id: "ep1-press-ceremony-advocate-2",
        speakerId: "junior_advocate",
        text:
          'The bishop acknowledges "oaths of various kinds" but calls them formalities. The evidence may tell a different story.'
      }
    ],
    contradictionId: "ep1-contradiction-ceremony-oath"
  },
  {
    id: "ep1-statement-lands",
    speakerId: "bishop_anselm",
    text:
      "The lands and properties attached to my diocese exist to support the Church's work. We build churches. We feed the poor. We maintain hospitals. The land serves God's purposes.",
    pressFeedback:
      "Bishop Anselm claims the bishopric's obligations to the crown are personal, not institutional.",
    pressFeedbackLines: [
      {
        id: "ep1-press-lands-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Bishop Anselm, does all the income from your bishopric's lands go to churches, charity, and hospitals?"
      },
      {
        id: "ep1-press-lands-bishop-1",
        speakerId: "bishop_anselm",
        text:
          "The income supports the full range of the diocese's needs. Administration, maintenance of roads and bridges, the bishop's household... these are all part of governing a diocese responsibly."
      },
      {
        id: "ep1-press-lands-advocate-2",
        speakerId: "junior_advocate",
        text:
          "And does the bishopric owe anything to anyone outside the Church? Any obligations that flow not to God but to the crown?"
      },
      {
        id: "ep1-press-lands-bishop-2",
        speakerId: "bishop_anselm",
        text:
          "I am a faithful subject of the king, naturally. But that is a personal matter, not a function of the bishopric itself."
      },
      {
        id: "ep1-press-lands-advocate-3",
        speakerId: "junior_advocate",
        text:
          "The bishop insists his obligations to the crown are personal, not institutional. The evidence may show otherwise."
      }
    ],
    contradictionId: "ep1-contradiction-lands-service"
  },
  {
    id: "ep1-statement-secondary",
    speakerId: "bishop_anselm",
    text:
      "You have shown me oaths and ledgers. Very well. But none of that changes what I am. I am a bishop. My duties are to God and to the souls in my care. Everything else is secondary - a worldly distraction from the true purpose of the office.",
    pressFeedback:
      'Bishop Anselm concedes the secular obligations came with the office, but calls them secondary.',
    pressFeedbackLines: [
      {
        id: "ep1-press-secondary-advocate-1",
        speakerId: "junior_advocate",
        text:
          'No one in this court denies that you pray, teach, and care for souls. But you said "everything else is secondary." Can those duties really be secondary when they involve armed men, governance of an entire territory, and rents, tolls, dues, and income?'
      },
      {
        id: "ep1-press-secondary-bishop-1",
        speakerId: "bishop_anselm",
        text:
          "I did not seek those things. They came with the office. I accepted them because I had to, not because they define what a bishop is."
      },
      {
        id: "ep1-press-secondary-advocate-2",
        speakerId: "junior_advocate",
        text:
          'The bishop says the secular obligations "came with the office." That is precisely the point. They are not separate from the office - they are built into it.'
      }
    ],
    contradictionId: "ep1-contradiction-secondary-scale"
  }
];

export const episodeOneContradictions: Contradiction[] = [
  {
    id: "ep1-contradiction-ceremony-oath",
    statementId: "ep1-statement-ceremony",
    acceptedEvidenceIds: ["ep1-oath-fealty"],
    successFeedback:
      "Accepted. The ceremony was not merely a bestowal of sacred symbols. It also included a binding oath of fealty to the king.",
    successFeedbackLines: [
      {
        id: "ep1-success-ceremony-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The court directs Bishop Anselm's attention to this document: the oath of fealty sworn during investiture. This is not a formality. It is a vassal's oath."
      },
      {
        id: "ep1-success-ceremony-bishop-1",
        speakerId: "bishop_anselm",
        text: "The oath is... customary. It does not change the spiritual character of the office."
      },
      {
        id: "ep1-success-ceremony-judge-1",
        speakerId: "judge_historia",
        text:
          "Accepted. The ceremony was not merely a bestowal of sacred symbols. It also bound the bishop to the king through an oath of fealty - a political obligation, not a spiritual one."
      }
    ],
    failureFeedback:
      "That evidence does not answer the claim closely enough. Look for what happened during investiture that was not purely sacred.",
    failureFeedbackByEvidenceId: {
      "ep1-ring-staff":
        "Advocate, the bishop just told you the ring and staff are sacred symbols. You are confirming his claim, not challenging it. Try again.",
      "ep1-bishopric-lands":
        "The map shows what the bishopric controls, but the bishop's claim is about the ceremony itself. What happened during investiture that was not purely sacred?",
      "ep1-royal-service-ledger":
        "The ledger shows what the bishopric owes the crown, but that is not what the bishop is describing. He is telling you about the ceremony. What part of the ceremony was not spiritual?"
    },
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-ceremony-ring-judge-1",
          speakerId: "judge_historia",
          text:
            "Advocate, the bishop just told you the ring and staff are sacred symbols. You are confirming his claim, not challenging it. Try again."
        },
        {
          id: "ep1-fail-ceremony-ring-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: what happened during the ceremony that was more than sacred symbolism?"
        }
      ],
      "ep1-bishopric-lands": [
        {
          id: "ep1-fail-ceremony-map-judge-1",
          speakerId: "judge_historia",
          text:
            "The map shows what the bishopric controls, but the bishop's claim is about the ceremony itself. What happened during investiture that was not purely sacred?"
        },
        {
          id: "ep1-fail-ceremony-map-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence shows a promise or obligation made during investiture?"
        }
      ],
      "ep1-royal-service-ledger": [
        {
          id: "ep1-fail-ceremony-ledger-judge-1",
          speakerId: "judge_historia",
          text:
            "The ledger shows what the bishopric owes the crown, but that is not what the bishop is describing. He is telling you about the ceremony. What part of the ceremony was not spiritual?"
        },
        {
          id: "ep1-fail-ceremony-ledger-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: what document turns the ceremony into a pledge of loyalty?"
        }
      ]
    },
    courtFinding: {
      title: "The Ceremony Included an Oath",
      evidenceId: "ep1-oath-fealty",
      text:
        "The ring and staff were sacred symbols, but investiture also included a binding oath of fealty that connected the bishop to the king."
    },
    misconception: "investiture_only_symbolic",
    scoreDelta: {
      historicalClarity: 2,
      sourceUse: 1
    }
  },
  {
    id: "ep1-contradiction-lands-service",
    statementId: "ep1-statement-lands",
    acceptedEvidenceIds: ["ep1-royal-service-ledger"],
    successFeedback:
      "Accepted. The bishopric's lands did not serve the Church alone. The office carried specific obligations to the crown.",
    successFeedbackLines: [
      {
        id: "ep1-success-lands-advocate-1",
        speakerId: "junior_advocate",
        text:
          "This royal service ledger records obligations the bishopric owes the crown: knights for military campaigns, counsel at court, and lodging and provisions for the royal household."
      },
      {
        id: "ep1-success-lands-bishop-1",
        speakerId: "bishop_anselm",
        text: "Those services are... traditional. They do not change the essential nature of the office."
      },
      {
        id: "ep1-success-lands-judge-1",
        speakerId: "judge_historia",
        text:
          "Accepted. The bishopric's lands did not serve the Church alone. The office carried documented obligations to the crown - military, administrative, and political."
      }
    ],
    failureFeedback:
      "That evidence is not the strongest answer. Use evidence showing what the bishopric itself owed to royal power.",
    failureFeedbackByEvidenceId: {
      "ep1-ring-staff":
        "The ring and staff are symbols of spiritual office. The bishop is discussing the lands. What does the evidence show about how those lands served the crown?",
      "ep1-oath-fealty":
        "The oath shows the bishop's pledge to the king. But Bishop Anselm is claiming the lands serve only the Church. You need evidence about what the bishopric's lands and income actually supported.",
      "ep1-bishopric-lands":
        "The map shows how extensive the bishopric's holdings are, but the bishop is not denying that the lands exist. You need evidence showing they also served the crown's purposes."
    },
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-lands-ring-judge-1",
          speakerId: "judge_historia",
          text:
            "The ring and staff are symbols of spiritual office. The bishop is discussing the lands. What does the evidence show about how those lands served the crown?"
        },
        {
          id: "ep1-fail-lands-ring-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence records duties owed by the bishopric itself?"
        }
      ],
      "ep1-oath-fealty": [
        {
          id: "ep1-fail-lands-oath-judge-1",
          speakerId: "judge_historia",
          text:
            "The oath shows the bishop's pledge to the king. But Bishop Anselm is claiming the lands serve only the Church. You need evidence about what the bishopric's lands and income actually supported."
        },
        {
          id: "ep1-fail-lands-oath-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which record shows crown service attached to the office, not merely a personal promise?"
        }
      ],
      "ep1-bishopric-lands": [
        {
          id: "ep1-fail-lands-map-judge-1",
          speakerId: "judge_historia",
          text:
            "The map shows how extensive the bishopric's holdings are, but the bishop is not denying that the lands exist. You need evidence showing they also served the crown's purposes."
        },
        {
          id: "ep1-fail-lands-map-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence lists what those lands and resources owed to the king?"
        }
      ]
    },
    courtFinding: {
      title: "The Bishopric Owed Crown Service",
      evidenceId: "ep1-royal-service-ledger",
      text:
        "The royal service ledger showed that the bishopric carried institutional obligations to the crown: military, administrative, and political service."
    },
    misconception: "bishoprics_not_political",
    scoreDelta: {
      historicalClarity: 2,
      nuance: 1,
      sourceUse: 1
    }
  },
  {
    id: "ep1-contradiction-secondary-scale",
    statementId: "ep1-statement-secondary",
    acceptedEvidenceIds: ["ep1-bishopric-lands"],
    successFeedback:
      "Accepted. The bishop's spiritual vocation is genuine, but the office itself includes territorial lordship and political power.",
    successFeedbackLines: [
      {
        id: "ep1-success-secondary-advocate-1",
        speakerId: "junior_advocate",
        text:
          'The map shows towns, estates, mills, forests, road tolls, river crossings, and courts. This is not a "worldly distraction." This is a territory.'
      },
      {
        id: "ep1-success-secondary-bishop-1",
        speakerId: "bishop_anselm",
        text: "I do not deny the map. I deny that it defines me."
      },
      {
        id: "ep1-success-secondary-otto-1",
        speakerId: "chancellor_otto",
        text: "No one says it defines you, Bishop. But it explains why the king cannot be indifferent to who sits in your chair."
      },
      {
        id: "ep1-success-secondary-judge-1",
        speakerId: "judge_historia",
        text:
          "Accepted. The bishop's spiritual vocation is genuine, but the office encompasses far more than spiritual duties. A bishopric is a territorial lordship as well as a pastoral charge."
      }
    ],
    failureFeedback:
      "That evidence does not show the scale of the bishop's secular responsibilities. Look for proof of the territory and rights attached to the office.",
    failureFeedbackByEvidenceId: {
      "ep1-ring-staff":
        "The bishop is not discussing the ceremony. He is claiming everything beyond prayer and teaching is secondary. Show the court evidence of how substantial those secondary obligations actually are.",
      "ep1-oath-fealty":
        "The oath has already shown a political obligation. The bishop is now making a broader claim that secular obligations are minor. You need evidence showing the scale of what a bishop controlled.",
      "ep1-royal-service-ledger":
        "Close - the ledger shows obligations owed to the crown. But the bishop's claim is that everything beyond spiritual duties is secondary. You need evidence showing the full scope of what the bishop governs."
    },
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-secondary-ring-judge-1",
          speakerId: "judge_historia",
          text:
            "The bishop is not discussing the ceremony. He is claiming everything beyond prayer and teaching is secondary. Show the court evidence of how substantial those secondary obligations actually are."
        },
        {
          id: "ep1-fail-secondary-ring-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence reveals the scale of territory and rights attached to the office?"
        }
      ],
      "ep1-oath-fealty": [
        {
          id: "ep1-fail-secondary-oath-judge-1",
          speakerId: "judge_historia",
          text:
            "The oath has already shown a political obligation. The bishop is now making a broader claim that secular obligations are minor. You need evidence showing the scale of what a bishop controlled."
        },
        {
          id: "ep1-fail-secondary-oath-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence makes it impossible to call the bishop's secular role small?"
        }
      ],
      "ep1-royal-service-ledger": [
        {
          id: "ep1-fail-secondary-ledger-judge-1",
          speakerId: "judge_historia",
          text:
            "Close - the ledger shows obligations owed to the crown. But the bishop's claim is that everything beyond spiritual duties is secondary. You need evidence showing the full scope of what the bishop governs."
        },
        {
          id: "ep1-fail-secondary-ledger-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: which evidence shows the bishopric as a territorial lordship?"
        }
      ]
    },
    courtFinding: {
      title: "The Office Was Territorial Power",
      evidenceId: "ep1-bishopric-lands",
      text:
        "The map showed the scale of towns, estates, mills, road tolls, river crossings, and courts attached to the bishop's office."
    },
    misconception: "bishops_only_religious",
    scoreDelta: {
      historicalClarity: 2,
      nuance: 2,
      sourceUse: 1
    }
  }
];

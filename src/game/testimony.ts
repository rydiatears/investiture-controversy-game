import type { Contradiction, TestimonyStatement } from "./types";

export const episodeOneTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep1-statement-ceremony",
    speakerId: "bishop_anselm",
    text:
      "The investiture ceremony is a sacred rite. The ring represents my marriage to the diocese. The staff marks me as shepherd of souls. That is what the ceremony means.",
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
        frameId: "defensive",
        text:
          "The king places the ring on my hand, and the staff in it. There are words spoken — old words, about the lands, because a bishop must eat like other men. No one remembers the words. They remember the ring."
      },
      {
        id: "ep1-press-ceremony-judge",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The witness says no one remembers the old words. The record remembers, Advocate. Consult it before you make claims in this court."
      }
    ],
    contradictionId: "ep1-contradiction-ceremony-oath"
  },
  {
    id: "ep1-statement-lands",
    speakerId: "bishop_anselm",
    text:
      "The lands and properties attached to my diocese exist to support the Church's work. We build churches. We feed the poor. We maintain hospitals. The land serves God's purposes.",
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
          "A generous accounting, Bishop. And is the diocese's account settled once God is served — or does anyone else have a claim on it?"
      },
      {
        id: "ep1-press-lands-bishop-2",
        speakerId: "bishop_anselm",
        text:
          "I am a faithful subject of the king, naturally. But that is a personal matter, not a function of the bishopric itself."
      },
      {
        id: "ep1-press-lands-anselm",
        speakerId: "bishop_anselm",
        frameId: "neutral",
        text:
          "Write it as I said it, clerk: the bishopric serves God. What I owe anyone else, I owe as one man among many."
      }
    ],
    contradictionId: "ep1-contradiction-lands-service"
  },
  {
    id: "ep1-statement-secondary",
    speakerId: "bishop_anselm",
    text:
      "You have shown me oaths and ledgers. Very well. But none of that changes what I am. I am a bishop. My duties are to God and to the souls in my care. Everything else is secondary - a worldly distraction from the true purpose of the office.",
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
        id: "ep1-press-secondary-judge",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "'Came with the office.' The court will weigh how much came with it. Proceed, Advocate."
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
    successFeedbackLines: [
      {
        id: "ep1-success-ceremony-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The record keeps the old words the bishop says no one remembers. 'I will be faithful in counsel and aid concerning the lands committed to my office. I will not knowingly work against the peace or rights of the lord from whom these temporal holdings are received.' Spoken in the chapel, Judge. In the same hour as the ring."
      },
      {
        id: "ep1-success-ceremony-bishop-1",
        speakerId: "bishop_anselm",
        text: "The oath is... customary. It does not change the spiritual character of the office."
      },
      {
        id: "ep1-success-ceremony-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted, and entered: the rite that made a man a shepherd of souls made him, in the same hour, a sworn man of the king. Two promises, one ceremony. The court begins to see why men would one day fight over who may hold it."
      },
      {
        id: "ep1-success-ceremony-otto-1",
        speakerId: "chancellor_otto",
        frameId: "confident",
        text: "There it is. The court remembers what petitions omit."
      }
    ],
    failureFeedbackLines: [
      {
        id: "ep1-fail-ceremony-generic-judge-1",
        speakerId: "judge_historia",
        text:
          "That evidence does not answer the claim closely enough. Look for what happened during investiture that was not purely sacred."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-ceremony-ring-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Advocate, the bishop just told you the ring and staff are sacred symbols. You are confirming his claim, not challenging it. Try again."
        },
        {
          id: "ep1-fail-ceremony-ring-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "neutral",
          text:
            "If it please the court — the Advocate's own evidence seems to say what I have said all along."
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
          frameId: "stern",
          text: "The map shows what the bishopric controls. The bishop's claim is about the ceremony itself."
        },
        {
          id: "ep1-fail-ceremony-map-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "neutral",
          text:
            "If it please the court — the Advocate's own evidence seems to say what I have said all along."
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
          frameId: "stern",
          text:
            "Close, Advocate — the ledger proves the office owed the crown service. But the bishop's claim is about the ceremony. What was sworn in the chapel, not what was collected after?"
        },
        {
          id: "ep1-fail-ceremony-ledger-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "neutral",
          text:
            "If it please the court — the Advocate's own evidence seems to say what I have said all along."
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
        frameId: "formal",
        text:
          "Accepted, and entered: the same lands that fed the poor lodged the king's messengers and mounted his knights. The court does not find hypocrisy in this, Bishop. It finds an office standing in two worlds — and enters that it stood in both honestly."
      }
    ],
    failureFeedbackLines: [
      {
        id: "ep1-fail-lands-generic-judge-1",
        speakerId: "judge_historia",
        text:
          "That evidence is not the strongest answer. Use evidence showing what the bishopric itself owed to royal power."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-lands-ring-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The court has seen the ring and staff. The bishop is discussing his lands. Match the evidence to the claim."
        },
        {
          id: "ep1-fail-lands-ring-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "Advocate. I did not retain you to strengthen the petition."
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
          frameId: "stern",
          text:
            "Close — the oath binds the man. But the bishop has just conceded the man is loyal. His claim is that the bishopric owes nothing. What names the office, not the person?"
        },
        {
          id: "ep1-fail-lands-oath-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "confident",
          text: "I begin to think the record may be sealed as I petitioned it, Judge."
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
          frameId: "stern",
          text:
            "The bishop does not deny his holdings, Advocate — he is proud of them. Extent is not the question. Obligation is."
        },
        {
          id: "ep1-fail-lands-map-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "confident",
          text: "I begin to think the record may be sealed as I petitioned it, Judge."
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
    successFeedbackLines: [
      {
        id: "ep1-success-secondary-advocate-1",
        speakerId: "junior_advocate",
        text:
          'The map shows towns, estates, mills, forests, road tolls, river crossings, and courts. This is not a "worldly distraction." This is a territory.'
      },
      {
        id: "ep1-success-secondary-bishop-startled-1",
        speakerId: "bishop_anselm",
        frameId: "startled",
        text: "Towns and tolls — is a man to be inventoried? Is that what this court calls memory?"
      },
      {
        id: "ep1-success-secondary-bishop-1",
        speakerId: "bishop_anselm",
        frameId: "defensive",
        text: "…I do not deny the map. I deny that it defines me."
      },
      {
        id: "ep1-success-secondary-otto-1",
        speakerId: "chancellor_otto",
        text: "No one says it defines you, Bishop. But it explains why the king cannot be indifferent to who sits in your chair."
      },
      {
        id: "ep1-success-secondary-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted, and entered: the office is a pastoral charge and a territorial lordship, and the record will refuse every account that keeps one and drops the other. That refusal, Advocate, is what this court is for."
      }
    ],
    failureFeedbackLines: [
      {
        id: "ep1-fail-secondary-generic-judge-1",
        speakerId: "judge_historia",
        text:
          "That evidence does not show the scale of the bishop's secular responsibilities. Look for proof of the territory and rights attached to the office."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep1-ring-staff": [
        {
          id: "ep1-fail-secondary-ring-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Advocate. The record is one careless afternoon away from being sealed half-empty. Read the claim. Then choose."
        },
        {
          id: "ep1-fail-secondary-ring-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "confident",
          text: "Perhaps the difficulty, Advocate, is that there is nothing to find."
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
          frameId: "stern",
          text:
            "The oath is answered and entered. The bishop now claims his worldly role is small. You are re-arguing a finding this court has already made."
        },
        {
          id: "ep1-fail-secondary-oath-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "confident",
          text: "Perhaps the difficulty, Advocate, is that there is nothing to find."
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
          frameId: "stern",
          text:
            "Close — the ledger shows what the office owed. But the bishop calls all of it secondary. Show the court the scale of what he governs, or concede the point."
        },
        {
          id: "ep1-fail-secondary-ledger-anselm-1",
          speakerId: "bishop_anselm",
          frameId: "confident",
          text: "Perhaps the difficulty, Advocate, is that there is nothing to find."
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

import type { Contradiction, TestimonyStatement } from "./types";

export const episodeOneTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep1-statement-ceremony",
    speakerId: "bishop_anselm",
    text:
      "This ring binds me in fidelity to my diocese. With this staff I am to seek out the sheep who stray. His Majesty did me the honor of handing me both. That was the whole of his business in the chapel.",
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
      "Last winter the mills paid for bread when the harvest failed. We kept the hospital open and sent a priest to the sick. The king has no claim on the provisions of this see.",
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
          "And when the king comes through your diocese with his household, Bishop, who pays for their supper?"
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
      "One day Christ will ask me what became of the souls entrusted to me. That is my first duty. As for the land, I have a few farms to mind. Beyond the cathedral close, who looks to me for justice?",
    pressFeedbackLines: [
      {
        id: "ep1-press-secondary-advocate-1",
        speakerId: "junior_advocate",
        text:
          "A few farms? Suppose a merchant disputes the toll at a river crossing. Could he find himself answering to your officers?"
      },
      {
        id: "ep1-press-secondary-bishop-1",
        speakerId: "bishop_anselm",
        text:
          "I leave such cases to those who know the customs of the place. Whatever rights they exercise came with the office."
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
          "Here are Anselm’s own words. “I will be faithful in counsel and aid concerning the lands committed to my office.” Spoken in the chapel, Judge. In the same hour as the ring."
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
          "Accepted, and entered. The king came to hear a promise about the lands. Nowhere does that oath give him power to ordain a bishop."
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
          text: "What else happened in the chapel that day? Look for words Anselm spoke to his king."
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
          text: "What words did Anselm speak to the king about the lands?"
        }
      ]
    },
    courtFinding: {
      title: "Anselm’s Oath",
      evidenceId: "ep1-oath-fealty",
      text:
        "In this reconstructed case, Anselm pledged service to the king for the lands attached to his office. Bishops consecrated him in a separate rite."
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
          "This service ledger requires the bishopric to provide lodging and provisions for the king’s household."
      },
      {
        id: "ep1-success-lands-bishop-1",
        speakerId: "bishop_anselm",
        frameId: "startled",
        text: "I had thought of it as hospitality. But yes, the steward would have to provide it even in my absence."
      },
      {
        id: "ep1-success-lands-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. We have heard how the bishop fed the hungry. The ledger shows he also owed provisions to the king’s household. It names the bishopric, so the duty would pass to the next bishop even if he had never met the king."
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
          "Here is the crossing, Judge. Anselm’s officers collect its toll. They hear disputes in his courts. His lands reach from these mills to whole towns. A merchant could go for miles and still answer to the bishop."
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
        text: "I believe you, Bishop. But if that merchant is charged twice at the crossing, he will want to know whose court can put it right."
      },
      {
        id: "ep1-success-secondary-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted, and entered. The care of souls comes first. You were right about that, Bishop. But a man who must come to your court for justice has a great deal riding on the kind of shepherd you are."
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
            "The oath establishes a bond to the king. We need to know how far the authority of Anselm’s officers extends."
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
            "The ledger shows what the king can ask of Anselm. The merchant wants to know where Anselm’s officers can collect tolls and hear cases. What would show him?"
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
      title: "Who Hears the Merchant’s Case?",
      evidenceId: "ep1-bishopric-lands",
      text:
        "The map shows that Anselm’s officers exercised authority over towns, tolls and courts. His first duty remained the care of souls."
    },
    misconception: "bishops_only_religious",
    scoreDelta: {
      historicalClarity: 2,
      nuance: 2,
      sourceUse: 1
    }
  }
];

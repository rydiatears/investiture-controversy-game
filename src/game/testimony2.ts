import type { Contradiction, TestimonyStatement } from "./types";

export const episodeTwoTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep2-statement-neutral-judges",
    speakerId: "henry_iv",
    text:
      "I summoned my bishops to Worms and they judged freely. Six and twenty men of God renounced Hildebrand for the good of the Church. They had nothing of their own at stake.",
    pressFeedbackLines: [
      {
        id: "ep2-press-judges-advocate-1",
        speakerId: "junior_advocate",
        text: "Six and twenty bishops, Majesty. How did so many come to agree so quickly?"
      },
      {
        id: "ep2-press-judges-henry-1",
        speakerId: "henry_iv",
        frameId: "confident",
        text:
          "Because the truth was plain. A monk had seized Peter's chair by fraud. Honest men do not need long to name a thief."
      },
      {
        id: "ep2-press-judges-advocate-2",
        speakerId: "junior_advocate",
        text: "And did none of these honest men fear for his own authority?"
      },
      {
        id: "ep2-press-judges-henry-2",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text:
          "A bishop has a duty to defend the Church. You would make that sound like a man guarding his purse."
      }
    ],
    contradictionId: "ep2-contradiction-neutral-judges"
  },
  {
    id: "ep2-statement-forged-case",
    speakerId: "henry_iv",
    text:
      "Very well. They defended their office. But this entire reform of Hildebrand’s, this business of examining how bishops got their chairs? Forged in a season, Advocate, for the sole purpose of prying me out of mine.",
    pressFeedbackLines: [
      {
        id: "ep2-press-forged-advocate-1",
        speakerId: "junior_advocate",
        text: "No one asked how a bishop came by his chair before Gregory took an interest in yours?"
      },
      {
        id: "ep2-press-forged-henry-1",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text:
          "Show me the council that put the question to them. You will find a monk’s ambition dressed in a year’s worth of ink."
      },
      {
        id: "ep2-press-forged-advocate-2",
        speakerId: "junior_advocate",
        text: "A year's worth."
      },
      {
        id: "ep2-press-forged-henry-2",
        speakerId: "henry_iv",
        frameId: "confident",
        text: "Since he set his eye on me. Ask anyone — anyone who does not eat at the Lateran's table."
      },
      {
        id: "ep2-press-forged-advocate-3",
        speakerId: "junior_advocate",
        text: "The court prefers documents to dinner guests, Majesty. We will see what the shelves say."
      }
    ],
    contradictionId: "ep2-contradiction-forged-case"
  },
  {
    id: "ep2-statement-nothing-against-kings",
    speakerId: "henry_iv",
    text:
      "Old, then! Let it be old as Rome — an old error is still an error. Show me in all that parchment one claim that binds a king. I am anointed of God, judged by God alone. Hildebrand has decrees against simony. He has nothing against me.",
    pressFeedbackLines: [
      {
        id: "ep2-press-kings-advocate-1",
        speakerId: "junior_advocate",
        text: "Nothing that touches a king, Majesty?"
      },
      {
        id: "ep2-press-kings-henry-1",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text:
          "Bishops, abbots, the traffic in holy things — let him rule his clerics. I ask where he claims power over crowns. No pope has written such a thing, because no pope would dare."
      },
      {
        id: "ep2-press-kings-advocate-2",
        speakerId: "junior_advocate",
        text: "You have read his registry, then?"
      },
      {
        id: "ep2-press-kings-henry-2",
        speakerId: "henry_iv",
        frameId: "confident",
        text: "I have read enough. Ambition does not put itself in writing."
      },
      {
        id: "ep2-press-kings-advocate-3",
        speakerId: "junior_advocate",
        text: "That, Majesty, is a claim the court can test."
      }
    ],
    contradictionId: "ep2-contradiction-nothing-against-kings"
  }
];

export const episodeTwoContradictions: Contradiction[] = [
  {
    id: "ep2-contradiction-neutral-judges",
    statementId: "ep2-statement-neutral-judges",
    acceptedEvidenceIds: ["ep2-ev-roll"],
    partialEvidenceIds: ["ep2-ev-oath"],
    successFeedbackLines: [
      {
        id: "ep2-success-judges-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The roll, Judge. Beneath the names of Mainz, Utrecht and Constance, the bishops say Gregory is taking authority from them. They even name the power they fear losing. The power to ordain."
      },
      {
        id: "ep2-success-judges-henry-1",
        speakerId: "henry_iv",
        frameId: "defensive",
        text: "And what of it? Would you have a bishop sit quietly by while strangers decide whom he may ordain?"
      },
      {
        id: "ep2-success-judges-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. The bishops feared for their authority to ordain. They could sincerely believe they were defending the Church and still have a stake in the outcome. As for fraud, Majesty, an accusation needs proof of its own."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep2-ev-oath": [
        {
          id: "ep2-partial-judges-advocate-1",
          speakerId: "junior_advocate",
          text:
            "Anselm’s oath, Judge. A bishop might owe the king counsel and aid for lands he held. Can we be sure these men owed Henry nothing?"
        },
        {
          id: "ep2-partial-judges-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Sworn men may still speak truth, Advocate."
        },
        {
          id: "ep2-partial-judges-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. That oath shows how a bishop could be bound to a king. It carries none of these men’s names. Their own letter would tell us what they feared losing. Entered in a smaller hand."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep2-fail-judges-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "Find the bishops’ own account of what they feared losing."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep2-ev-codex": [
        {
          id: "ep2-fail-judges-codex-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The codex tells the court what the pope claimed. The king's claim is about his bishops. Match the evidence to the claim."
        },
        {
          id: "ep2-fail-judges-codex-henry-1",
          speakerId: "henry_iv",
          frameId: "dismissive",
          text: "Is my accuser's book the best you have? Read it aloud, Advocate. I have heard it."
        },
        {
          id: "ep2-fail-judges-codex-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. The king says his bishops had nothing at stake. What did they accuse Gregory of taking from them?"
        }
      ],
      "ep2-ev-attestation": [
        {
          id: "ep2-fail-judges-attestation-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The scholar attests to synods and decrees. The king spoke of the men at Worms — who they were, and what they held."
        },
        {
          id: "ep2-fail-judges-attestation-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Take your time, Advocate. My bishops have waited out worse storms than you."
        },
        {
          id: "ep2-fail-judges-attestation-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. The king says his bishops had nothing at stake. What did they accuse Gregory of taking from them?"
        }
      ],
      "ep2-ev-letter": [
        {
          id: "ep2-fail-judges-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The king speaks for himself in this letter. Where did the bishops put their own grievances in writing?"
        },
        {
          id: "ep2-fail-judges-letter-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Take your time, Advocate. My bishops have waited out worse storms than you."
        },
        {
          id: "ep2-fail-judges-letter-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. The king says his bishops had nothing at stake. What did they accuse Gregory of taking from them?"
        }
      ],
      "ep2-ev-proclamation": [
        {
          id: "ep2-fail-judges-proclamation-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The assembly proclaims itself righteous, and you hand the court the proclamation as proof. A claim is not evidence for the claim, Advocate — not even sealed in red wax."
        },
        {
          id: "ep2-fail-judges-proclamation-henry-1",
          speakerId: "henry_iv",
          frameId: "amused",
          text: "It is a handsome seal, though."
        },
        {
          id: "ep2-fail-judges-proclamation-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. The king says his bishops had nothing at stake. What did they accuse Gregory of taking from them?"
        }
      ]
    },
    courtFinding: {
      title: "The Bishops Had a Stake",
      evidenceId: "ep2-ev-roll",
      text:
        "The signers accused Gregory of encroaching on their own authority, especially in ordinations. Their interest in the dispute gives us a reason to weigh their words carefully."
    },
    misconception: "worms_bishops_neutral",
    scoreDelta: { historicalClarity: 2, nuance: 1, sourceUse: 1 },
    partialScoreDelta: { historicalClarity: 1, sourceUse: 1 },
    missPenalty: { historicalClarity: -1 }
  },
  {
    id: "ep2-contradiction-forged-case",
    statementId: "ep2-statement-forged-case",
    acceptedEvidenceIds: ["ep2-ev-attestation"],
    partialEvidenceIds: ["ep2-ev-codex"],
    successFeedbackLines: [
      {
        id: "ep2-success-forged-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Reims, Judge. In 1049 Leo IX asked bishops to swear they had paid nothing for their offices. Henry was born the following year. That would have been remarkably early to devise a quarrel with him."
      },
      {
        id: "ep2-success-forged-henry-1",
        speakerId: "henry_iv",
        frameId: "angry",
        text: "The word of Hildebrand's own bookman!"
      },
      {
        id: "ep2-success-forged-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "A fair objection. We can check his date against the account of the council. Reims concerned simony. A king could give a staff without a penny changing hands, and the dispute over that act needs its own evidence."
      },
      {
        id: "ep2-success-forged-judge-2",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. The Church was confronting the sale of holy office before Henry was born. That answers the king’s claim about the age of reform. We still have to hear Gregory’s case about kings."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep2-ev-codex": [
        {
          id: "ep2-partial-forged-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The codex, Judge — dated the year before the breach. Whatever the king says was forged in a season was in the pope's registry before the season began."
        },
        {
          id: "ep2-partial-forged-henry-1",
          speakerId: "henry_iv",
          frameId: "amused",
          text: "A year, Judge! I said a season; the Advocate has found me a year."
        },
        {
          id: "ep2-partial-forged-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "The king's arithmetic is noted. Accepted, in part: the claims were set down before the king's letter was written — the codex proves that much, and no more. Whether they are older than the quarrel itself, the codex cannot say; for that the court would want the trail behind it. Entered, in a smaller hand."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep2-fail-forged-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not speak to the age of the pope's case. The king asked when the argument was made; answer him."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep2-ev-roll": [
        {
          id: "ep2-fail-forged-roll-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The roll answered the last claim, and the court has entered it. The king now speaks of when the pope's case was made. You are re-arguing a finding."
        },
        {
          id: "ep2-fail-forged-roll-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "Advocate. The court is charging for misses now. The Chancellery noticed before you did."
        },
        {
          id: "ep2-fail-forged-roll-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king says the case was forged for him alone. What would prove that an argument is older than its target?"
        }
      ],
      "ep2-ev-oath": [
        {
          id: "ep2-fail-forged-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The oath binds bishops to kings. The king's claim is about the age of an argument. Briskly, Advocate — the court's patience is on the record now."
        },
        {
          id: "ep2-fail-forged-oath-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "You see, Judge? Even his own advocate cannot find this ancient doctrine."
        },
        {
          id: "ep2-fail-forged-oath-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king says the case was forged for him alone. What would prove that an argument is older than its target?"
        }
      ],
      "ep2-ev-letter": [
        {
          id: "ep2-fail-forged-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The king’s letter tells us what he thought of Gregory. Where does it date the beginning of the reform he objects to?"
        },
        {
          id: "ep2-fail-forged-letter-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "You see, Judge? Even his own advocate cannot find this ancient doctrine."
        },
        {
          id: "ep2-fail-forged-letter-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king says the case was forged for him alone. What would prove that an argument is older than its target?"
        }
      ],
      "ep2-ev-proclamation": [
        {
          id: "ep2-fail-forged-proclamation-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "Still the proclamation? The assembly's opinion of itself has not improved with repetition."
        },
        {
          id: "ep2-fail-forged-proclamation-henry-1",
          speakerId: "henry_iv",
          frameId: "amused",
          text: "Leave the poor parchment alone, Advocate. It has done its best."
        },
        {
          id: "ep2-fail-forged-proclamation-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king says the case was forged for him alone. What would prove that an argument is older than its target?"
        }
      ]
    },
    courtFinding: {
      title: "Reform Before Henry",
      evidenceId: "ep2-ev-attestation",
      text:
        "The Council of Reims investigated simony in 1049. That shows how far back the fight against buying office went. It leaves open the separate question of who could invest a bishop."
    },
    misconception: "gregory_case_ad_hoc",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 1 },
    partialScoreDelta: { historicalClarity: 1, nuance: 1 },
    missPenalty: { historicalClarity: -1 }
  },
  {
    id: "ep2-contradiction-nothing-against-kings",
    statementId: "ep2-statement-nothing-against-kings",
    acceptedEvidenceIds: ["ep2-ev-codex"],
    partialEvidenceIds: ["ep2-ev-attestation"],
    successFeedbackLines: [
      {
        id: "ep2-success-kings-advocate-1",
        speakerId: "junior_advocate",
        text:
          "There are two entries, Majesty. Number twelve claims the power to depose emperors. Number twenty-seven claims the power to release subjects from their loyalty to wicked rulers. Which would you rather have your princes read?"
      },
      {
        id: "ep2-success-kings-henry-1",
        speakerId: "henry_iv",
        frameId: "shaken",
        text: "…Then he wrote his war before I gave him one."
      },
      {
        id: "ep2-success-kings-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. The register records both claims before the breach at Worms. It establishes what Gregory claimed, Majesty. It says nothing of when he decided to act against you."
      },
      {
        id: "ep2-success-kings-judge-2",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "In February 1076 Gregory excommunicated Henry. He also declared him deposed and released his subjects from their oaths. Imagine the choice facing a man who had sworn loyalty to Henry on the Gospels."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep2-ev-attestation": [
        {
          id: "ep2-partial-kings-advocate-1",
          speakerId: "junior_advocate",
          text: "Canon’s deposition, Judge. A council had already called bishops to account for the price of their chairs."
        },
        {
          id: "ep2-partial-kings-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Decrees against merchants in miters, Advocate. I asked what binds a king."
        },
        {
          id: "ep2-partial-kings-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. The attestation establishes a tradition of reform. The king asked where the pope claimed authority over a crown. For that, Advocate, try the register."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep2-fail-kings-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not show a written claim over crowns. The king demands the pope's own words; bring them or concede."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep2-ev-roll": [
        {
          id: "ep2-fail-kings-roll-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Sharply now, Advocate: the roll is entered and twice argued, and the king is not speaking of his bishops. Read the claim. Then choose."
        },
        {
          id: "ep2-fail-kings-roll-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Perhaps, Judge, there is nothing to find. I have said so since Worms."
        },
        {
          id: "ep2-fail-kings-roll-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king demands one written claim that binds a crown. Whose writing would that have to be — and where does a pope keep his claims?"
        }
      ],
      "ep2-ev-oath": [
        {
          id: "ep2-fail-kings-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The oath binds bishops to kings — you are handing the court the king's own argument. Choose again, and choose as if the record depended on it. It does."
        },
        {
          id: "ep2-fail-kings-oath-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Perhaps, Judge, there is nothing to find. I have said so since Worms."
        },
        {
          id: "ep2-fail-kings-oath-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king demands one written claim that binds a crown. Whose writing would that have to be — and where does a pope keep his claims?"
        }
      ],
      "ep2-ev-letter": [
        {
          id: "ep2-fail-kings-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The king's letter says God alone judges kings. Presenting it proves he said it. The court needs what the pope said."
        },
        {
          id: "ep2-fail-kings-letter-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text: "Perhaps, Judge, there is nothing to find. I have said so since Worms."
        },
        {
          id: "ep2-fail-kings-letter-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king demands one written claim that binds a crown. Whose writing would that have to be — and where does a pope keep his claims?"
        }
      ],
      "ep2-ev-proclamation": [
        {
          id: "ep2-fail-kings-proclamation-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "No. The court has told you what this document is worth, and the record is one careless afternoon from carrying an empty assembly's self-praise as proof. Read, Advocate."
        },
        {
          id: "ep2-fail-kings-proclamation-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "The Chancellery's patience, Advocate, expired one proclamation ago."
        },
        {
          id: "ep2-fail-kings-proclamation-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge's question: the king demands one written claim that binds a crown. Whose writing would that have to be — and where does a pope keep his claims?"
        }
      ]
    },
    courtFinding: {
      title: "The Claim Stood Written",
      evidenceId: "ep2-ev-codex",
      text:
        "The Dictatus Papae records claims concerning rulers in 1075. Gregory invoked papal authority against Henry in February 1076. The princes still had to decide how to respond."
    },
    misconception: "gregory_no_institutional_argument",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 2 },
    partialScoreDelta: { historicalClarity: 1, sourceUse: 1 },
    missPenalty: { sourceUse: -1 }
  }
];

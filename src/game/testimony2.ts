import type { Contradiction, TestimonyStatement } from "./types";

export const episodeTwoTestimonyStatements: TestimonyStatement[] = [
  {
    id: "ep2-statement-neutral-judges",
    speakerId: "henry_iv",
    text:
      "I summoned my bishops to Worms and they judged freely. Six and twenty men of God renounced Hildebrand — not for my sake, but for the Church's. No man among them had anything to gain.",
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
        text: "And these honest men — how did they come to their offices?"
      },
      {
        id: "ep2-press-judges-henry-2",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text:
          "As bishops always have. By God's will, through lawful hands. You will not make villains of churchmen for holding what God gave them."
      }
    ],
    contradictionId: "ep2-contradiction-neutral-judges"
  },
  {
    id: "ep2-statement-forged-case",
    speakerId: "henry_iv",
    text:
      "Very well — my bishops are men, and men hold lands. But mark what Hildebrand is. This so-called case against kings was hammered together in a season — forged for one target. Before he wanted my crown, no such doctrine existed.",
    pressFeedbackLines: [
      {
        id: "ep2-press-forged-advocate-1",
        speakerId: "junior_advocate",
        text: "No such doctrine, Majesty? None at all?"
      },
      {
        id: "ep2-press-forged-henry-1",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text:
          "Show me the council that proclaimed it. Show me the ancient canon. You will find a monk's ambition, dressed in a year's worth of ink."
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
          "The roll, Judge. Six and twenty names — and beside each name, a see. Mainz. Utrecht. Constance. And beneath each see, the clerk's annotation: how the chair was filled. The lawful hands were the king's."
      },
      {
        id: "ep2-success-judges-henry-1",
        speakerId: "henry_iv",
        frameId: "defensive",
        text: "And what of it? A king has always given the staff. That is the very custom Hildebrand would burn."
      },
      {
        id: "ep2-success-judges-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted, and entered: the bishops of Worms judged a pope whose reform, had it stood, would unmake the manner of their own appointment. The court does not enter that they lied — a man may defend his office sincerely. It enters that they were not disinterested. The petition said they were."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep2-ev-oath": [
        {
          id: "ep2-partial-judges-advocate-1",
          speakerId: "junior_advocate",
          text:
            "These men were sworn to the king before they were seated at Worms, Judge — the same oath this court entered last case. Counsel and aid, for the lands of the office."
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
            "Accepted, though the court notes a stronger proof sat in the Advocate's file. The oath binds bishops in general; the roll would have named these bishops, and their sees, and their debts. Entered, in a smaller hand: the judges of Worms were the king's sworn men."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep2-fail-judges-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not answer the king's claim about his bishops. Look for what the men at Worms held, and how they came to hold it."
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
            "Judge's question: the king says these men had nothing to gain. What did each man at Worms hold — and who handed it to him?"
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
            "Judge's question: the king says these men had nothing to gain. What did each man at Worms hold — and who handed it to him?"
        }
      ],
      "ep2-ev-letter": [
        {
          id: "ep2-fail-judges-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The letter proves what the king said. His claim is about what his bishops stood to gain. His words do not answer for their holdings."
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
            "Judge's question: the king says these men had nothing to gain. What did each man at Worms hold — and who handed it to him?"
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
            "Judge's question: the king says these men had nothing to gain. What did each man at Worms hold — and who handed it to him?"
        }
      ]
    },
    courtFinding: {
      title: "The Judges Held the King's Gifts",
      evidenceId: "ep2-ev-roll",
      text:
        "The subscription roll showed the sees of Worms filled by royal investiture — the assembly judged the very practice its own offices depended on. Not liars; not disinterested."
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
          "The attestation, Judge. Sworn by Magister Canon: the synod of Pope Leo at Reims, twenty years before this quarrel had a name. Decrees against simony, against lay hands on holy office — dated, copied, kept. The king demanded the ancient canon. Here is its paper trail."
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
          "The court has weighed that, Majesty. The scholar's judgments are a partisan's; the synods he lists are matters of record, and the king's own chancery answered some of those decrees — which it could not have done had they not existed."
      },
      {
        id: "ep2-success-forged-judge-2",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted, and entered: the case the king calls a season's forgery was decades in the making. And the court enters what is true in the petition: no pope before this one had turned that case against a crowned king. The doctrine was old. Its use was new."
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
            "The king's letter is dated after everything it denounces. A document cannot testify to what came before it was written."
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
      title: "The Case Was Older Than the Quarrel",
      evidenceId: "ep2-ev-attestation",
      text:
        "The sworn attestation dated the reform decrees decades before 1076. The case the petition called a season's forgery had a generation's paper trail — and had never before been turned on a crowned king."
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
          "It put itself in writing, Majesty. The codex, Judge — from the pope's own registry, set down the year before Worms. That it may be permitted to him to depose emperors. That he himself may be judged by no one. The king asked for one claim that binds a crown. Here are two."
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
          "Accepted, and entered: the pope's claim against kings was no improvisation — it stood in his registry, numbered, before the king's letter was sealed."
      },
      {
        id: "ep2-success-kings-judge-2",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "And the court enters the half the petition buried in the telling: the claim was without precedent. No pontiff had deposed an emperor. The king did not imagine the novelty, Majesty. He mistook novelty for emptiness. Both go in the record."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep2-ev-attestation": [
        {
          id: "ep2-partial-kings-advocate-1",
          speakerId: "junior_advocate",
          text: "The attestation again, Judge — the tradition is sworn and dated. The king cannot call decades of synods nothing."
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
            "The king divides it correctly, for once. Accepted, in part: the tradition was real and the king knew it. But he asked for a claim that binds a crown, and the attestation lists none. What the pope claimed over kings, the record will want from the pope's own pen. Entered, in a smaller hand."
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
        "The registry codex held the pope's numbered claims over crowns, set down before the king's letter was sealed. Unprecedented in use; no improvisation in substance."
    },
    misconception: "gregory_no_institutional_argument",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 2 },
    partialScoreDelta: { historicalClarity: 1, sourceUse: 1 },
    missPenalty: { sourceUse: -1 }
  }
];

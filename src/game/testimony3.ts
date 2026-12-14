import type { Contradiction, TestimonyStatement } from "./types";

// Episode 3 testimony: Henry IV (two statements), then Gregory VII (three),
// in two chained testimony scenes. See docs/episode3_content_spec.md §5.

export const episodeThreeHenryStatements: TestimonyStatement[] = [
  {
    id: "ep3-statement-h1-grief",
    speakerId: "henry_iv",
    text:
      "I crossed the Alps in the dead of winter, with my wife and my infant son, through passes the mule-drivers refused. Men do not do that for advantage, Advocate. I went because my soul could not bear the bond it was under. Grief moved me. Nothing else.",
    pressFeedbackLines: [
      {
        id: "ep3-press-h1-advocate-1",
        speakerId: "junior_advocate",
        text: "Nothing else, Majesty? The winter you chose was the hardest in living memory."
      },
      {
        id: "ep3-press-h1-henry-1",
        speakerId: "henry_iv",
        frameId: "composed",
        text: "The hardest roads are the sincerest, are they not? A comfortable pilgrimage proves little."
      },
      {
        id: "ep3-press-h1-advocate-2",
        speakerId: "junior_advocate",
        text: "And the month — January, of all months?"
      },
      {
        id: "ep3-press-h1-henry-2",
        speakerId: "henry_iv",
        frameId: "quiet",
        text: "Grief does not consult the calendar."
      }
    ],
    contradictionId: "ep3-contradiction-h1"
  },
  {
    id: "ep3-statement-h2-closed",
    speakerId: "henry_iv",
    text:
      "Motives, then — let the record tangle them as it likes. Here is what is untangled: I did what was demanded, and it was accepted. The bond is loosed. The Church and I are reconciled, and the matter is closed. What the princes did at Forchheim is not grievance — it is naked treason against a reconciled king.",
    pressFeedbackLines: [
      {
        id: "ep3-press-h2-advocate-1",
        speakerId: "junior_advocate",
        text: "Closed, Majesty. Sealed by whom?"
      },
      {
        id: "ep3-press-h2-henry-1",
        speakerId: "henry_iv",
        frameId: "confident",
        text:
          "By the only seal that matters. The pope's own hand lifted me from the snow. Ask the Church whether her absolution counts for something."
      },
      {
        id: "ep3-press-h2-advocate-2",
        speakerId: "junior_advocate",
        text: "And your crown rose with you?"
      },
      {
        id: "ep3-press-h2-henry-2",
        speakerId: "henry_iv",
        frameId: "dismissive",
        text: "A king absolved is a king restored. What else would he be?"
      }
    ],
    contradictionId: "ep3-contradiction-h2"
  }
];

export const episodeThreeGregoryStatements: TestimonyStatement[] = [
  {
    id: "ep3-statement-g1-soul",
    speakerId: "gregory_vii",
    text:
      "The petition reads, “Gregory received a penitent. No business of the kingdom passed through the gate.” Attend to that second sentence, Advocate.",
    pressFeedbackLines: [
      {
        id: "ep3-press-g1-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Holiness, when the king knelt, did you see a ruler or a sinner?"
      },
      {
        id: "ep3-press-g1-gregory-1",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "One of the sheep Christ entrusted to Peter. God will ask me what I did when that sheep went astray."
      },
      {
        id: "ep3-press-g1-advocate-2",
        speakerId: "junior_advocate",
        text: "Even if the sheep had led half a kingdom astray with him?"
      },
      {
        id: "ep3-press-g1-gregory-2",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "All the more reason to call him back. And a king who has wronged his people has much to set right."
      },
      {
        id: "ep3-press-g1-advocate-3",
        speakerId: "junior_advocate",
        text: "Did Henry give you his word that he would?"
      },
      {
        id: "ep3-press-g1-gregory-3",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Find the words he gave me, Advocate. I should like the clerk to hear them."
      }
    ],
    contradictionId: "ep3-contradiction-g1"
  },
  {
    id: "ep3-statement-g2-nodoubt",
    speakerId: "gregory_vii",
    text:
      "Here is the next claim. “All who stood with Gregory agreed the gate must stay shut. No one reproached him for keeping the king waiting.”",
    pressFeedbackLines: [
      {
        id: "ep3-press-g2-advocate-1",
        speakerId: "junior_advocate",
        text: "How long did Henry wait, Holiness?"
      },
      {
        id: "ep3-press-g2-gregory-1",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "Three days. A long time to listen to a man weeping outside your gate."
      },
      {
        id: "ep3-press-g2-advocate-2",
        speakerId: "junior_advocate",
        text: "And what did you hear inside it?"
      },
      {
        id: "ep3-press-g2-gregory-2",
        speakerId: "gregory_vii",
        frameId: "calm",
        text:
          "My friends knew they could speak plainly to me. I told the princes just how plainly. Have you my letter?"
      }
    ],
    contradictionId: "ep3-contradiction-g2"
  },
  {
    id: "ep3-statement-g3-finished",
    speakerId: "gregory_vii",
    text:
      "One last line. “When Gregory lifted the ban, his part in the quarrel ended. The fate of the crown he left entirely to the princes.”",
    pressFeedbackLines: [
      {
        id: "ep3-press-g3-advocate-1",
        speakerId: "junior_advocate",
        text: "Did you consider the case of the princes settled, Holiness?"
      },
      {
        id: "ep3-press-g3-gregory-1",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Henry had agreed to answer them. They had yet to be heard."
      },
      {
        id: "ep3-press-g3-advocate-2",
        speakerId: "junior_advocate",
        text: "And when they chose a rival king, did you give him your blessing?"
      },
      {
        id: "ep3-press-g3-gregory-2",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "I reserved judgment. I would hear the cause before declaring for either man."
      },
      {
        id: "ep3-press-g3-advocate-3",
        speakerId: "junior_advocate",
        text: "Would the princes have known you still took an interest?"
      },
      {
        id: "ep3-press-g3-gregory-3",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Look who went to hear them, Advocate."
      }
    ],
    contradictionId: "ep3-contradiction-g3"
  }
];

export const episodeThreeHenryContradictions: Contradiction[] = [
  {
    id: "ep3-contradiction-h1",
    statementId: "ep3-statement-h1-grief",
    acceptedEvidenceIds: ["ep3-ev-resolution"],
    partialEvidenceIds: ["ep3-ev-excommunication"],
    successFeedbackLines: [
      {
        id: "ep3-success-h1-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The princes’ plans at Tribur, Judge. A meeting at Augsburg on Candlemas, the second of February. Gregory himself invited. A new king threatened if the ban lasted a year. Henry obtained absolution on the twenty-eighth of January. Five days to spare."
      },
      {
        id: "ep3-success-h1-henry-1",
        speakerId: "henry_iv",
        frameId: "defensive",
        text:
          "And if a man's soul and his crown point down the same road? Must I choose the road that loses both, to prove the grief?"
      },
      {
        id: "ep3-success-h1-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "No, Majesty. Accepted, and entered. The dates give the king a political reason to hurry. They give this court no measure of his sorrow. Strike only the words “nothing else.”"
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-excommunication": [
        {
          id: "ep3-partial-h1-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The decree, Judge. Gregory released Henry’s subjects from their oaths as well as excommunicating him. The king risked losing the obedience of his princes."
        },
        {
          id: "ep3-partial-h1-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "You have proven my danger, Advocate. Danger and grief are not strangers."
        },
        {
          id: "ep3-partial-h1-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. The decree shows what Henry stood to lose. It leaves us asking why he crossed in January. The stronger exhibit would have given us a date to reckon from."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-h1-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not answer the king's claim about what carried him over the mountains. Look for what was waiting on his calendar."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-oath": [
        {
          id: "ep3-fail-h1-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The oath was sworn at Canossa. The king’s claim is about what carried him there. Order matters in this court."
        },
        {
          id: "ep3-fail-h1-oath-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "Take your time, Advocate. I have stood in colder places than this courtroom."
        },
        {
          id: "ep3-fail-h1-oath-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"
        }
      ],
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-fail-h1-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The pope's letter recounts the gate from within. The king's claim is about the road before it."
        },
        {
          id: "ep3-fail-h1-letter-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "Take your time, Advocate. I have stood in colder places than this courtroom."
        },
        {
          id: "ep3-fail-h1-letter-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"
        }
      ],
      "ep3-ev-hugh": [
        {
          id: "ep3-fail-h1-hugh-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The abbot attests what he saw in the courtyard. The king's claim is about his heart on the mountain. No witness saw that."
        },
        {
          id: "ep3-fail-h1-hugh-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "Take your time, Advocate. I have stood in colder places than this courtroom."
        },
        {
          id: "ep3-fail-h1-hugh-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"
        }
      ],
      "ep3-ev-rudolf": [
        {
          id: "ep3-fail-h1-rudolf-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "That dispatch is dated March, Advocate. The king's crossing is January. You are answering a claim no one has made yet."
        },
        {
          id: "ep3-fail-h1-rudolf-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "Take your time, Advocate. I have stood in colder places than this courtroom."
        },
        {
          id: "ep3-fail-h1-rudolf-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-h1-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The chronicler was not on the mountain, not at the gate, and not in the king's heart — though his account visits all three. The court does not accept imagination as proof."
        },
        {
          id: "ep3-fail-h1-chronicle-canon-1",
          speakerId: "magister_canon",
          frameId: "stern",
          text: "That account is my opponents' filing, Advocate, and even I am asking you to put it down."
        },
        {
          id: "ep3-fail-h1-chronicle-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: grief keeps no deadline. Did anything in the king's world keep one?"
        }
      ]
    },
    courtFinding: {
      title: "The Calendar Crossed With Him",
      evidenceId: "ep3-ev-resolution",
      text:
        "The princes planned to meet at Augsburg on 2 February and threatened to elect another king if the ban lasted a year. Henry had political reasons to seek absolution quickly."
    },
    misconception: "henry_crossing_purely_penitential",
    scoreDelta: { historicalClarity: 2, nuance: 1, sourceUse: 1 },
    partialScoreDelta: { historicalClarity: 1, sourceUse: 1 },
    missPenalty: { historicalClarity: -1 }
  },
  {
    id: "ep3-contradiction-h2",
    statementId: "ep3-statement-h2-closed",
    acceptedEvidenceIds: ["ep3-ev-rudolf"],
    partialEvidenceIds: ["ep3-ev-gregory-letter"],
    successFeedbackLines: [
      {
        id: "ep3-success-h2-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The dispatch from Forchheim, Judge. March — less than seven weeks after the gate. The princes assembled and elected Rudolf of Swabia king of the Germans. And note the witnesses: the pope's own legates, present in the hall, and Rome saying neither yes nor no."
      },
      {
        id: "ep3-success-h2-henry-1",
        speakerId: "henry_iv",
        frameId: "angry",
        text: "Then Rome's silence is the scandal — not my claim!"
      },
      {
        id: "ep3-success-h2-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. Henry left Canossa reconciled to the Church. Less than seven weeks later his opponents elected another king. Absolution could restore Henry to communion. It could hardly make the princes obey him."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-partial-h2-advocate-1",
          speakerId: "junior_advocate",
          text:
            "Gregory’s own letter, Judge. Having restored Henry to communion, he still calls on the princes to help settle the quarrel."
        },
        {
          id: "ep3-partial-h2-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "A request for counsel is hardly a vote against me, Advocate."
        },
        {
          id: "ep3-partial-h2-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. The pope still wanted to meet the princes. His letter could hardly tell us what they would do in March. For that, we have a later report."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-h2-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not reach the months after the gate. The king claims an ending; answer him with what followed."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-fail-h2-resolution-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The resolution is entered and argued, Advocate. The king now claims an ending, not a beginning."
        },
        {
          id: "ep3-fail-h2-resolution-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text:
            "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest."
        },
        {
          id: "ep3-fail-h2-resolution-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"
        }
      ],
      "ep3-ev-excommunication": [
        {
          id: "ep3-fail-h2-excomm-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The decree was lifted at the gate — that is the king's point, not yours. Presenting the bond he escaped does not answer whether escaping it closed the matter."
        },
        {
          id: "ep3-fail-h2-excomm-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text:
            "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest."
        },
        {
          id: "ep3-fail-h2-excomm-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"
        }
      ],
      "ep3-ev-oath": [
        {
          id: "ep3-fail-h2-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Close — the oath shows the absolution came with terms, which sits uneasily beside the word closed. But terms kept or terms broken, the court asked about the months after the gate. What happened in them?"
        },
        {
          id: "ep3-fail-h2-oath-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "My oath is my honor, Advocate. Tread there carefully."
        },
        {
          id: "ep3-fail-h2-oath-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"
        }
      ],
      "ep3-ev-hugh": [
        {
          id: "ep3-fail-h2-hugh-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The abbot describes what he saw at Canossa. The king’s claim is about the months that followed."
        },
        {
          id: "ep3-fail-h2-hugh-canon-1",
          speakerId: "magister_canon",
          frameId: "stern",
          text: "The court is charging you for these, Advocate, and so — in patience — am I."
        },
        {
          id: "ep3-fail-h2-hugh-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-h2-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The chronicle ends at the gate. The court has asked what happened after it. A document cannot answer questions about events it declined to contain."
        },
        {
          id: "ep3-fail-h2-chronicle-henry-1",
          speakerId: "henry_iv",
          frameId: "confident",
          text:
            "Nine hundred years hence, Advocate, men will remember that I knelt and was raised. Let them quarrel over the rest."
        },
        {
          id: "ep3-fail-h2-chronicle-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the king says the matter is closed. Who reopened it, when, and with whom watching?"
        }
      ]
    },
    courtFinding: {
      title: "The Gate Closed a Soul's Account Only",
      evidenceId: "ep3-ev-rudolf",
      text:
        "The princes elected Rudolf while papal representatives were present. Gregory had restored Henry to communion. The struggle for the crown continued."
    },
    misconception: "canossa_closed_the_matter",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 1 },
    partialScoreDelta: { historicalClarity: 1, nuance: 1 },
    missPenalty: { historicalClarity: -1 }
  }
];

export const episodeThreeGregoryContradictions: Contradiction[] = [
  {
    id: "ep3-contradiction-g1",
    statementId: "ep3-statement-g1-soul",
    acceptedEvidenceIds: ["ep3-ev-oath"],
    partialEvidenceIds: ["ep3-ev-resolution"],
    successFeedbackLines: [
      {
        id: "ep3-success-g1-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Henry’s oath, Judge. He promises to answer the princes’ complaints according to Gregory’s judgment or make peace by his counsel. And if the pope crosses the Alps, Henry pledges him safe passage. That is a good deal of a kingdom to fit through one gate."
      },
      {
        id: "ep3-success-g1-gregory-1",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "A king who promises to make peace must answer those who say he has wronged them. He named them in his oath."
      },
      {
        id: "ep3-success-g1-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Accepted. Gregory lifted the ban. Henry swore to answer the princes and protect Gregory on his journey. The chronicler has left a whole kingdom outside the gate."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-partial-g1-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The princes’ plans, Judge. They had invited Gregory to Augsburg to help settle their dispute with Henry. He was on his way when the king caught up with him."
        },
        {
          id: "ep3-partial-g1-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "Yes, I was on my way to hear them. But what did Henry promise when he came to me?"
        },
        {
          id: "ep3-partial-g1-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. The princes expected Gregory at Augsburg. For what passed at the gate, find the promises Henry made there."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-g1-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not show what crossed the pope's threshold. Something at that gate was put in writing. Find it."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-excommunication": [
        {
          id: "ep3-fail-g1-excomm-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The decree tells us why Henry came. We need what he promised once he arrived."
        },
        {
          id: "ep3-fail-g1-excomm-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The king gave his word, Advocate. I suggest you find it."
        },
        {
          id: "ep3-fail-g1-excomm-judge-2",
          speakerId: "judge_historia",
          text: "The petition leaves the kingdom outside the gate. What did Henry put in writing there?"
        }
      ],
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-fail-g1-letter-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Close — the pope's letter walks to the gate and through it. But on the question of thresholds, it recounts and reserves; it does not swear. Something at that gate was sworn. Find it."
        },
        {
          id: "ep3-fail-g1-letter-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The king gave his word, Advocate. I suggest you find it."
        },
        {
          id: "ep3-fail-g1-letter-judge-2",
          speakerId: "judge_historia",
          text: "The petition leaves the kingdom outside the gate. What did Henry put in writing there?"
        }
      ],
      "ep3-ev-hugh": [
        {
          id: "ep3-fail-g1-hugh-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The abbot saw tears, wool, and three cold days. He attests to no terms and no thresholds. Match the evidence to the claim."
        },
        {
          id: "ep3-fail-g1-hugh-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The king gave his word, Advocate. I suggest you find it."
        },
        {
          id: "ep3-fail-g1-hugh-judge-2",
          speakerId: "judge_historia",
          text: "The petition leaves the kingdom outside the gate. What did Henry put in writing there?"
        }
      ],
      "ep3-ev-rudolf": [
        {
          id: "ep3-fail-g1-rudolf-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "March again, Advocate. The chronicler’s claim concerns January. Keep the events in order."
        },
        {
          id: "ep3-fail-g1-rudolf-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "The Chancellery is now paying the court's fees on both sides of this case, Advocate. Aim."
        },
        {
          id: "ep3-fail-g1-rudolf-judge-2",
          speakerId: "judge_historia",
          text: "The petition leaves the kingdom outside the gate. What did Henry put in writing there?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-g1-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "You’ve handed me the very story we’re testing. What did Henry swear at the gate?"
        },
        {
          id: "ep3-fail-g1-chronicle-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The king gave his word, Advocate. I suggest you find it."
        },
        {
          id: "ep3-fail-g1-chronicle-judge-2",
          speakerId: "judge_historia",
          text: "The petition leaves the kingdom outside the gate. What did Henry put in writing there?"
        }
      ]
    },
    courtFinding: {
      title: "The World Entered on Conditions",
      evidenceId: "ep3-ev-oath",
      text:
        "At Canossa Gregory received Henry back into communion. Henry also swore to answer the princes’ complaints and safeguard Gregory’s journey."
    },
    misconception: "gregory_above_politics",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 1 },
    partialScoreDelta: { historicalClarity: 1, nuance: 1 },
    missPenalty: { nuance: -1 }
  },
  {
    id: "ep3-contradiction-g2",
    statementId: "ep3-statement-g2-nodoubt",
    acceptedEvidenceIds: ["ep3-ev-gregory-letter"],
    partialEvidenceIds: ["ep3-ev-hugh"],
    successFeedbackLines: [
      {
        id: "ep3-success-g2-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Gregory’s own letter, Judge. The chronicler gives us perfect agreement. The pope tells us some people went so far as to call his severity a tyrant’s cruelty."
      },
      {
        id: "ep3-success-g2-gregory-1",
        speakerId: "gregory_vii",
        frameId: "quiet",
        text: "They pleaded for mercy for a man they saw suffering. Would you have me leave their charity out of my letter?"
      },
      {
        id: "ep3-success-g2-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Certainly not, Holiness. Accepted. Some at Canossa rebuked Gregory. We have his own word for it. Whether they were right to do so is a different question."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-hugh": [
        {
          id: "ep3-partial-g2-advocate-1",
          speakerId: "junior_advocate",
          text:
            "Hugh’s deposition, Judge. He describes repeated appeals inside the walls. There was more than one voice at that gate."
        },
        {
          id: "ep3-partial-g2-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "Hugh loves us both, Advocate. He would have pleaded for either of us."
        },
        {
          id: "ep3-partial-g2-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. The abbot describes the appeals. Gregory’s own letter takes us further. It tells us what some people dared to call his conduct. Enter the distinction in a smaller hand."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-g2-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "That evidence does not reach the three days behind the gate. Someone watched them, and someone wrote of them afterward."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-fail-g2-resolution-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "We have heard the princes’ plans. The petition says no one reproached Gregory. Who could tell us what he heard?"
        },
        {
          id: "ep3-fail-g2-resolution-gregory-1",
          speakerId: "gregory_vii",
          frameId: "stern",
          text: "I have been accused of many things, Advocate — never yet of ease. Continue."
        },
        {
          id: "ep3-fail-g2-resolution-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. Who asked Gregory to relent, and where did he describe those appeals himself?"
        }
      ],
      "ep3-ev-excommunication": [
        {
          id: "ep3-fail-g2-excomm-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The decree shows the bond was laid. The claim is about the loosing — and the three days before it. Read the claim."
        },
        {
          id: "ep3-fail-g2-excomm-gregory-1",
          speakerId: "gregory_vii",
          frameId: "stern",
          text: "I have been accused of many things, Advocate — never yet of ease. Continue."
        },
        {
          id: "ep3-fail-g2-excomm-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. Who asked Gregory to relent, and where did he describe those appeals himself?"
        }
      ],
      "ep3-ev-oath": [
        {
          id: "ep3-fail-g2-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The king’s promises tell us what he agreed to do. They tell us nothing of the protests Gregory heard."
        },
        {
          id: "ep3-fail-g2-oath-gregory-1",
          speakerId: "gregory_vii",
          frameId: "stern",
          text: "I have been accused of many things, Advocate — never yet of ease. Continue."
        },
        {
          id: "ep3-fail-g2-oath-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. Who asked Gregory to relent, and where did he describe those appeals himself?"
        }
      ],
      "ep3-ev-rudolf": [
        {
          id: "ep3-fail-g2-rudolf-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "March. Again. The court is beginning to suspect you own a single dispatch."
        },
        {
          id: "ep3-fail-g2-rudolf-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "It is a good dispatch, Advocate. It is not a universal one."
        },
        {
          id: "ep3-fail-g2-rudolf-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. Who asked Gregory to relent, and where did he describe those appeals himself?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-g2-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "A chronicler far from the gate gives us a remarkably clear view of it. Find someone closer."
        },
        {
          id: "ep3-fail-g2-chronicle-gregory-1",
          speakerId: "gregory_vii",
          frameId: "stern",
          text: "I have been accused of many things, Advocate — never yet of ease. Continue."
        },
        {
          id: "ep3-fail-g2-chronicle-judge-2",
          speakerId: "judge_historia",
          text:
            "Judge’s question. Who asked Gregory to relent, and where did he describe those appeals himself?"
        }
      ]
    },
    courtFinding: {
      title: "The Voices at the Gate",
      evidenceId: "ep3-ev-gregory-letter",
      text:
        "Gregory reported appeals on Henry’s behalf and accusations of cruelty. His letter contradicts the claim of unanimity. His private doubts, if any, remain his own."
    },
    misconception: "gregory_cold_calculator",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 2 },
    partialScoreDelta: { historicalClarity: 1, sourceUse: 1 },
    missPenalty: { sourceUse: -1 }
  },
  {
    id: "ep3-contradiction-g3",
    statementId: "ep3-statement-g3-finished",
    acceptedEvidenceIds: ["ep3-ev-rudolf"],
    partialEvidenceIds: ["ep3-ev-gregory-letter"],
    successFeedbackLines: [
      {
        id: "ep3-success-g3-advocate-1",
        speakerId: "junior_advocate",
        text:
          "Forchheim again, Judge. This time read who was there. Papal legates attended the assembly that elected Rudolf. In March 1077 Gregory still had a choice to make between two kings."
      },
      {
        id: "ep3-success-g3-gregory-1",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "I did not raise Rudolf. Let the record be exact."
      },
      {
        id: "ep3-success-g3-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Precisely. Accepted, and entered. The princes chose Rudolf. Gregory had yet to declare for either man. His representatives were present and his judgment still mattered. The pope’s part in the dispute did not end at the gate."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-partial-g3-advocate-1",
          speakerId: "junior_advocate",
          text:
            "His letter again, Judge. Gregory still meant to travel to Germany and consult the princes. His own pen kept his part open."
        },
        {
          id: "ep3-partial-g3-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "A reservation is a duty deferred, Advocate. It is not an ambition declared."
        },
        {
          id: "ep3-partial-g3-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "Accepted in part. Gregory’s letter shows he expected to hear the case. To learn whether he was still involved in March, find a report from the assembly."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-g3-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text: "That evidence ends before the question does. The petition claims an ending. The court asked about March."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-fail-g3-resolution-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The princes planned a meeting at Augsburg. Find the report of the assembly they actually held in March."
        },
        {
          id: "ep3-fail-g3-resolution-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that."
        },
        {
          id: "ep3-fail-g3-resolution-judge-2",
          speakerId: "judge_historia",
          text:
            "The petition says Gregory’s part ended in January. Who represented him in March?"
        }
      ],
      "ep3-ev-excommunication": [
        {
          id: "ep3-fail-g3-excomm-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The sentence belongs to 1076. Look beyond Canossa to the election in March 1077."
        },
        {
          id: "ep3-fail-g3-excomm-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that."
        },
        {
          id: "ep3-fail-g3-excomm-judge-2",
          speakerId: "judge_historia",
          text:
            "The petition says Gregory’s part ended in January. Who represented him in March?"
        }
      ],
      "ep3-ev-oath": [
        {
          id: "ep3-fail-g3-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "Close — the oath binds the king to a future judgment, which gestures at an unfinished part. But a gesture is not a hall in March with legates standing in it."
        },
        {
          id: "ep3-fail-g3-oath-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that."
        },
        {
          id: "ep3-fail-g3-oath-judge-2",
          speakerId: "judge_historia",
          text:
            "The petition says Gregory’s part ended in January. Who represented him in March?"
        }
      ],
      "ep3-ev-hugh": [
        {
          id: "ep3-fail-g3-hugh-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The abbot’s deposition ends at the gate. We need someone who followed the story into March."
        },
        {
          id: "ep3-fail-g3-hugh-otto-1",
          speakerId: "chancellor_otto",
          frameId: "stern",
          text: "Last statement of the case, Advocate. Spend it like it is your last."
        },
        {
          id: "ep3-fail-g3-hugh-judge-2",
          speakerId: "judge_historia",
          text:
            "The petition says Gregory’s part ended in January. Who represented him in March?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-g3-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "No. Three witnesses, two patrons, and one judge have now told you what that document is worth. The record remembers who would not listen."
        },
        {
          id: "ep3-fail-g3-chronicle-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "If my part ended at the gate, Advocate, you will find nothing. Your struggle suggests you do not believe that."
        },
        {
          id: "ep3-fail-g3-chronicle-judge-2",
          speakerId: "judge_historia",
          text:
            "The petition says Gregory’s part ended in January. Who represented him in March?"
        }
      ]
    },
    courtFinding: {
      title: "The Story Did Not End at the Gate",
      evidenceId: "ep3-ev-rudolf",
      text:
        "Gregory’s representatives attended the election at Forchheim. As of March 1077 he had yet to decide between the two kings."
    },
    misconception: "canossa_ends_the_story",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 2 },
    partialScoreDelta: { historicalClarity: 1, nuance: 1 },
    missPenalty: { sourceUse: -1 }
  }
];

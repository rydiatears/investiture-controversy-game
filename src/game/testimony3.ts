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
      "At that gate I was not a lord weighing a rival. I was a priest, and before me stood a penitent. I judged a soul, Advocate. Kingdoms did not pass my threshold.",
    pressFeedbackLines: [
      {
        id: "ep3-press-g1-advocate-1",
        speakerId: "junior_advocate",
        text:
          "The court has already entered, Holiness, that the king raced a political calendar to your gate. Did the calendar pass through the gate with him?"
      },
      {
        id: "ep3-press-g1-gregory-1",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Men bring the world with them to confession. The priest is not obliged to receive it."
      },
      {
        id: "ep3-press-g1-advocate-2",
        speakerId: "junior_advocate",
        text: "Three days is long to leave a penitent in the snow."
      },
      {
        id: "ep3-press-g1-gregory-2",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "Three days is short to test a king's sorrow. I have waited longer on smaller men."
      },
      {
        id: "ep3-press-g1-advocate-3",
        speakerId: "junior_advocate",
        text: "Then what ended the waiting, Holiness?"
      },
      {
        id: "ep3-press-g1-gregory-3",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Mercy. Write that down; it will be doubted, and it will still be true."
      }
    ],
    contradictionId: "ep3-contradiction-g1"
  },
  {
    id: "ep3-statement-g2-nodoubt",
    speakerId: "gregory_vii",
    text:
      "Conditions, then — the record may keep its conditions. But hear what it will not shake: I did not waver. The Church acted with one mind at that gate, her judgment untroubled, her course clear. There was no doubt in me, Advocate. There was only the office.",
    pressFeedbackLines: [
      {
        id: "ep3-press-g2-advocate-1",
        speakerId: "junior_advocate",
        text: "Untroubled, Holiness. For all three days?"
      },
      {
        id: "ep3-press-g2-gregory-1",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "The office does not tremble because the man is cold."
      },
      {
        id: "ep3-press-g2-advocate-2",
        speakerId: "junior_advocate",
        text: "And the men around you — your companions, your host?"
      },
      {
        id: "ep3-press-g2-gregory-2",
        speakerId: "gregory_vii",
        frameId: "calm",
        text:
          "Good souls. They saw a weeping king, and they wept. The judgment was not theirs to carry, so they could afford tears. I could not."
      }
    ],
    contradictionId: "ep3-contradiction-g2"
  },
  {
    id: "ep3-statement-g3-finished",
    speakerId: "gregory_vii",
    text:
      "Then let the record say it plainly. I restored a penitent, and my part in the quarrel was finished. What princes did afterward with crowns is their sin or their right — I made no king, and I unmade none. The story, for me, ends at the gate.",
    pressFeedbackLines: [
      {
        id: "ep3-press-g3-advocate-1",
        speakerId: "junior_advocate",
        text: "Ends, Holiness. Rome heard nothing further?"
      },
      {
        id: "ep3-press-g3-gregory-1",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "Rome hears everything. Hearing is not doing."
      },
      {
        id: "ep3-press-g3-advocate-2",
        speakerId: "junior_advocate",
        text: "And when the princes acted — Rome said?"
      },
      {
        id: "ep3-press-g3-gregory-2",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "Rome said what a careful judge says while men are still shouting. Rome reserved judgment."
      },
      {
        id: "ep3-press-g3-advocate-3",
        speakerId: "junior_advocate",
        text: "Reserved it. As something still hers to give."
      },
      {
        id: "ep3-press-g3-gregory-3",
        speakerId: "gregory_vii",
        frameId: "calm",
        text: "...As something still God's to give, through whatever instrument He has appointed. Yes."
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
          "The princes' resolution, Judge. Sworn at Tribur after the excommunication: the king answers at Augsburg at Candlemas, the pope invited to preside — and if he stands bound by anathema a year and a day, the throne is forfeit and the princes free to choose. Candlemas, Judge. He knelt at Canossa in January."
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
          "No, Majesty, and this court will not ask it of you. Accepted, and entered: the penance was performed, and nothing before this court proves it insincere. Entered beside it: the calendar was political — an absolution in January dissolved a tribunal in February. Repentance and rescue arrived in the same act, and the record will not pretend to divide what the king himself could not."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-excommunication": [
        {
          id: "ep3-partial-h1-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The decree, Judge. Excommunication loosed his subjects from their oaths — a king under that bond is a king dissolving. Grief was not the only thing on the mountain with him."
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
            "Accepted, though a stronger proof sat in the Advocate's file. The decree shows what the king stood to lose; it does not show when. Entered, in a smaller hand: the crossing was made under political peril as well as spiritual grief."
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
            "The oath was sworn at the gate's opening, Advocate. The king's claim is about what carried him to the gate. Order matters in this court."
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
        "The princes' resolution set a tribunal at Augsburg and a deadline on the crown. The penance was real, and it was also punctual: repentance and rescue arrived in the same act."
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
          "The court hears the king's anger and does not enter it as error. Accepted, and entered: the absolution was real, and the king left the gate reconciled to the Church. Entered beside it: the kingdom's case was never heard at that gate, and less than seven weeks later the princes proceeded as if no gate existed. Canossa closed a soul's account. It closed nothing else."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-partial-h2-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The pope's own letter to the princes, Judge — absolution granted, and the question of the kingdom expressly reserved for a fuller hearing."
        },
        {
          id: "ep3-partial-h2-henry-1",
          speakerId: "henry_iv",
          frameId: "composed",
          text: "Reserved is not refused, Advocate."
        },
        {
          id: "ep3-partial-h2-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "The king reads carefully — kneeling teaches that. Accepted, in part: by the pope's own pen, absolution and restoration were not the same act, and the second was never performed at the gate. What the princes then did, the letter cannot say. Entered, in a smaller hand."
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
            "The abbot saw the penance and the tears, and then the abbot went home. The king's claim is about the months that followed."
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
        "Less than seven weeks after the absolution, the princes raised Rudolf anti-king with papal legates in the hall and Rome saying neither yes nor no. The reconciliation of a soul was complete; the kingdom's case had not yet begun."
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
          "The oath, Judge — from the pope's own register. Before the bond was loosed, the king swore terms: to answer the princes' complaint at a time of the pope's judgment, or to make peace by his counsel — sureties named, the countess and the abbot among them. Sworn first, Judge. Absolved after."
      },
      {
        id: "ep3-success-g1-gregory-1",
        speakerId: "gregory_vii",
        frameId: "stern",
        text: "A confessor may bind a penance to an absolution, Advocate. The terms were the penance."
      },
      {
        id: "ep3-success-g1-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court has weighed that answer and finds it has force; the record will carry it in the pope's own words. Accepted, and entered: the absolution was a priest's act, and nothing before this court proves it feigned. Entered beside it: the priest took sworn, witnessed, guaranteed terms before he loosed the bond — terms concerning assemblies and judgments, not fasts and psalms. The gate did not keep the world out, Holiness. It admitted the world on conditions."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-partial-g1-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The princes' resolution again, Judge — the pope was invited to preside at Augsburg. His Holiness was not a bystander to the politics. He was its appointed judge, already on the road."
        },
        {
          id: "ep3-partial-g1-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "A judge summoned is not a judge corrupted, Advocate."
        },
        {
          id: "ep3-partial-g1-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "True, Holiness, and the court will not confuse the two. Accepted, in part: the pope stood inside the political frame — invited, expected, en route. What passed at the gate itself, the resolution cannot see. Entered, in a smaller hand."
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
            "The decree is the bond, Advocate. The pope's claim is about the loosing of it. You have brought the lock to a question about the key."
        },
        {
          id: "ep3-fail-g1-excomm-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there."
        },
        {
          id: "ep3-fail-g1-excomm-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"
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
          text: "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there."
        },
        {
          id: "ep3-fail-g1-letter-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"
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
          text: "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there."
        },
        {
          id: "ep3-fail-g1-hugh-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"
        }
      ],
      "ep3-ev-rudolf": [
        {
          id: "ep3-fail-g1-rudolf-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "March again, Advocate. The pope's claim is about January. Keep the order of events, or the events will not keep you."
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
          text: "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-g1-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The chronicle agrees with the pope's claim — which is why the papal party filed it. Agreement is not proof. You should know the difference by now."
        },
        {
          id: "ep3-fail-g1-chronicle-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "The Advocate searches for the world in my courtyard. Persist. You will find what was actually there."
        },
        {
          id: "ep3-fail-g1-chronicle-judge-2",
          speakerId: "judge_historia",
          text: "Judge's question: the pope says only a soul crossed his threshold. What crossed it in writing?"
        }
      ]
    },
    courtFinding: {
      title: "The World Entered on Conditions",
      evidenceId: "ep3-ev-oath",
      text:
        "Before the bond was loosed, the king swore witnessed, guaranteed terms concerning assemblies and judgments. The absolution was a priest's act — performed after the world's business was in writing."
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
          "His Holiness's own letter, Judge — written to the German princes within days. All who were present, it says, pleaded for the king with tears, and wondered at the unaccustomed hardness of our heart. Some cried out that this was not a pontiff's gravity but a tyrant's cruelty. Three days, Judge — while his own companions accused him to his face. And he records every word of it himself."
      },
      {
        id: "ep3-success-g2-gregory-1",
        speakerId: "gregory_vii",
        frameId: "quiet",
        text: "...I wrote it because it was true. I will not unwrite it here."
      },
      {
        id: "ep3-success-g2-judge-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "No, Holiness, and the court honors a pen that would not flatter its own hand. Accepted, and entered: the pope hesitated three days while his companions wept and called him cruel — and the hesitation is entered as gravity, not weakness. A schemer does not agonize; the record will show that this man did. Entered beside it, from the petition: when at last he acted, he acted wholly, and never took it back."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-hugh": [
        {
          id: "ep3-partial-g2-advocate-1",
          speakerId: "junior_advocate",
          text:
            "The abbot's deposition, Judge — he stood beside the pope those three days. Counsel taken and taken again, he swears. A man weighing, not a man decided."
        },
        {
          id: "ep3-partial-g2-gregory-1",
          speakerId: "gregory_vii",
          frameId: "calm",
          text: "Hugh loves me, Advocate. Loving witnesses see struggle in stillness."
        },
        {
          id: "ep3-partial-g2-judge-1",
          speakerId: "judge_historia",
          frameId: "thoughtful",
          text:
            "The pope names the difficulty precisely. Accepted, in part: an eyewitness attests to visible deliberation — an eyewitness who loves both parties, which the court weighs without discarding. What passed within, only the pope's own words could say. Entered, in a smaller hand."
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
          text: "Entered, argued, and about princes. The pope's claim is about the mind behind the gate. Sharply now, Advocate."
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
            "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"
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
            "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"
        }
      ],
      "ep3-ev-oath": [
        {
          id: "ep3-fail-g2-oath-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The oath is entered against another statement. Terms prove conditions, not composure. You are re-arguing a finding."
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
            "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"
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
            "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"
        }
      ],
      "ep3-ev-chronicle": [
        {
          id: "ep3-fail-g2-chronicle-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "The chronicle gives the pope marble serenity, because marble sells. This court prefers testimony with a pulse."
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
            "Judge's question: the pope says there was no doubt in him. Who watched him for three days — and what did he himself put on paper afterward?"
        }
      ]
    },
    courtFinding: {
      title: "The Hesitation Was Gravity",
      evidenceId: "ep3-ev-gregory-letter",
      text:
        "By his own letter, the pope deliberated three days while his companions wept and accused him of cruelty. The record enters the hesitation as the gravity of an honest judge — and notes that when he acted, he acted wholly."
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
          "Forchheim again, Judge — but read the witnesses this time. The pope's legates, present at the raising of a rival king. Rome in the hall. Rome not saying no. Rome reserving the question of two crowns to herself. His Holiness's part did not end at the gate. It grew."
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
          "It will be, Holiness — exactness is the only mercy this court owns. Accepted, and entered: the pope neither made the anti-king nor blessed him. Entered beside it: when the princes made one, Rome stood in the hall and did not forbid it — and the question of the kingdom remained where the pope's own letter had placed it: open, and awaiting his judgment. The storm had not passed; it had changed quarter. Both petitions end their accounts at the gate, and the court now sees why. It is the last moment either side can call a victory."
      }
    ],
    partialSuccessLinesByEvidenceId: {
      "ep3-ev-gregory-letter": [
        {
          id: "ep3-partial-g3-advocate-1",
          speakerId: "junior_advocate",
          text:
            "His Holiness's letter once more, Judge. The question of the kingdom, expressly deferred until a fuller hearing. His own pen kept his part open."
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
            "Both true, Holiness, and the court will carry both. Accepted, in part: by his own letter, the pope's part was not finished — he had reserved it. What became of the reservation, the letter cannot show; for that, the court would want what happened in March. Entered, in a smaller hand."
        }
      ]
    },
    failureFeedbackLines: [
      {
        id: "ep3-fail-g3-generic-judge-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text: "That evidence ends before the question does. The pope claims an ending; the court asked about March."
      }
    ],
    failureFeedbackLinesByEvidenceId: {
      "ep3-ev-resolution": [
        {
          id: "ep3-fail-g3-resolution-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The resolution died at the gate the pope opened — its tribunal never met. You are presenting a cancelled summons against a claim about what followed."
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
            "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"
        }
      ],
      "ep3-ev-excommunication": [
        {
          id: "ep3-fail-g3-excomm-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text: "Lifted, Advocate — fourteen months ago in the world's time, and an hour ago in yours. The claim is about endings."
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
            "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"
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
            "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"
        }
      ],
      "ep3-ev-hugh": [
        {
          id: "ep3-fail-g3-hugh-judge-1",
          speakerId: "judge_historia",
          frameId: "stern",
          text:
            "The abbot left for Cluny when the gate closed. His deposition ends where the pope claims the story does — which is precisely why it cannot test the claim."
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
            "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"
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
            "Judge's question: the pope says his part ended in January. Where was Rome standing in March — and what did Rome not say?"
        }
      ]
    },
    courtFinding: {
      title: "The Story Did Not End at the Gate",
      evidenceId: "ep3-ev-rudolf",
      text:
        "The pope neither made the anti-king nor blessed him — and when the princes made one, Rome stood in the hall, said neither yes nor no, and kept the question of the kingdom open before her own judgment. Both petitions stop at the gate because it is the last scene that flatters either side."
    },
    misconception: "canossa_ends_the_story",
    scoreDelta: { historicalClarity: 2, nuance: 2, sourceUse: 2 },
    partialScoreDelta: { historicalClarity: 1, nuance: 1 },
    missPenalty: { sourceUse: -1 }
  }
];

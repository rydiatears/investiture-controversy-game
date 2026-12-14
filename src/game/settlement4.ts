import type { Scene, SettlementScene } from "./types";

export const episodeFourSettlementScene: SettlementScene = {
  id: "ep4-builder",
  episodeId: "episode-4",
  type: "settlement",
  title: "The Draft Table",
  backgroundId: "wormsSettlement",
  unlockSourceIds: [
    "ep4-src-extorted",
    "ep4-src-exchange",
    "ep4-src-record",
    "ep4-src-imperial-lines",
    "ep4-src-papal-lines"
  ],
  lockedPrompt:
    "Five documents stand between you and that table, Advocate. Read them before you draft. The last negotiators left some very useful warnings in the margins.",
  refusalPreambleLines: [
    {
      id: "ep4-refusal-preamble-1",
      speakerId: "judge_historia",
      frameId: "stern",
      text:
        "The court has read the draft, and the court declines to seal it. Once, Advocate — this court refuses once. Hear why, clause by clause, and then take back your pen."
    }
  ],
  reopeningLines: [
    {
      id: "ep4-refusal-reopening-1",
      speakerId: "judge_historia",
      frameId: "formal",
      text:
        "The draft returns to its drafter. The court has refused once, Advocate. It will not refuse twice — the next submission seals, whatever it says. The evidence is where you left it. So are the findings. Use them."
    }
  ],
  endingMap: {
    concordatStrong: "ep4-ending-concordat-strong",
    concordatStrongPartial: "ep4-ending-concordat-strong-partial",
    concordatWeak: "ep4-ending-concordat-weak",
    partial: "ep4-ending-partial",
    imperial: "ep4-ending-imperial",
    papal: "ep4-ending-papal",
    chaos: "ep4-ending-chaos"
  },
  issues: [
    {
      id: "ep4-issue-ring-staff",
      prompt: "Who bestows the spiritual signs of the bishop's office?",
      clauses: [
        {
          id: "ep4-cl-1a",
          text:
            "The emperor renounces forever investiture with ring and staff. The spiritual signs are bestowed by spiritual hands alone.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-1a-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "I can explain this to my emperor if you give him another way to grant the lands. What sign will you put in his hand?"
            },
            {
              id: "ep4-cl-1a-reaction-canon",
              speakerId: "magister_canon",
              text: "There it is. No man receiving the staff from his bishop need wonder whether the emperor gave him the care of souls."
            }
          ]
        },
        {
          id: "ep4-cl-1b",
          misconception: "custom_equals_right",
          text: "The emperor retains investiture with ring and staff, according to the custom of his ancestors.",
          kind: "wrong",
          direction: "imperial",
          reactionLines: [
            {
              id: "ep4-cl-1b-reaction-otto",
              speakerId: "chancellor_otto",
              text: "His father and grandfather did as much. The emperor would sign this before you finished reading it aloud."
            },
            {
              id: "ep4-cl-1b-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Paschal signed away that very point in captivity. Are we to take a prisoner’s bargain for our model?"
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-1b-refusal-canon",
              speakerId: "magister_canon",
              frameId: "stern",
              text: "Fifty years, three findings, and the draft hands back the ring as if none of it happened."
            },
            {
              id: "ep4-cl-1b-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The emperor would keep the very signs the reformers wanted out of lay hands. What could Rome show its churches for all these years of resistance?"
            },
            {
              id: "ep4-cl-1b-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "In April 1111 Henry won a similar concession from a captive pope. Bishops opposed it and Rome later annulled it. What will keep your clause alive?"
            }
          ]
        },
        {
          id: "ep4-cl-1c",
          misconception: "reform_as_roman_absolutism",
          text:
            "The pope alone bestows ring and staff upon every bishop in Christendom, no other hand, royal or episcopal, touching them.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-1c-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Every bishop in Christendom must come to the pope for his ring? We ask the emperor to lay down the staff. The bishops of the province can still give it."
            },
            {
              id: "ep4-cl-1c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "How long will the see of Mainz stand empty while a man makes the journey to Rome and back?"
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-1c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text:
                "Imagine the bishops of an entire province ready to consecrate a shepherd. Why must they wait for the pope himself to give him the signs?"
            },
            {
              id: "ep4-cl-1c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The pope can defend the bishops’ freedom to consecrate without personally handing each new bishop his ring and staff."
            },
            {
              id: "ep4-cl-1c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "This is an imagined clause. At Worms Henry renounced lay investiture with ring and staff. The grants left other bishops free to give those signs."
            }
          ]
        }
      ]
    },
    {
      id: "ep4-issue-choosing-man",
      prompt: "Who selects a bishop?",
      clauses: [
        {
          id: "ep4-cl-2a",
          text:
            "Bishops and abbots are freely elected under Church law, without simony or violence. Consecration is free.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-2a-reaction-canon",
              speakerId: "magister_canon",
              text: "Let the electors choose a shepherd without fearing a threat or counting a purse of silver. I can take this to Rome."
            },
            {
              id: "ep4-cl-2a-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "And if two men each claim to be elected? The king will want to know whose claim he may support."
            }
          ]
        },
        {
          id: "ep4-cl-2b",
          misconception: "unstated_veto",
          text: "Bishops are chosen by canonical election, the king's assent having been sought beforehand.",
          kind: "partial",
          reactionLines: [
            {
              id: "ep4-cl-2b-reaction-canon",
              speakerId: "magister_canon",
              text:
                "May the electors proceed if the king says no? A courtesy and a veto are very different things, Advocate."
            },
            {
              id: "ep4-cl-2b-reaction-otto",
              speakerId: "chancellor_otto",
              text: "It would work as long as men are reasonable. Both of us have met men."
            }
          ]
        },
        {
          id: "ep4-cl-2c",
          misconception: "election_abolished_by_its_defenders",
          text: "The pope appoints every bishop of the empire directly, no election being held.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-2c-reaction-canon",
              speakerId: "magister_canon",
              text: "Our churches have asked us to protect their elections. This clause replaces them. How shall I explain that to the electors?"
            },
            {
              id: "ep4-cl-2c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "If no election takes place, where is the emperor to hear the claims of two men who dispute the same see?"
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-2c-refusal-canon",
              speakerId: "magister_canon",
              frameId: "stern",
              text:
                "My brief asks for an election free of purchase and intimidation. Your clause gives us a different way of choosing a bishop."
            },
            {
              id: "ep4-cl-2c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The court is testing a settlement in 1122. The churches expected canonical elections. The emperor sought a place at those elections in Germany. What becomes of either provision under this clause?"
            },
            {
              id: "ep4-cl-2c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "At Worms Henry guaranteed canonical elections. Church law can provide for other procedures. Today the pope freely appoints bishops or confirms those lawfully elected."
            }
          ]
        }
      ]
    },
    {
      id: "ep4-issue-lands-rights",
      prompt: "How does a bishop hold the regalia — the lands, tolls, courts, and duties of the crown?",
      clauses: [
        {
          id: "ep4-cl-3a",
          text:
            "The bishop-elect receives the regalia from the emperor by the scepter, and renders to the crown what law and custom attach to them.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-3a-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "The scepter for the lands. The staff for the flock. Now I can tell the emperor precisely what service he may ask."
            },
            {
              id: "ep4-cl-3a-reaction-canon",
              speakerId: "magister_canon",
              text: "And now the bishop can receive the lands without seeming to receive his sacred office from the emperor."
            }
          ]
        },
        {
          id: "ep4-cl-3b",
          misconception: "investiture_in_gloves",
          text: "The regalia are granted before any election, to candidates of the king's own choosing.",
          kind: "wrong",
          direction: "imperial",
          reactionLines: [
            {
              id: "ep4-cl-3b-reaction-otto",
              speakerId: "chancellor_otto",
              text: "So the king picks the man first and waits for the electors to catch up. Efficient. I doubt Canon will miss it."
            },
            {
              id: "ep4-cl-3b-reaction-canon",
              speakerId: "magister_canon",
              text: "Indeed. How free are the electors if the king has already given their church’s lands to his favorite?"
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-3b-refusal-canon",
              speakerId: "magister_canon",
              frameId: "stern",
              text: "The draft lets the emperor choose a favorite before the electors even meet. What happens if they choose someone else?"
            },
            {
              id: "ep4-cl-3b-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "Imagine the electors choose a worthy man. A different man already holds the revenues that support the church and its poor. How much freedom have you left them?"
            },
            {
              id: "ep4-cl-3b-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "At Worms the grant of regalia followed the choice of a bishop. Think what would change if an emperor could make the grant first."
            }
          ]
        },
        {
          id: "ep4-cl-3c",
          misconception: "purity_at_any_cost",
          text:
            "The churches return all royal lands and rights to the crown, keeping their offerings and their own inherited property.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-3c-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Paschal hoped that giving back the rights of the crown would free bishops to attend to their flocks. Have you seen the objections in the margin?"
            },
            {
              id: "ep4-cl-3c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "Take Anselm’s bridge. Tomorrow the toll belongs to the king. Whose men will collect it? Who will pay for repairs? Multiply that question by every crossing on the Rhine."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-3c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text: "Paschal wanted bishops free to care for souls. Read his proposal of February 1111, then ask why it failed."
            },
            {
              id: "ep4-cl-3c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "A bishop returns a market, a court, perhaps a whole town. Who then bears the cost of governing it? The proposal met fierce resistance in 1111."
            },
            {
              id: "ep4-cl-3c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "In February 1111 Paschal proposed returning royal rights in exchange for an end to lay investiture. The plan collapsed amid opposition. By April Henry had extracted a very different bargain from his prisoner."
            }
          ]
        }
      ]
    },
    {
      id: "ep4-issue-german-exception",
      prompt: "What happens where the emperor's need is greatest — the elections of the German kingdom?",
      clauses: [
        {
          id: "ep4-cl-4a",
          text:
            "In Germany the emperor attends elections. If electors disagree, he may support the better claim with the provincial bishops’ advice. He grants regalia before consecration. Elsewhere in the empire he grants them within six months afterward.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-4a-reaction-canon",
              speakerId: "magister_canon",
              text:
                "The emperor may help the better claim under the bishops’ guidance. If he tries to name his own man, I shall have this clause read back to him."
            },
            {
              id: "ep4-cl-4a-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "In the room, before the consecration, for the kingdom that is his life's blood. The king can stand in front of the princes with this and keep his voice steady."
            }
          ]
        },
        {
          id: "ep4-cl-4b",
          misconception: "one_rule_fits_all",
          text:
            "In all parts of the empire alike, the one elected receives the regalia within six months after consecration, the emperor being present at no election.",
          kind: "partial",
          reactionLines: [
            {
              id: "ep4-cl-4b-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "The rule for Burgundy, everywhere. In Germany, the king might have to wait half a year after consecration to settle the service owed to him. He will sign it, then press to change it."
            },
            {
              id: "ep4-cl-4b-reaction-canon",
              speakerId: "magister_canon",
              text: "That leaves the electors free. I still need an answer for Otto about the German lands."
            }
          ]
        },
        {
          id: "ep4-cl-4c",
          misconception: "crown_without_stake",
          text: "The emperor has no part in elections or in the bestowal of regalia, in any part of the empire, in any form.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-4c-reaction-canon",
              speakerId: "magister_canon",
              text: "Where does this leave the towns that depend on rights granted by the emperor? Their people are part of the bishop’s flock too."
            },
            {
              id: "ep4-cl-4c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "A church may hold a town with its courts and tolls. If the king can no longer grant those rights, how shall he claim the service due for them?"
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-4c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text:
                "You have left the crown responsible for a kingdom while cutting the ties that help it govern. Who will answer for those lands?"
            },
            {
              id: "ep4-cl-4c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The bishops hold rights that came from the crown. If the emperor can no longer grant them, the draft must explain who now holds those rights and who owes the service attached to them."
            },
            {
              id: "ep4-cl-4c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "The 1122 grants gave the emperor a role in German elections and the right to grant the regalia. Where did the agreement draw the limit on his part in choosing a bishop?"
            }
          ]
        }
      ]
    }
  ]
};

const endingCharacterPlacements = [
  { characterId: "judge_historia", position: "center" as const, frameId: "formal" as const },
  { characterId: "chancellor_otto", position: "right" as const, frameId: "formal" as const },
  { characterId: "magister_canon", position: "left" as const, frameId: "formal" as const }
];

export const episodeFourSettlementScenes: Scene[] = [
  episodeFourSettlementScene,
  {
    id: "ep4-ending-concordat-strong",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Concordat Reached",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-concordat-strong-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court will seal the draft. Clerk, make two grants. In his, the emperor renounces investiture with ring and staff and guarantees free election and consecration. In his, the pope allows the emperor to attend German elections and grant the regalia by scepter. Each will go home with the other’s promise."
      },
      {
        id: "ep4-ending-concordat-strong-2",
        speakerId: "chancellor_otto",
        frameId: "quiet",
        text: "...I can stand before the king with this. Fifty years, Advocate. I had a beard when this began, and it was not gray."
      },
      {
        id: "ep4-ending-concordat-strong-3",
        speakerId: "magister_canon",
        frameId: "quiet",
        text: "And I before the pope. Otto, do you remember the widow at Anselm’s altar?"
      },
      {
        id: "ep4-ending-concordat-strong-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "I remember her. Anselm offered Mass for her husband. His officers collected the toll when she crossed the bridge. Nothing in the emperor’s gift of that toll could make Anselm a bishop. Your draft lets the crown grant its rights and call him to account for them. It leaves the Church free to choose and consecrate her shepherd."
      },
      {
        id: "ep4-ending-concordat-strong-5",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text: "Entered, sealed, and — for the first time in this court's memory — finished."
      },
      {
        id: "ep4-ending-concordat-strong-6",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "One last question to take home, Advocate. If the emperor wrongs that widow tomorrow, who must have the courage to tell him? The court is adjourned."
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-concordat-strong-partial",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Concordat Reached",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-concordat-strong-partial-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court will seal the draft. One clause departs from the settlement the negotiators reached at Worms. Your version will stand beside theirs. A clerk may find that the distance between the two comes down to a single word."
      },
      {
        id: "ep4-ending-concordat-strong-partial-insert",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "The clerk has marked the difference. When the next see falls vacant, ask who gains a choice under your wording and who must wait."
      },
      {
        id: "ep4-ending-concordat-strong-partial-2",
        speakerId: "chancellor_otto",
        frameId: "quiet",
        text: "...I can stand before the king with this. Fifty years, Advocate. I had a beard when this began, and it was not gray."
      },
      {
        id: "ep4-ending-concordat-strong-partial-3",
        speakerId: "magister_canon",
        frameId: "quiet",
        text: "And I before the pope. Otto, do you remember the widow at Anselm’s altar?"
      },
      {
        id: "ep4-ending-concordat-strong-partial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "I remember her. Anselm offered Mass for her husband. His officers collected the toll when she crossed the bridge. Nothing in the emperor’s gift of that toll could make Anselm a bishop. Your draft lets the crown grant its rights and call him to account for them. It leaves the Church free to choose and consecrate her shepherd."
      },
      {
        id: "ep4-ending-concordat-strong-partial-5",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text: "Entered, sealed, and — for the first time in this court's memory — finished."
      },
      {
        id: "ep4-ending-concordat-strong-partial-6",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "One last question to take home, Advocate. If the emperor wrongs that widow tomorrow, who must have the courage to tell him? The court is adjourned."
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-concordat-weak",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Concordat Reached",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-concordat-weak-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court seals the draft. You have found terms both parties can live with, but the clerk will preserve the wording you chose. When the next election is disputed, an archbishop and an emperor may read the same sentence very differently."
      },
      {
        id: "ep4-ending-concordat-weak-2",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text: "I can stand before the king with it. I will stand slightly less straight than I had hoped."
      },
      {
        id: "ep4-ending-concordat-weak-3",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "I shall take it to the Holy Father. I know which passages he will read twice."
      },
      {
        id: "ep4-ending-concordat-weak-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "Remember Anselm. The emperor could give him rights over a bridge. Only the Church could consecrate him a bishop. Look back at your clauses when you read the two historical grants. Where might the next dispute begin? The court is adjourned."
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-partial",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Partial Settlement",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-partial-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court seals your second draft as promised. Three clauses can stand. The clerk has marked the fourth. Let us imagine its first test."
      },
      {
        id: "ep4-ending-partial-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "A bishop has died. His flock needs a shepherd. I have an imperial courier at my door asking what happens next."
      },
      {
        id: "ep4-ending-partial-3",
        speakerId: "magister_canon",
        frameId: "stern",
        text: "And I have the same question from the clergy of the cathedral. Shall we send them the same answer, Otto?"
      },
      {
        id: "ep4-ending-partial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "There is the danger. One disputed clause may leave those men waiting for different answers. Compare it with the grants of 1122. What would you change before the courier rides?"
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-imperial",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Imperial Overreach",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-imperial-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court seals the second draft. Several clauses strengthen the emperor’s hand. Now imagine a see falls vacant and the emperor has a favorite."
      },
      {
        id: "ep4-ending-imperial-2",
        speakerId: "magister_canon",
        frameId: "stern",
        text:
          "Will the electors dare choose someone else? And if his favorite receives the staff, will he dare tell his benefactor when the king has sinned?"
      },
      {
        id: "ep4-ending-imperial-3",
        speakerId: "chancellor_otto",
        frameId: "quiet",
        text:
          "I can tell my emperor what he has gained. I cannot tell him who will trust the next election."
      },
      {
        id: "ep4-ending-imperial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "We have seen how quickly the grant Henry obtained from a captive pope in 1111 fell apart. In this imagined ending the churches contest the emperor’s choice and the quarrel begins again. Which of your clauses gave him that opening?"
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-papal",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Beyond the Papal Petition",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-papal-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court seals the second draft. Clerk, put Canon’s memorandum beside it. How much of what you have written did the pope actually ask for?"
      },
      {
        id: "ep4-ending-papal-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "I promised the emperor an account of his part in the settlement. I can already hear his first question. What becomes of the rights we granted the churches?"
      },
      {
        id: "ep4-ending-papal-3",
        speakerId: "magister_canon",
        frameId: "quiet",
        text:
          "And I promised the churches a way to choose their shepherds freely. You have gone beyond the terms I brought you, Advocate. Some of the first objections may come from bishops."
      },
      {
        id: "ep4-ending-papal-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "In this imagined ending the envoys reopen negotiations. Compare your clauses with the promises Calixtus actually secured. Which of your additions was necessary to keep the Church free?"
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-chaos",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Chaos Continues",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-chaos-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court seals the second draft. One clause pulls toward the emperor, another toward Rome. Let us test them together. A bishop has died this morning. Who chooses his successor and who grants the lands?"
      },
      {
        id: "ep4-ending-chaos-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "If the emperor acts on the clause he likes best, can the electors still choose freely?"
      },
      {
        id: "ep4-ending-chaos-3",
        speakerId: "magister_canon",
        frameId: "stern",
        text:
          "If the electors proceed, will their new bishop receive the rights his church depends on? We owe them a clear answer."
      },
      {
        id: "ep4-ending-chaos-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "In this imagined ending each envoy goes home with a different answer. The quarrel continues. Compare your draft with the grants at Worms. Follow one bishop from election to consecration and see where your clauses get in each other’s way."
      }
    ],
    nextSceneId: "ep4-reflection"
  }
];

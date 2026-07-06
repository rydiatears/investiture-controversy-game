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
    "Not yet, Advocate. Five documents stand between you and that table, and the last five drafts died of skipping them. Read; then build.",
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
                "The king loses a ceremony and keeps his teeth. My side can carry this — barely, and only if the rest of the draft remembers us."
            },
            {
              id: "ep4-cl-1a-reaction-canon",
              speakerId: "magister_canon",
              text: "Fifty years, and there is the sentence they were about. Rome can build on this stone."
            }
          ]
        },
        {
          id: "ep4-cl-1b",
          text: "The emperor retains investiture with ring and staff, according to the custom of his ancestors.",
          kind: "wrong",
          direction: "imperial",
          reactionLines: [
            {
              id: "ep4-cl-1b-reaction-otto",
              speakerId: "chancellor_otto",
              text: "Every emperor since the first Otto has done it. The king would sign this before you finished reading it aloud."
            },
            {
              id: "ep4-cl-1b-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Then the war was for nothing and the reform was wrong. No pope can sign it and remain pope. Not this one; not any."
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
                "The clause asks the reform to un-happen. The court has entered — you argued it — that the signs are sacred and the claim against lay hands was real and old. A settlement built on one side's memory loss is not a settlement."
            },
            {
              id: "ep4-cl-1b-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: this clause was law once — extorted in the year 1111, while the pope sat imprisoned. Rome repudiated it the moment the coercion lifted, and the war it purchased resumed within the year."
            }
          ]
        },
        {
          id: "ep4-cl-1c",
          text:
            "The pope alone bestows ring and staff upon every bishop in Christendom, no other hand, royal or episcopal, touching them.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-1c-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Generous to Rome — too generous. The archbishops and their provinces have consecrated their own for a thousand years. Rome does not want every ring in its own hand. It wants no lay hands on any."
            },
            {
              id: "ep4-cl-1c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "So the pope becomes emperor of the Church entire. My king would rather keep fighting — and, mark this, so would half the bishops."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-1c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text:
                "You have not freed the Church from the crown, Advocate. You have chained every church to a single throne — it merely stands in Rome."
            },
            {
              id: "ep4-cl-1c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The clause tramples the very churches it claims to serve: a thousand years of provinces consecrating their own, traded for a monopoly nobody sought. The reform's claim was freedom from lay hands — not the abolition of every hand but one."
            },
            {
              id: "ep4-cl-1c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: no party at Worms proposed this, because no party could survive proposing it. A draft more papal than the pope is not piety. It is invention."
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
            "Bishops and abbots are chosen by canonical election: the clergy of the church electing freely, according to the law of the Church.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-2a-reaction-canon",
              speakerId: "magister_canon",
              text: "The reform's second stone. Election belongs to the church that must live under the man."
            },
            {
              id: "ep4-cl-2a-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "Freely. Hm. The king will want to know what happens when freely elects his enemy — this draft had better answer that somewhere before it ends."
            }
          ]
        },
        {
          id: "ep4-cl-2b",
          text: "Bishops are chosen by canonical election, the king's assent having been sought beforehand.",
          kind: "partial",
          reactionLines: [
            {
              id: "ep4-cl-2b-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Assent sought is a courtesy; assent required is a chain. This clause does not say which it is — and unsaid things are where wars winter."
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
          text: "The pope appoints every bishop of the empire directly, no election being held.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-2c-reaction-canon",
              speakerId: "magister_canon",
              text: "You would abolish the very elections the reform bled for. This is not the Church's claim. It is a parody of it."
            },
            {
              id: "ep4-cl-2c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "And every diocese becomes a Roman garrison. The princes would burn this draft in the square, and I would lend them the torch."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-2c-refusal-canon",
              speakerId: "magister_canon",
              frameId: "stern",
              text:
                "Election is the thing itself, Advocate — the freedom this quarrel's confessors and exiles paid for. This clause abolishes it in Rome's name. I decline the honor."
            },
            {
              id: "ep4-cl-2c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The clause tramples both parties at once: the churches lose the elections the reform fought to free, and the crown watches every diocese become a foreign appointment. The court has entered that both sides' claims were real. This clause finds that neither was."
            },
            {
              id: "ep4-cl-2c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: even at the reform's high-water mark, no pope claimed this. What no victor demands, no treaty should volunteer."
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
                "The scepter, not the staff. Lands from the king's hand, the office from God's. The king keeps his servants and the pope keeps his shepherds. I can sell this."
            },
            {
              id: "ep4-cl-3a-reaction-canon",
              speakerId: "magister_canon",
              text: "The lands were never the sacrament. Rome has known it longer than it has said it — now the draft can say it for us."
            }
          ]
        },
        {
          id: "ep4-cl-3b",
          text: "The regalia are granted before any election, to candidates of the king's own choosing.",
          kind: "wrong",
          direction: "imperial",
          reactionLines: [
            {
              id: "ep4-cl-3b-reaction-otto",
              speakerId: "chancellor_otto",
              text: "Efficient. And a lie with better manners — choosing the man by choosing whom to endow is investiture wearing gloves."
            },
            {
              id: "ep4-cl-3b-reaction-canon",
              speakerId: "magister_canon",
              text: "The reform can read, Chancellor. So can Rome. This clause is the war, continued by paperwork."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-3b-refusal-canon",
              speakerId: "magister_canon",
              frameId: "stern",
              text: "Investiture wearing gloves, as the Chancellor himself put it. The reform can read a clause through its costume."
            },
            {
              id: "ep4-cl-3b-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The clause tramples free election by the purse: whoever chooses whom to endow chooses the man, and the ceremony downstairs becomes theater. The court has entered that the office stood in both worlds — this drafts one world buying the other."
            },
            {
              id: "ep4-cl-3b-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: control by endowment is how the quarrel began, not how it ends. A treaty that restates the grievance in better handwriting settles nothing."
            }
          ]
        },
        {
          id: "ep4-cl-3c",
          text:
            "The Church restores to the crown all regalia whatsoever — cities, lands, tolls, courts — and bishops shall live upon tithes and offerings alone.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-3c-reaction-canon",
              speakerId: "magister_canon",
              text:
                "It was tried, Advocate. I have read the account until I know it by heart: the most spiritual clause ever drafted, and it did not survive being read aloud."
            },
            {
              id: "ep4-cl-3c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "Because the empire runs on those lands and on the men who hold them. Strip the bishops and you do not purify the Church — you decapitate the kingdom and beggar the shepherds in one stroke."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-3c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text: "The most spiritual clause ever drafted, Advocate. It has been tried. I have read what happened next, and so have you."
            },
            {
              id: "ep4-cl-3c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The clause tramples nearly everyone: the bishops lose the lands that feed their churches, the crown loses the sworn service of the men who hold a third of the kingdom, and the poor lose both. Purity purchased at the price of the world it was meant to serve."
            },
            {
              id: "ep4-cl-3c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: proposed in February 1111, read aloud at a coronation, and dead before sunset — withdrawn amid the revolt of the very bishops it claimed to liberate. The court admires the sentiment. The court does not seal sentiments."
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
            "In the German kingdom, elections are held in the presence of the emperor, and the one elected receives the regalia by the scepter before his consecration. In the rest of the empire, within six months after.",
          kind: "sound",
          reactionLines: [
            {
              id: "ep4-cl-4a-reaction-canon",
              speakerId: "magister_canon",
              text:
                "Presence is not appointment, and a scepter is not a staff. It is more than Rome dreamed of conceding — and less than Rome feared. The distinction holds; I have checked it twice."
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
          text:
            "In all parts of the empire alike, the one elected receives the regalia within six months after consecration, the emperor being present at no election.",
          kind: "partial",
          reactionLines: [
            {
              id: "ep4-cl-4b-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "The Burgundian rule, everywhere. Livable in Burgundy. But in Germany, the king learns who holds a third of his lands half a year after the man is sacred and settled. The crown will sign it, and then it will lean on it — and leaning breaks things."
            },
            {
              id: "ep4-cl-4b-reaction-canon",
              speakerId: "magister_canon",
              text: "Cleaner for Rome, I confess. Clean is not the same as durable."
            }
          ]
        },
        {
          id: "ep4-cl-4c",
          text: "The emperor has no part in elections or in the bestowal of regalia, in any part of the empire, in any form.",
          kind: "wrong",
          direction: "papal",
          reactionLines: [
            {
              id: "ep4-cl-4c-reaction-canon",
              speakerId: "magister_canon",
              text: "And who defends the churches, when the crown owes them nothing? The reform never asked for a king with no reason to care."
            },
            {
              id: "ep4-cl-4c-reaction-otto",
              speakerId: "chancellor_otto",
              text:
                "The bishops hold a third of the German lands, Advocate. A king with no bond to the men who hold a third of his kingdom is not a king. It is a war that has not started yet."
            }
          ],
          refusalLines: [
            {
              id: "ep4-cl-4c-refusal-otto",
              speakerId: "chancellor_otto",
              frameId: "stern",
              text:
                "A third of the German lands, Advocate, held by men the crown may no longer know, bind, or trust. You have not drafted the king out of the Church. You have drafted him out of his kingdom."
            },
            {
              id: "ep4-cl-4c-refusal-historia-1",
              speakerId: "judge_historia",
              text:
                "The clause tramples the crown's one interest this court has found legitimate at every step since the first case: that the man who holds imperial lands be bound to the empire. Remove every bond and you do not get a free Church — you get an ungovernable one, and a king with fifty years of reasons to take it back."
            },
            {
              id: "ep4-cl-4c-refusal-historia-2",
              speakerId: "judge_historia",
              text:
                "History's note: the settlement this quarrel finally reached did not exclude the king. Ask why a Church that had fought fifty years for freedom chose, freely, to keep him in the room."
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
          "The court has read the draft, and finds it does what fifty years could not: it loses the war for both sides, and ends it for both. Before sealing, the court makes one amendment — of form, not substance. The record will not carry one treaty. It will carry two privileges, each freely granted: the emperor's, renouncing the ring and the staff; the pope's, granting elections in the royal presence and the regalia by the scepter. Two gifts, freely given. That way neither side spoke first — and each may tell its grandsons it conceded nothing that was truly its own."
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
        text: "And I before the pope. Chancellor — it appears we were counsel to the same client all along."
      },
      {
        id: "ep4-ending-concordat-strong-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "You were. Everyone in this court always is. The record now reads, in the order of its own findings: that the office stood in both worlds; that crown and altar each claimed it with real authority; that neither could take it whole — a true absolution, a real politics, and no ending; and that peace came when the office was divided along the seam where it had always been joined. Spiritual signs from spiritual hands. Lands and duties from the crown. The one man, standing in both worlds, exactly as the first case found him."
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
          "The court has no further cases, Advocate. Go and be one of the grandsons this settlement was written for. And when someone tells you an old quarrel had a simple villain — you know the procedure. Ask for the record."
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
          "The court has read the draft, and finds it does what fifty years could not: it loses the war for both sides, and ends it for both. Before sealing, the court makes one amendment — of form, not substance. The record will not carry one treaty. It will carry two privileges, each freely granted: the emperor's, renouncing the ring and the staff; the pope's, granting elections in the royal presence and the regalia by the scepter. Two gifts, freely given. That way neither side spoke first — and each may tell its grandsons it conceded nothing that was truly its own."
      },
      {
        id: "ep4-ending-concordat-strong-partial-insert",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "The court notes one clause entered in a smaller hand. History will lean on that seam — it always finds the smaller hand. The settlement holds regardless. The record simply knows where to watch."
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
        text: "And I before the pope. Chancellor — it appears we were counsel to the same client all along."
      },
      {
        id: "ep4-ending-concordat-strong-partial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "You were. Everyone in this court always is. The record now reads, in the order of its own findings: that the office stood in both worlds; that crown and altar each claimed it with real authority; that neither could take it whole — a true absolution, a real politics, and no ending; and that peace came when the office was divided along the seam where it had always been joined. Spiritual signs from spiritual hands. Lands and duties from the crown. The one man, standing in both worlds, exactly as the first case found him."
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
          "The court has no further cases, Advocate. Go and be one of the grandsons this settlement was written for. And when someone tells you an old quarrel had a simple villain — you know the procedure. Ask for the record."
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
          "The court has read the second draft, and it seals. The settlement is sound: the signs from spiritual hands, the lands from the crown, the elections free and witnessed, the kingdom's need answered. The record will also carry — in a hand only the court will read — that the road here ran through a draft the court refused, and that the treaty arrived the way most treaties do: late, revised, and better for the bruises."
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
          "The pope will sign it, denounce it once for form, and keep it for four hundred years. Which, Advocate, is what winning looks like from inside history — you should know that by now."
      },
      {
        id: "ep4-ending-concordat-weak-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record reads as it would have read: both worlds, both claims, no simple victory — and a peace along the true seam. Entered, sealed, finished. The court has no further cases, Advocate. When someone tells you an old quarrel had a simple villain, you know the procedure. Ask for the record."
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
          "The court warned once, and the court keeps its word: the draft seals as written. Three clauses hold the true seam. One does not — and the record will name it plainly, because someone's grandson will need to know where the peace was thin."
      },
      {
        id: "ep4-ending-partial-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "Half my side will call it victory and half will call it surrender, which is how I know it is neither. It is a truce wearing a treaty's seal."
      },
      {
        id: "ep4-ending-partial-3",
        speakerId: "magister_canon",
        frameId: "stern",
        text: "It will hold while the men who signed it live, Advocate. Treaties with a trampled clause always do. It is the sons who reread them."
      },
      {
        id: "ep4-ending-partial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record's last entry: a settlement, signed and genuine, with one clause that answers neither the findings of this court nor the interests of the parties. History will test that clause within a generation — history always audits the seam. What the auditors find is beyond this record, which closes here: nearly finished, which the court enters without contempt. Nearly was more than fifty years managed before you."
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
          "The court warned once. The draft seals as written: a settlement in which the crown's claims stand whole and the reform's stand cancelled. The court does not doubt it will be signed. Documents like this are always signed. The question the record must answer is what happens after the ink."
      },
      {
        id: "ep4-ending-imperial-2",
        speakerId: "magister_canon",
        frameId: "stern",
        text:
          "Rome will repudiate it — this pope or the next, the moment it can be done without a spear at the throat. Not from pride, Advocate. Because the court itself entered, two cases ago, that the reform's claims were real, and old, and written. A church ordered to forget its own case does not forget. It waits."
      },
      {
        id: "ep4-ending-imperial-3",
        speakerId: "chancellor_otto",
        frameId: "quiet",
        text:
          "And my side will spend a generation defending a total victory, which is the most expensive thing a crown can own. I asked you for a draft I could call no surrender. You have handed me one the other side can call nothing else."
      },
      {
        id: "ep4-ending-imperial-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record's last entry: the war resumed, wearing the treaty's name. What was extorted in 1111 lasted a year; the court sees no reason this should last longer. The controversy outlives the settlement, and the record cannot close — it can only stop. The court adjourns unfinished, which it enters with regret and without surprise. Fifty years of drafts in that chest, Advocate. Yours joins them."
      }
    ],
    nextSceneId: "ep4-reflection"
  },
  {
    id: "ep4-ending-papal",
    episodeId: "episode-4",
    type: "dialogue",
    title: "Papal Overreach",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: endingCharacterPlacements,
    lines: [
      {
        id: "ep4-ending-papal-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court warned once. The draft seals as written: a settlement in which the reform's claims stand whole and the crown is drafted out of its own kingdom. The court does not doubt Rome could be persuaded to sign it. The question the record must answer is who else must live under it — and whether they will."
      },
      {
        id: "ep4-ending-papal-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "The bishops hold a third of the German lands, and this draft cuts every bond between those lands and the crown that must defend them. The princes will not wait for the king's answer — they will give their own, and it will be armed. Not from impiety, Advocate. Because a kingdom cannot run on lands that owe it nothing."
      },
      {
        id: "ep4-ending-papal-3",
        speakerId: "magister_canon",
        frameId: "quiet",
        text:
          "And the Church will discover what the most spiritual clause ever drafted discovered in 1111: that shepherds beggared in the name of purity feed no one, and that the reform's own bishops will be the first to revolt. I asked you for a draft I could call no surrender. This one I cannot even call mercy."
      },
      {
        id: "ep4-ending-papal-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record's last entry: the settlement served an idea of the Church that the Church itself, when it was offered, refused — and the war resumed with the crown's grievance now entered as legitimate. The controversy outlives the settlement; the record stops without closing. The court adjourns unfinished. The chest of dead drafts is in the chamber, Advocate. It has room."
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
          "The court warned once. The draft seals as written — and the court has read it three times, because it could not at first believe its order. One clause hands victory to the crown; another hands it to Rome. Each side will read the whole and find its defeat in it. A treaty both parties lose is not a compromise, Advocate. A compromise divides the office along its true seam. This divides it along whatever line the pen happened to be on."
      },
      {
        id: "ep4-ending-chaos-2",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "I cannot tell the king what he has kept. Canon cannot tell the pope what Rome has won. A settlement no counsel can explain is a settlement no envoy can defend."
      },
      {
        id: "ep4-ending-chaos-3",
        speakerId: "magister_canon",
        frameId: "stern",
        text:
          "It will be signed — desperate men sign — and then each side will enforce the clauses it likes and ignore the ones it does not, which has a name, Advocate. The name is the last fifty years."
      },
      {
        id: "ep4-ending-chaos-4",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The record's last entry: the quarrel continued under a document that described it without ending it. The controversy outlives the settlement; the record stops without closing; the court adjourns unfinished. Study the chest of drafts, Advocate — every one of them is also a set of clauses that did not answer each other. Yours will file beside them, and teach the next drafter what it taught you."
      }
    ],
    nextSceneId: "ep4-reflection"
  }
];

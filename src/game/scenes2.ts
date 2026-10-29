import { episodeTwoContradictions, episodeTwoTestimonyStatements } from "./testimony2";
import type { FeedbackLine, Scene } from "./types";

const episodeTwoRequiredEvidenceIds = [
  "ep2-ev-proclamation",
  "ep2-ev-oath",
  "ep2-ev-attestation",
  "ep2-ev-codex",
  "ep2-ev-roll",
  "ep2-ev-letter"
];

const episodeTwoIncompleteFeedback =
  "The court needs the full file before testimony: the roll and the king's letter from Worms, the codex and the attestation from the archive, the proclamation and the oath from the annex.";

const episodeTwoInvestigationCompleteFeedbackLines: FeedbackLine[] = [
  {
    id: "ep2-investigation-complete-judge-1",
    speakerId: "judge_historia",
    frameId: "stern",
    text:
      "Six exhibits — the king's, the pope's, and the court's own files. Notice, Advocate, that the strongest of them disagree with one another and are all true. The court will now hear the king."
  },
  {
    id: "ep2-investigation-complete-otto-1",
    speakerId: "chancellor_otto",
    frameId: "thoughtful",
    text:
      "A last word from your patron. Henry will make it easy to forget that he is half right. Do not forget. The half that is right is the half I am paying you to save."
  }
];

export const episodeTwoScenes: Scene[] = [
  {
    id: "ep2-opening-court",
    episodeId: "episode-2",
    type: "dialogue",
    title: "A Petition in the Imperative",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "chancellor_otto", position: "right", frameId: "formal" }
    ],
    lines: [
      {
        id: "ep2-open-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text: "The court is in receipt of a petition. It does not often receive petitions written in the imperative mood."
      },
      {
        id: "ep2-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "From Henry, king of the Romans. He instructs the court to seal the verdict of Worms as the record: that his bishops freely and lawfully renounced Gregory — a false monk, seated by fraud, with no claim on kings and no argument worth the name."
      },
      {
        id: "ep2-open-3",
        speakerId: "junior_advocate",
        text: "Instructs?"
      },
      {
        id: "ep2-open-4",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "Kings request nothing, Advocate. The petition will be heard like any other. This court does not take dictation — not even from crowns."
      },
      {
        id: "ep2-open-5",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "Understand me before you begin. Parts of that petition I would carve in stone. The bishops of Worms had real grievances, and no pope had ever deposed a crowned king — the outrage is not invented. But an untested record is worth nothing, Advocate — least of all to the empire. If the king's every word is true, the testing will cost him nothing."
      },
      {
        id: "ep2-open-6",
        speakerId: "junior_advocate",
        text: "So I am retained against my own patron's king."
      },
      {
        id: "ep2-open-7",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "You are retained against an untested record. The king will testify in defense of his petition. The archive and the assembly hall at Worms have been preserved for examination — and the records annex holds the petition itself. If anything was left out at Worms, it is in those rooms. Go and see. And read."
      },
      {
        id: "ep2-open-8",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "One more thing, Advocate. This court's patience now has a price. Present carelessly, and the record will note it against you. Begin."
      }
    ],
    nextSceneId: "ep2-records-annex"
  },
  {
    id: "ep2-records-annex",
    episodeId: "episode-2",
    type: "investigation",
    title: "Court Records Annex",
    backgroundId: "recordsAnnex",
    introduction:
      "The court's records office holds the king's petition — and the files of every case this court has sealed. Begin with what the petition itself leans on.",
    requiredEvidenceIds: episodeTwoRequiredEvidenceIds,
    incompleteFeedback: episodeTwoIncompleteFeedback,
    completeFeedbackLines: episodeTwoInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep2-exit-annex-to-archive",
        label: "Go to the Archive",
        targetSceneId: "ep2-archive",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep2-hotspot-proclamation",
        label: "A Proclamation, Splendidly Sealed",
        rect: { xPct: 59.49, yPct: 25, widthPct: 14.67, heightPct: 36 },
        evidenceId: "ep2-ev-proclamation",
        description: "The assembly's public declaration of its own good faith.",
        collectFeedback:
          "Evidence added: the assembly's proclamation. Red wax, fine words — note what it proves, and on whose word."
      },
      {
        id: "ep2-hotspot-oath-file",
        label: "A Filed Oath",
        rect: { xPct: 79.34, yPct: 33, widthPct: 10.35, heightPct: 17 },
        evidenceId: "ep2-ev-oath",
        description: "A plain sworn parchment, pulled from the court's own files.",
        collectFeedback:
          "Evidence added: Oath of Fealty, from the court's own files. Entered once already, last case; still binding."
      },
      {
        id: "ep2-hotspot-petition-ledger",
        label: "The petition ledger",
        rect: { xPct: 10.31, yPct: 36, widthPct: 18.12, heightPct: 30 },
        description:
          "Petitions entered by season. Most ask the court to remember something. The king's is the only one this year that instructs it to.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-seal-press",
        label: "The seal press",
        rect: { xPct: 34.47, yPct: 32, widthPct: 12.08, heightPct: 28 },
        description:
          "The court's seal, kept under lock. What it touches becomes the account every chronicle copies. The clerk cleans it daily and looks at no one while he does.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-verdict-shelf",
        label: "Shelf of sealed verdicts",
        rect: { xPct: 26.7, yPct: 13, widthPct: 20.71, heightPct: 17 },
        description:
          "Rows of closed cases, each ribboned shut. Somewhere in every one, someone's half-truth died asking questions. The bishop's case from last season sits third from the left.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-clerks-placard",
        label: "The clerk's placard",
        rect: { xPct: 50, yPct: 21, widthPct: 8.63, heightPct: 26 },
        description:
          "Rules of the records office, posted: no document leaves; no seal without a ruling; read before you argue. The third rule is underlined twice, in a tired hand.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep2-cross-examination"
  },
  {
    id: "ep2-archive",
    episodeId: "episode-2",
    type: "investigation",
    title: "The Archive",
    backgroundId: "archiveLibrary",
    introduction:
      "The archive keeps the reform's paper trail, and its keeper. The petition says there is no argument here. The shelves are of another opinion.",
    requiredEvidenceIds: episodeTwoRequiredEvidenceIds,
    incompleteFeedback: episodeTwoIncompleteFeedback,
    completeFeedbackLines: episodeTwoInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep2-exit-archive-to-annex",
        label: "Go to the Records Annex",
        targetSceneId: "ep2-records-annex",
        position: "bottomLeft"
      },
      {
        id: "ep2-exit-archive-to-hall",
        label: "Go to the Assembly Hall",
        targetSceneId: "ep2-worms-hall",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep2-hotspot-canon",
        label: "Magister Canon",
        // NPC rects must be pixel-square in the painting (heightPct =
        // widthPct * 1672/941) so the sprite keeps its proportions, and
        // bottom-anchored (yPct = 100 - heightPct) so the waist-up bust's
        // cut edge hides below the frame.
        rect: { xPct: 31.02, yPct: 58.61, widthPct: 23.3, heightPct: 41.39 },
        characterId: "magister_canon",
        dialogueSceneId: "ep2-canon-interview",
        description: "The court's papal-law scholar, at work among his shelves.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-registry-codex",
        label: "Codex on the reading stand",
        rect: { xPct: 66.39, yPct: 30, widthPct: 14.67, heightPct: 33 },
        evidenceId: "ep2-ev-codex",
        description: "Numbered claims copied from the pope's own registry.",
        collectFeedback:
          "Evidence added: the registry codex. The pope's claims, numbered — read them before you argue them."
      },
      {
        id: "ep2-hotspot-decree-copy",
        label: "A copy of the excommunication decree",
        rect: { xPct: 81.06, yPct: 14, widthPct: 8.63, heightPct: 22 },
        description:
          "A copy of the pope's answer to the king's letter: excommunication, and the king's subjects loosed from their oaths. Dated February 1076 — the month after Worms. Whatever else is argued in this case, the order of events is not: the king wrote first.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-synod-shelf",
        label: "The synod shelf",
        rect: { xPct: 20.66, yPct: 29, widthPct: 10.35, heightPct: 14 },
        description:
          "Synod records by year: 1049, 1059, 1074, 1075. The reform did not arrive; it accumulated. Dust on none of them — someone consults these often.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-pamphlet",
        label: "A pamphlet against simony",
        rect: { xPct: 37.92, yPct: 47, widthPct: 11.22, heightPct: 12 },
        description:
          "A tract against the buying of holy office. Anonymous, savage, and older than the present pope's reign. Whoever wrote it was angry a generation early.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-chained-shelf",
        label: "The chained shelf",
        rect: { xPct: 8.58, yPct: 7, widthPct: 10.35, heightPct: 24 },
        description:
          "The rarest volumes, chained to the wood. Knowledge in this age is guarded like treasure because it is copied like treasure — by hand, at cost, and slowly.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep2-cross-examination"
  },
  {
    id: "ep2-canon-interview",
    episodeId: "episode-2",
    type: "dialogue",
    title: "The Keeper of the Shelves",
    backgroundId: "archiveLibrary",
    focusSpeakerOnly: true,
    characterPlacements: [{ characterId: "magister_canon", position: "center", frameId: "thoughtful" }],
    lines: [
      {
        id: "ep2-canon-1",
        speakerId: "magister_canon",
        frameId: "dry",
        text: "You are Otto's advocate. He warned me you would come with questions and leave with half my library."
      },
      {
        id: "ep2-canon-2",
        speakerId: "junior_advocate",
        text: "The petition says the pope had no argument, Magister. Only ambition."
      },
      {
        id: "ep2-canon-3",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "The petition says. Come — argue with shelves, not with me. The synods of Pope Leo. The decrees of the Roman councils, year upon year, against simony and against lay hands on holy office. I have spent a life among them."
      },
      {
        id: "ep2-canon-4",
        speakerId: "junior_advocate",
        text: "A life in the pope's service."
      },
      {
        id: "ep2-canon-5",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        grantsEvidenceId: "ep2-ev-attestation",
        text:
          "Yes. Which is why you should not take my word for it — take my deposition. I have sworn it before this court: dates, councils, decrees. Check every one. That is what dates are for."
      },
      {
        id: "ep2-canon-6",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "And Advocate — one honesty you will not hear from either side's heralds. What my pope has done to a crowned king, no pope had done before. The tradition is old. The step is new. If the court's record keeps the first and drops the second, it will be no truer than the king's petition."
      },
      {
        id: "ep2-canon-7",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "The registry codex is on the reading stand — the pope's claims, numbered, in his registry's own words. Do not present what you have not read. Historia has grown expensive about it."
      }
    ],
    nextSceneId: "ep2-archive"
  },
  {
    id: "ep2-worms-hall",
    episodeId: "episode-2",
    type: "investigation",
    title: "The Assembly Hall at Worms",
    backgroundId: "wormsAssembly",
    introduction:
      "The hall at Worms, preserved as it stood in January 1076. Twenty-six bishops signed here. The room remembers more than the roll does.",
    requiredEvidenceIds: episodeTwoRequiredEvidenceIds,
    incompleteFeedback: episodeTwoIncompleteFeedback,
    completeFeedbackLines: episodeTwoInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep2-exit-hall-to-archive",
        label: "Go to the Archive",
        targetSceneId: "ep2-archive",
        position: "bottomLeft"
      }
    ],
    hotspots: [
      {
        id: "ep2-hotspot-subscription-table",
        label: "The subscription table",
        rect: { xPct: 45.69, yPct: 50, widthPct: 25.89, heightPct: 20 },
        evidenceId: "ep2-ev-roll",
        description: "The signed renunciation from the assembly, with the clerk's annotations.",
        collectFeedback:
          "Evidence added: the Worms Subscription Roll. Twenty-six names — and a clerk's small hand beneath each."
      },
      {
        id: "ep2-hotspot-dispatch-chest",
        label: "The dispatch chest",
        rect: { xPct: 74.16, yPct: 58, widthPct: 14.67, heightPct: 24 },
        evidenceId: "ep2-ev-letter",
        description: "The king's letter, sealed for the road to Rome.",
        collectFeedback:
          "Evidence added: the King's Letter. Dated January 1076 — after Worms, after everything."
      },
      {
        id: "ep2-hotspot-empty-dais",
        label: "The empty dais",
        rect: { xPct: 28.43, yPct: 28, widthPct: 18.12, heightPct: 19 },
        description:
          "The king's seat at the assembly, empty now. From here he watched twenty-six bishops sign. Witnesses disagree on whether he needed to say anything at all.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-scribes-bench",
        label: "The scribe's bench",
        rect: { xPct: 8.58, yPct: 44, widthPct: 16.39, heightPct: 20 },
        description:
          "Discarded drafts of the renunciation, crossed through. In one, the phrase false monk is inserted above the line, in a different ink. Someone sharpened this document before it went out.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-banners",
        label: "The banners",
        rect: { xPct: 29.29, yPct: 2, widthPct: 14.67, heightPct: 24 },
        description:
          "Imperial banners, one for each duchy. Saxony's hangs slightly apart from the rest. In 1076 that gap is not decoration; the Saxons and the king are barely at peace.",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-abandoned-seat",
        label: "An abandoned seat",
        rect: { xPct: 81.93, yPct: 40, widthPct: 10.35, heightPct: 13 },
        description:
          "One bishop's place, left in haste — a cushion, a cloak, and no signature on the roll for this seat. Not every churchman at Worms signed. The record rarely mentions the ones who slipped out.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep2-cross-examination"
  },
  {
    id: "ep2-cross-examination",
    episodeId: "episode-2",
    type: "testimony",
    title: "Cross-Examination: The King's Petition",
    backgroundId: "courtMemory",
    witnessId: "henry_iv",
    openingPrompt:
      "The king testifies in defense of his petition. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record.",
    statements: episodeTwoTestimonyStatements,
    contradictions: episodeTwoContradictions,
    completeFeedback: "The petition is answered. The court will enter its ruling.",
    nextSceneIdByPerformance: {
      strong: "ep2-closing-strong",
      weak: "ep2-closing-weak",
      maxMissesForStrong: 2
    },
    nextSceneId: "ep2-closing-strong"
  },
  {
    id: "ep2-closing-strong",
    episodeId: "episode-2",
    type: "dialogue",
    title: "The Ruling on the Petition",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "formal" },
      { characterId: "henry_iv", position: "left", frameId: "composed" },
      { characterId: "chancellor_otto", position: "right", frameId: "confident" }
    ],
    lines: [
      {
        id: "ep2-closing-strong-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court rules on the petition of Henry, king of the Romans. Granted in part: the record will carry that the bishops of Worms had true grievances, that the pope's deposition of a crowned king was without precedent, and that the king did not invent his outrage. Denied in part: the record will also carry that the judges of Worms were the king's own men, that the case against lay investiture was decades old, and that the pope's claim over kings stood written before the king's letter was sealed. The petition asked for half a truth. The court has completed it."
      },
      {
        id: "ep2-closing-strong-2",
        speakerId: "henry_iv",
        frameId: "composed",
        text:
          "You have made my case smaller, Judge. You have not made it nothing. Write that a king came to this court and left still a king."
      },
      {
        id: "ep2-closing-strong-3",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text: "The record would not dare say otherwise, Majesty."
      },
      {
        id: "ep2-closing-strong-4",
        speakerId: "chancellor_otto",
        frameId: "confident",
        text:
          "Well argued, Advocate. The empire's honest case will outlive the flattering one — which is the only kind worth filing. Rest while you can. The next case is in the snow."
      }
    ],
    nextSceneId: "ep2-reflection"
  },
  {
    id: "ep2-closing-weak",
    episodeId: "episode-2",
    type: "dialogue",
    title: "The Ruling on the Petition",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "henry_iv", position: "left", frameId: "composed" },
      { characterId: "chancellor_otto", position: "right", frameId: "stern" }
    ],
    lines: [
      {
        id: "ep2-closing-weak-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court rules on the petition, and the ruling stands as it would have stood — the record keeps what is proven. But the record will also note that the Advocate spent the court's patience freely, and that the proof arrived late and by a wandering road."
      },
      {
        id: "ep2-closing-weak-2",
        speakerId: "henry_iv",
        frameId: "composed",
        text:
          "For what comfort it is, Advocate — you stumbled often enough to give me hope. A king remembers who gave him hope, even in a losing cause."
      },
      {
        id: "ep2-closing-weak-3",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "The Chancellery's confidence bought a verdict today, and very little style. The verdict will do. Next time read first and present second — the snow at Canossa will not forgive what I have forgiven."
      }
    ],
    nextSceneId: "ep2-reflection"
  },
  {
    id: "ep2-reflection",
    episodeId: "episode-2",
    type: "reflection",
    title: "Reflection: Both Claims Were Real",
    body:
      "The quarrel of 1076 was not a good side against a bad one. Henry's kingship carried real sacred weight and real grievances; Gregory's reform carried a real tradition and real written claims. The court entered both — because the record is only safe when it keeps the half each side would rather drop.",
    keyTakeaways: [
      "Both sides claimed real authority from real institutions. Henry claimed it from anointed kingship and the long custom of royal investiture; Gregory claimed it from the reform tradition and the written claims of the Roman church. Neither side invented its case, and neither was merely ambitious.",
      "The bishops of Worms were not neutral judges: their offices came from royal investiture — the very practice under dispute. A source's interest does not make it false. It makes it something to weigh.",
      "Gregory's case was older than the quarrel, but its use against a crowned king was new. Old argument, unprecedented application — the honest record keeps both."
    ],
    nextSceneId: "ep2-complete"
  },
  {
    id: "ep2-complete",
    episodeId: "episode-2",
    type: "summary",
    title: "Episode 2 Complete",
    body:
      "You completed the record of Worms: the king's true grievances stand entered beside the case his petition called nothing.",
    teacherNote:
      "This episode assesses whether the student can defeat the personality-conflict reading of 1076 from both directions. The three contradictions target, in order: the assumption that the Worms bishops were disinterested spiritual judges; the belief that Gregory's case was an ad hoc weapon built against Henry personally; and the belief that Gregory had no institutional, written argument at all. The strongest sign of understanding is the student's handling of statement 2, where they must defend the papal case against the papal side's enemy using a partisan source — and where the ruling models weighing a biased source rather than discarding it. Partial-credit entries (\"in a smaller hand\") mark places where the student resolved a claim with a weaker document than the file contained; treat these as discussion openers, not errors. Pairs with the Dictatus Papae and Henry IV letter handouts and the Madden lectures on the reform movement and the Investiture Controversy. The episode deliberately ends where the history does not: the closing points to Canossa."
  }
];

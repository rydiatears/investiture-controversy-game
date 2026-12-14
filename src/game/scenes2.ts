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
      "Reims in 1049. The register in 1075. Worms in January, the sentence in February. Keep those dates handy, Advocate. A year can make all the difference to a king’s case."
  },
  {
    id: "ep2-investigation-complete-otto-1",
    speakerId: "chancellor_otto",
    frameId: "thoughtful",
    text:
      "Remember the pilgrim crossing Anselm’s bridge. If the bridge fails, he will want to know why his king let it happen. See that Henry’s temper doesn’t cost us that part of his case."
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
        id: "ep2-open-milan",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "Begin in Milan. In 1075 Henry chose Tedald as archbishop while Rome backed another man. Gregory warned Henry in December. In January 1076 the king gathered his bishops at Worms. Now we have their answer."
      },
      {
        id: "ep2-open-5",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "Imagine a bishop who fears he may no longer choose whom to ordain. I would hear him out. I would also want to see the letter he signed. Start there, Advocate."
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
          "If I accept only part of your argument, you may reopen it before moving on. If the king catches you out, ask a sharper question and bring me stronger proof."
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
          "Evidence added. Anselm’s Oath of Fealty, brought forward from the last case for comparison."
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
          "February 1076. Gregory barred Henry from the sacraments. He also declared Henry deprived of his kingdoms and released his subjects from their oaths. A Christian faced exclusion from Communion. A king faced the loss of his crown.",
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
          "A tract against the buying of holy office. Its author asks what price a man would put on a gift of God. The ink was dry before Gregory became pope.",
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
          "Come and stand here. These are the records of Reims. A shepherd pays for his see. Whose purse will he empty to recover the price? Whose son will he ordain when his creditors come calling?"
      },
      {
        id: "ep2-canon-4",
        speakerId: "junior_advocate",
        text: "You serve the pope, Magister. How do I know this quarrel goes back any further than Gregory?"
      },
      {
        id: "ep2-canon-5",
        speakerId: "magister_canon",
        frameId: "thoughtful",
        grantsEvidenceId: "ep2-ev-attestation",
        text:
          "Yes. So check the date in my deposition. In 1049 Leo IX was already calling bishops to account for buying holy office. Henry hadn’t even been born."
      },
      {
        id: "ep2-canon-6",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "Now suppose the king gives the staff away freely. No simony. But when that king sins, will the bishop he chose dare call him to repentance?"
      },
      {
        id: "ep2-canon-7",
        speakerId: "magister_canon",
        frameId: "dry",
        text:
          "In December Gregory reminded Henry of Christ’s charge to Peter to feed his sheep. Was the king any less a sheep for wearing a crown? Now find what Gregory claimed he could do about the crown itself. His register is on the stand."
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
      "Worms, January 1076. The letter that went out from this hall carried twenty-six bishops’ names.",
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
        description: "The bishops’ names and their charge against Gregory.",
        collectFeedback:
          "Evidence added. The Worms Subscription Roll. Read past the names, Advocate. These men had a grievance."
      },
      {
        id: "ep2-hotspot-dispatch-chest",
        label: "The dispatch chest",
        rect: { xPct: 74.16, yPct: 58, widthPct: 14.67, heightPct: 24 },
        evidenceId: "ep2-ev-letter",
        description: "The king's letter, sealed for the road to Rome.",
        collectFeedback:
          "Evidence added. Henry’s letter to Gregory, January 1076. Read the greeting. If you can call it a greeting."
      },
      {
        id: "ep2-hotspot-empty-dais",
        label: "The empty dais",
        rect: { xPct: 28.43, yPct: 28, widthPct: 18.12, heightPct: 19 },
        description:
          "The king’s seat at the assembly, empty now. Imagine standing here to argue against him. How loudly would you speak?",
        collectFeedback: ""
      },
      {
        id: "ep2-hotspot-scribes-bench",
        label: "The scribe's bench",
        rect: { xPct: 8.58, yPct: 44, widthPct: 16.39, heightPct: 20 },
        description:
          "The bishops write to Brother Hildebrand. Henry calls him a false monk. The clerk has separated the letters for you. You can now ask the king about the two greetings.",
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
          "An empty seat, a cloak left on the cushion. The clerk can tell you whose names headed the letter. Ask him what each man thought as he went home and he shrugs.",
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
          "The bishops feared for their authority. Their letter proves that much. At Reims the Church was already fighting the sale of holy office before Henry was born. And Gregory’s register shows how far he claimed he could go. A shepherd must call a sinner to repentance. Whether he may also take away a crown is the harder question."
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
        text: "And still a Christian, Majesty. That is precisely why Gregory wrote to you."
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
          "The bishops had a stake in the dispute. The Church was fighting simony before Henry was born. Gregory claimed the right to depose rulers as well as to rebuke them. Three findings, Advocate. The clerk has worn out a pen."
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
    title: "Reflection: Is the King One of Peter’s Sheep?",
    references: [
      { label: "Gregory’s warning to Henry, December 1075", url: "https://sourcebooks.fordham.edu/source/1075GregoryVIIlettersandconflict1.asp" },
      { label: "Gregory explains his responsibility for Henry, 1076", url: "https://avalon.law.yale.edu/medieval/inv06.asp" },
      { label: "Ban on lay investiture, November 1078", url: "https://sourcebooks.fordham.edu/source/g7-invest1.asp" }
    ],
    body:
      "Henry believed his anointing bound him to protect the Church. Pope St. Gregory VII believed he would answer to God for Henry’s soul. If a king could choose the bishop who must correct him, how free would that shepherd be to speak?",
    keyTakeaways: [
      "In 1075 Henry’s intervention in the choice of an archbishop at Milan brought a long dispute to a head. Gregory warned him in December. In January 1076 the bishops at Worms renounced obedience to Gregory.",
      "The bishops feared losing authority over their clergy. Their letter cannot tell us whether each man signed freely. The Dictatus Papae records claims about deposing rulers and releasing subjects from oaths. Those claims were fiercely disputed.",
      "Simony meant buying or selling holy things, including office. Lay investiture could take place even when no money changed hands. Historians debate the date of Gregory’s first general prohibition. A clear ban survives from November 1078."
    ],
    nextSceneId: "ep2-complete"
  },
  {
    id: "ep2-complete",
    episodeId: "episode-2",
    type: "summary",
    title: "Episode 2 Complete",
    body:
      "You tested Henry’s account of Worms and restored the exception the clerk left out of the king’s letter.",
    teacherNote:
      "Ask for an example of lay investiture without simony. What does Reims in 1049 establish? Read Gregory’s December warning alongside John 21:15–17. Why would a pope be obliged to correct a king? What further authority do claims 12 and 27 of the Dictatus Papae assert? Give Henry and the bishops a hearing too. Which duties did each believe he had to defend?"
  }
];

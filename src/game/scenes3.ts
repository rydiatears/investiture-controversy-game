import {
  episodeThreeGregoryContradictions,
  episodeThreeGregoryStatements,
  episodeThreeHenryContradictions,
  episodeThreeHenryStatements
} from "./testimony3";
import type { FeedbackLine, Scene } from "./types";

const episodeThreeRequiredEvidenceIds = [
  "ep3-ev-excommunication",
  "ep3-ev-chronicle",
  "ep3-ev-resolution",
  "ep3-ev-oath",
  "ep3-ev-gregory-letter",
  "ep3-ev-rudolf",
  "ep3-ev-hugh"
];

const episodeThreeIncompleteFeedback =
  "The court needs the full file before testimony: the decree and the chronicle from the gatehouse; the princes' resolution and the countess's sworn copy from the hall; the pope's letter, the Forchheim dispatch, and the abbot's deposition from the courtyard.";

const episodeThreeInvestigationCompleteFeedbackLines: FeedbackLine[] = [
  {
    id: "ep3-investigation-complete-judge-1",
    speakerId: "judge_historia",
    frameId: "stern",
    text:
      "Seven exhibits, from a gate, a hall, and a courtyard — and no two of them saw the same three days. The court will hear the king first. Then, for the first time in its history, a pope."
  },
  {
    id: "ep3-investigation-complete-canon-1",
    speakerId: "magister_canon",
    frameId: "dry",
    text:
      "The king is mine, Advocate — my retainer, my half of the record. Test his account as though the Chancellor were watching. He will be."
  }
];

export const episodeThreeScenes: Scene[] = [
  {
    id: "ep3-opening-court",
    episodeId: "episode-3",
    type: "dialogue",
    title: "Two Petitions, One Gate",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "chancellor_otto", position: "right", frameId: "formal" },
      { characterId: "magister_canon", position: "left", frameId: "formal" }
    ],
    lines: [
      {
        id: "ep3-open-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "Two petitions, Advocate. One gate. The court has been asked to seal two accounts of the same three days, and they cannot both be the record."
      },
      {
        id: "ep3-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "The papal party submits a chronicler's account: a penitent king, barefoot in the snow, and a pope moved by mercy alone — the Church's authority vindicated, the matter resolved. The Chancellery asks only that the account be tested before it is sealed."
      },
      {
        id: "ep3-open-3",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "And the king submits his own: penance performed, absolution granted, the slate wiped — and every quarrel since laid at other men's feet. I ask what the Chancellor asks. Test it."
      },
      {
        id: "ep3-open-4",
        speakerId: "junior_advocate",
        text: "You have both retained me?"
      },
      {
        id: "ep3-open-5",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court notes the Advocate has been retained twice, by opposing parties, to the identical end — that no account be sealed untested. The court finds the arrangement efficient, and declines to examine it further."
      },
      {
        id: "ep3-open-6",
        speakerId: "chancellor_otto",
        frameId: "thoughtful",
        text:
          "Understand my ground, Advocate. My side's account was written by a man who was not there. I would rather it survive questioning now than fail it in front of history."
      },
      {
        id: "ep3-open-7",
        speakerId: "magister_canon",
        frameId: "dry",
        text: "And mine: a king who has knelt writes more carefully than a king who has not. Careful documents want careful readers."
      },
      {
        id: "ep3-open-8",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The ground itself has been preserved — the gatehouse, the great hall, the inner courtyard. The Countess Matilda and the Abbot Hugh have consented to be questioned. The king and the pope will testify, in that order. The court's patience is priced as it was. Begin at the gate."
      }
    ],
    nextSceneId: "ep3-gatehouse"
  },
  {
    id: "ep3-gatehouse",
    episodeId: "episode-3",
    type: "investigation",
    title: "The Gatehouse at Canossa",
    backgroundId: "canossaGatehouse",
    introduction:
      "The gate as the king saw it: snow to the knee, three rings of wall above, and no way in but waiting. Begin where he stood.",
    requiredEvidenceIds: episodeThreeRequiredEvidenceIds,
    incompleteFeedback: episodeThreeIncompleteFeedback,
    completeFeedbackLines: episodeThreeInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep3-exit-gate-to-hall",
        label: "Go to the Great Hall",
        targetSceneId: "ep3-great-hall",
        position: "bottomRight"
      }
    ],
    hotspots: [
      // Rects are provisional until the gatehouse art lands; tune on placement.
      {
        id: "ep3-hotspot-courier-satchel",
        label: "A courier's satchel by the gate",
        rect: { xPct: 22, yPct: 63, widthPct: 11, heightPct: 20 },
        evidenceId: "ep3-ev-excommunication",
        description: "A weather-stained satchel — the document that put a king outside this gate.",
        collectFeedback:
          "Evidence added: the Excommunication Decree. The bond everything else in this case is trying to loose, keep, or survive."
      },
      {
        id: "ep3-hotspot-petition-case",
        label: "The petition case",
        rect: { xPct: 8, yPct: 60, widthPct: 12, heightPct: 13 },
        evidenceId: "ep3-ev-chronicle",
        description: "A fine document case, ribboned — the account attached to the papal petition.",
        collectFeedback:
          "Evidence added: a Chronicler's Account. Stirring, beautiful — and written hundreds of miles from the snow."
      },
      {
        id: "ep3-hotspot-threshold-stone",
        label: "The threshold stone",
        rect: { xPct: 50, yPct: 74, widthPct: 26, heightPct: 13 },
        description:
          "The stone before the gate, dished by centuries of feet. For three days in January, the most powerful man in Europe stood on it and could not make it move.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-arrow-loops",
        label: "The arrow loops",
        rect: { xPct: 44, yPct: 33, widthPct: 8, heightPct: 20 },
        description:
          "Narrow eyes in the wall, watching the approach. Canossa was chosen for this. The pope did not climb a mountain for the view — he climbed it because assemblies were gathering in Germany and the roads were no longer safe for the man invited to judge them.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-brazier",
        label: "The guards' brazier",
        rect: { xPct: 82, yPct: 63, widthPct: 14, heightPct: 22 },
        description:
          "Cold ash now. The garrison kept a fire through those January nights. Down the wall, close enough to smell the smoke, a king kept nothing.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-triple-wall",
        label: "The triple wall",
        rect: { xPct: 8, yPct: 10, widthPct: 32, heightPct: 22 },
        description:
          "Three rings of wall, one inside the next — contemporaries called Canossa impregnable. Worth remembering: the gate everyone argues about was the outermost of three. However far the king got, there was always another gate.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep3-henry-testimony"
  },
  {
    id: "ep3-great-hall",
    episodeId: "episode-3",
    type: "investigation",
    title: "The Great Hall of Countess Matilda",
    backgroundId: "canossaGreatHall",
    introduction:
      "The countess's hall, where the words traveled while the king stood still. Whatever was negotiable passed through this room.",
    requiredEvidenceIds: episodeThreeRequiredEvidenceIds,
    incompleteFeedback: episodeThreeIncompleteFeedback,
    completeFeedbackLines: episodeThreeInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep3-exit-hall-to-gate",
        label: "Go to the Gatehouse",
        targetSceneId: "ep3-gatehouse",
        position: "bottomLeft"
      },
      {
        id: "ep3-exit-hall-to-courtyard",
        label: "Go to the Courtyard",
        targetSceneId: "ep3-courtyard",
        position: "bottomRight"
      }
    ],
    hotspots: [
      {
        id: "ep3-hotspot-correspondence-table",
        label: "The correspondence table",
        rect: { xPct: 62, yPct: 55, widthPct: 20, heightPct: 14 },
        evidenceId: "ep3-ev-resolution",
        description: "Sorted document bundles — the countess corresponded with everyone.",
        collectFeedback:
          "Evidence added: the Resolution of the Princes. Sworn at Tribur — read what it schedules, and for when."
      },
      {
        id: "ep3-hotspot-maps",
        label: "The countess's maps",
        rect: { xPct: 16, yPct: 48, widthPct: 30, heightPct: 18 },
        description:
          "Roads, passes, fords — northern Italy drawn as a thing to be held. The pope needed her castle. The king needed her road. Whoever tells you this story has no third power in it has not read her maps.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-signet",
        label: "Her signet",
        rect: { xPct: 76, yPct: 72, widthPct: 16, heightPct: 15 },
        description:
          "Matilda's seal, and her formula beneath it: Matilda, by the grace of God, if she is anything. Emperors signed with more confidence and held less ground.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-hearth",
        label: "The hearth",
        rect: { xPct: 0, yPct: 28, widthPct: 20, heightPct: 32 },
        description:
          "Large enough to roast an ox and warm enough to thaw a January. The kneeling happened in the snow. Whatever talking there was happened in here.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-correspondence-chest",
        label: "The correspondence chest",
        rect: { xPct: 73, yPct: 28, widthPct: 15, heightPct: 26 },
        description:
          "Letter-boxes for Rome, for the German princes, for Cluny. The countess wrote to everyone in this quarrel, and everyone wrote back. Neutrality was never among her assets.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-matilda",
        label: "Countess Matilda",
        // Seated in the high-backed chair behind the map table: the rect
        // stays scene-square but is NOT bottom-anchored; the occluder
        // redraws the table over her sprite so its lower cut edge hides
        // behind the painted table (the sanctioned exception to the
        // bottom-anchor rule). Because occluderRect is present, BOTH
        // rects are in PAINTING percentages (chair center x 33.5, table
        // far edge y ~55), not frame percentages. Declared LAST so the
        // person wins clicks over any furniture her rect overlaps.
        rect: { xPct: 27.2, yPct: 39.5, widthPct: 12.5, heightPct: 22.2 },
        occluderRect: { xPct: 20, yPct: 55, widthPct: 36, heightPct: 40 },
        characterId: "countess_matilda",
        dialogueSceneId: "ep3-matilda-interview",
        description: "The mistress of Canossa, at her map table.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep3-henry-testimony"
  },
  {
    id: "ep3-matilda-interview",
    episodeId: "episode-3",
    type: "dialogue",
    title: "The Mistress of Canossa",
    backgroundId: "canossaGreatHall",
    focusSpeakerOnly: true,
    characterPlacements: [{ characterId: "countess_matilda", position: "center", frameId: "formal" }],
    lines: [
      {
        id: "ep3-matilda-1",
        speakerId: "countess_matilda",
        frameId: "dry",
        text:
          "Otto's advocate, or Canon's? I hear you are both — which makes you the only person in this affair with my problem."
      },
      {
        id: "ep3-matilda-2",
        speakerId: "junior_advocate",
        text: "Your problem, Countess?"
      },
      {
        id: "ep3-matilda-3",
        speakerId: "countess_matilda",
        frameId: "formal",
        text:
          "Everyone in this story needed me, and none of them quite trusts me for it. The pope is my soul's friend. The king is my kinsman. The road between them is mine. When the mountain froze, whatever passed between gate and hall passed through my house — where else could it?"
      },
      {
        id: "ep3-matilda-4",
        speakerId: "junior_advocate",
        text: "The petitions say nothing passed at all."
      },
      {
        id: "ep3-matilda-5",
        speakerId: "countess_matilda",
        frameId: "amused",
        text:
          "The petitions were not at my hearth. I was. So was the abbot, half-dead from his crossing. For three days we went between the gate and the pope — carrying words down the wall, carrying words back up it."
      },
      {
        id: "ep3-matilda-6",
        speakerId: "junior_advocate",
        text: "And carrying paper?"
      },
      {
        id: "ep3-matilda-7",
        speakerId: "countess_matilda",
        frameId: "formal",
        grantsEvidenceId: "ep3-ev-oath",
        text:
          "At the end, yes. Sworn and sealed before the gate opened — and my name upon it as surety. I guaranteed the king's word to the pope, Advocate. A guarantor keeps her documents, and keeps them honest."
      },
      {
        id: "ep3-matilda-8",
        speakerId: "countess_matilda",
        frameId: "dry",
        text:
          "Read it before you wave it about. Historia charges for enthusiasm now — and my name is on that parchment. Handle it like it matters."
      }
    ],
    nextSceneId: "ep3-great-hall"
  },
  {
    id: "ep3-courtyard",
    episodeId: "episode-3",
    type: "investigation",
    title: "The Inner Courtyard",
    backgroundId: "canossaCourtyard",
    introduction:
      "Inside the walls at last: the chapel, the swept ground, and the end of the affair — or so both petitions say.",
    requiredEvidenceIds: episodeThreeRequiredEvidenceIds,
    incompleteFeedback: episodeThreeIncompleteFeedback,
    completeFeedbackLines: episodeThreeInvestigationCompleteFeedbackLines,
    exits: [
      {
        id: "ep3-exit-courtyard-to-hall",
        label: "Go to the Great Hall",
        targetSceneId: "ep3-great-hall",
        position: "bottomLeft"
      }
    ],
    hotspots: [
      {
        id: "ep3-hotspot-writing-desk",
        label: "A writing desk by the chapel",
        rect: { xPct: 77, yPct: 60, widthPct: 15, heightPct: 16 },
        evidenceId: "ep3-ev-gregory-letter",
        description: "Drafting materials under a lean-to — a letter took shape here in the days after.",
        collectFeedback:
          "Evidence added: the Pope's Letter to the Princes. His own account, in his own hand — read what it reserves."
      },
      {
        id: "ep3-hotspot-dispatch",
        label: "A rider's dispatch, filed late",
        rect: { xPct: 84, yPct: 49, widthPct: 10, heightPct: 13 },
        evidenceId: "ep3-ev-rudolf",
        description: "A road-worn dispatch that reached the pope's party as it prepared to leave. Dated March.",
        collectFeedback:
          "Evidence added: the Dispatch from Forchheim. Less than seven weeks after the gate. Dates matter in this case."
      },
      {
        id: "ep3-hotspot-chapel-door",
        label: "The chapel door",
        rect: { xPct: 52, yPct: 54, widthPct: 8, heightPct: 14 },
        description:
          "Small, plain, and the destination of the whole affair. Whatever was negotiated elsewhere, what happened past this door was a sacrament — and every witness, friendly or hostile, agrees it was performed.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-swept-ground",
        label: "The swept ground",
        rect: { xPct: 24, yPct: 70, widthPct: 14, heightPct: 12 },
        description:
          "A patch of courtyard kept clear of snow. Someone knelt here long enough that the garrison began sweeping it. Pity is a habit; it starts small.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-traveling-altar",
        label: "The traveling altar",
        rect: { xPct: 11, yPct: 59, widthPct: 11, heightPct: 22 },
        description:
          "The pope's portable altar, packed for a journey he never finished. He was bound for Augsburg, to sit in judgment on a king in Germany. The king arrived first, and the journey became unnecessary.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-mule",
        label: "The mule",
        rect: { xPct: 44, yPct: 56, widthPct: 10, heightPct: 17 },
        description:
          "Abbot Hugh's mule, patient in the cold. Cluny's abbot crossed the Alps in winter in his early fifties, because his godson and his friend were about to destroy each other. Some journeys in this story were undoubtedly made for love.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-hugh",
        label: "Abbot Hugh of Cluny",
        // Painting-relative, scene-square, and bottom-anchored so Hugh keeps
        // his proportions when the evidence deck narrows the live frame.
        // Declared LAST so the person wins clicks over anything he overlaps.
        rectCoordinateSpace: "painting",
        rect: { xPct: 56, yPct: 63, widthPct: 21, heightPct: 37 },
        characterId: "abbot_hugh",
        dialogueSceneId: "ep3-hugh-interview",
        description: "Cluny's abbot, resting in the winter sun before the church.",
        collectFeedback: ""
      }
    ],
    nextSceneId: "ep3-henry-testimony"
  },
  {
    id: "ep3-hugh-interview",
    episodeId: "episode-3",
    type: "dialogue",
    title: "The Abbot of Cluny",
    backgroundId: "canossaCourtyard",
    focusSpeakerOnly: true,
    characterPlacements: [{ characterId: "abbot_hugh", position: "center", frameId: "warm" }],
    lines: [
      {
        id: "ep3-hugh-1",
        speakerId: "abbot_hugh",
        frameId: "warm",
        text:
          "You are the advocate. Sit — the bench is cold, but the sun reaches it. I have answered questions on this mountain for three days already. A few more will not kill me, though the crossing nearly did."
      },
      {
        id: "ep3-hugh-2",
        speakerId: "junior_advocate",
        text: "You came for the king, Father Abbot, or for the pope?"
      },
      {
        id: "ep3-hugh-3",
        speakerId: "abbot_hugh",
        frameId: "gentle",
        text:
          "Yes. Henry is my godson — I held him at the font. Gregory has been my friend forty years; he was a monk under my roof before he was anything at all. When the two people you love most take hold of each other's throats, you do not choose. You go."
      },
      {
        id: "ep3-hugh-4",
        speakerId: "junior_advocate",
        text: "Then your account will favor —"
      },
      {
        id: "ep3-hugh-5",
        speakerId: "abbot_hugh",
        frameId: "firm",
        grantsEvidenceId: "ep3-ev-hugh",
        text:
          "Both. Which is to say neither, which is to say you should not take my word for what moved either heart. I have sworn a deposition for the court: what I saw, and only what I saw. The wool. The bare feet. The weeping — true weeping, Advocate; I have heard confessions for forty years and I know the performed kind. And the counsel, taken and taken again, up in the hall. All of it."
      },
      {
        id: "ep3-hugh-6",
        speakerId: "abbot_hugh",
        frameId: "warm",
        text:
          "One thing more, freely. Whatever the court rules about those three days, two men I love came out of them alive and reconciled — for a while. Rule gently, if the record permits gentleness. It rarely does."
      }
    ],
    nextSceneId: "ep3-courtyard"
  },
  {
    id: "ep3-henry-testimony",
    episodeId: "episode-3",
    type: "testimony",
    title: "Cross-Examination: The King's Petition",
    backgroundId: "courtMemory",
    witnessId: "henry_iv",
    openingPrompt:
      "The king defends his petition. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record.",
    statements: episodeThreeHenryStatements,
    contradictions: episodeThreeHenryContradictions,
    completeFeedback: "The king's statements are answered. The court will hear the pope.",
    nextSceneId: "ep3-gregory-entrance"
  },
  {
    id: "ep3-gregory-entrance",
    episodeId: "episode-3",
    type: "dialogue",
    title: "The Court Calls a Pope",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "formal" },
      { characterId: "gregory_vii", position: "left", frameId: "calm" },
      { characterId: "chancellor_otto", position: "right", frameId: "thoughtful" }
    ],
    lines: [
      {
        id: "ep3-entrance-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text: "The court calls Gregory, bishop of Rome."
      },
      {
        id: "ep3-entrance-2",
        speakerId: "gregory_vii",
        frameId: "calm",
        text:
          "The court has my letter; it may have my voice as well. I have answered for those three days to God already, Advocate. Answering to a record will be the easier of the two."
      },
      {
        id: "ep3-entrance-3",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text: "Do not be certain, Holiness. The record has been taking lessons."
      }
    ],
    nextSceneId: "ep3-gregory-testimony"
  },
  {
    id: "ep3-gregory-testimony",
    episodeId: "episode-3",
    type: "testimony",
    title: "Cross-Examination: The Papal Account",
    backgroundId: "courtMemory",
    witnessId: "gregory_vii",
    openingPrompt:
      "The pope answers for the papal party's account. Press each statement for its full meaning; when it contradicts the evidence, present the item that completes the record.",
    statements: episodeThreeGregoryStatements,
    contradictions: episodeThreeGregoryContradictions,
    completeFeedback: "Both petitions are answered. The court will enter its ruling.",
    nextSceneIdByPerformance: {
      strong: "ep3-closing-strong",
      weak: "ep3-closing-weak",
      maxMissesForStrong: 3
    },
    nextSceneId: "ep3-closing-strong"
  },
  {
    id: "ep3-closing-strong",
    episodeId: "episode-3",
    type: "dialogue",
    title: "The Ruling on Both Petitions",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "formal" },
      { characterId: "henry_iv", position: "left", frameId: "composed" },
      { characterId: "gregory_vii", position: "right", frameId: "calm" }
    ],
    lines: [
      {
        id: "ep3-closing-strong-1",
        speakerId: "judge_historia",
        frameId: "formal",
        text:
          "The court rules on both petitions at once, because the three days will not be divided. To the king's petition: granted, that the penance was real, the absolution valid, and the reconciliation of a soul complete. Denied, that the matter closed — the kingdom's case was never heard at that gate, and less than seven weeks later it was heard elsewhere. To the papal party's petition: granted, that the pope acted as a priest, that he hesitated as an honest judge hesitates, and that mercy — the court will use his word — was truly in it. Denied, that politics stood outside the gate, and denied that the story ends there. The record will carry one account now, and it is longer than either petition wished: a true absolution, sought under a deadline, granted on terms, followed by a war. Sealed."
      },
      {
        id: "ep3-closing-strong-2",
        speakerId: "henry_iv",
        frameId: "composed",
        text: "Longer than I wished. Not crueler. I have been judged worse by better-dressed courts."
      },
      {
        id: "ep3-closing-strong-3",
        speakerId: "gregory_vii",
        frameId: "calm",
        text:
          "The record says I let the world in on conditions. So does every confessor who has ever set a penance. I can live in that record, Advocate. I have lived in harder ones."
      },
      {
        id: "ep3-closing-strong-4",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text: "Magister. For the first time in three cases, I find nothing in the ruling to protest."
      },
      {
        id: "ep3-closing-strong-5",
        speakerId: "magister_canon",
        frameId: "dry",
        text: "Nor I, Chancellor — which the record should note as the day's second miracle. Well argued, Advocate."
      },
      {
        id: "ep3-closing-strong-6",
        speakerId: "judge_historia",
        frameId: "thoughtful",
        text:
          "Enjoy the agreement, gentlemen. The last case will ask what fifty years of war did to it — and what kind of settlement can end a quarrel both sides were right about. The court stands adjourned."
      }
    ],
    nextSceneId: "ep3-reflection"
  },
  {
    id: "ep3-closing-weak",
    episodeId: "episode-3",
    type: "dialogue",
    title: "The Ruling on Both Petitions",
    backgroundId: "courtMemory",
    focusSpeakerOnly: true,
    characterPlacements: [
      { characterId: "judge_historia", position: "center", frameId: "stern" },
      { characterId: "henry_iv", position: "left", frameId: "composed" },
      { characterId: "gregory_vii", position: "right", frameId: "stern" }
    ],
    lines: [
      {
        id: "ep3-closing-weak-1",
        speakerId: "judge_historia",
        frameId: "stern",
        text:
          "The court rules on both petitions, and the ruling is what it would have been — the record keeps what is proven, however long the proving takes. It took long today. The record will note that the court's patience was spent on a road with many wrong turnings, and that the truth arrived cold."
      },
      {
        id: "ep3-closing-weak-2",
        speakerId: "henry_iv",
        frameId: "composed",
        text:
          "You found your way to my failings eventually, Advocate. I know the feeling of arriving late through snow. It is the only sympathy I have to offer."
      },
      {
        id: "ep3-closing-weak-3",
        speakerId: "gregory_vii",
        frameId: "stern",
        text:
          "The record is just, and justice does not require elegance. But a word, Advocate: a man who handles holy things carelessly is not wicked — only unready. Be readier."
      },
      {
        id: "ep3-closing-weak-4",
        speakerId: "chancellor_otto",
        frameId: "stern",
        text:
          "Two retainers today, Advocate, and both of us wincing. The verdict holds. The last case is next, and it will not be argued with guesses."
      }
    ],
    nextSceneId: "ep3-reflection"
  },
  {
    id: "ep3-reflection",
    episodeId: "episode-3",
    type: "reflection",
    title: "Reflection: Both at Once",
    body:
      "Canossa is the hardest kind of history: an event where everyone told the truth and no one told all of it. The king's grief was real, and so was his deadline. The pope's mercy was real, and so were his terms. The court entered all of it — and entered what both petitions left out: less than seven weeks later, the princes raised a rival king; the war began anyway.",
    keyTakeaways: [
      "Canossa was both at once: a real absolution and real politics. Henry's grief and his deadline traveled the same road; Gregory's mercy and his terms passed through the same gate. The honest record refuses to choose between them, because the men themselves could not.",
      "No document can see inside a heart. Motive has to be inferred from what was done — what was sworn, when, and before whom. The dramatic chronicle asserted motives; the oath, the letters, and the dispatches proved acts. Trust the documents that know their own limits.",
      "Canossa ended nothing except an excommunication. Less than seven weeks later the princes raised a rival king with Rome's legates watching in silence. Both sides' stories stop at the gate — because the gate is the last scene that flatters either of them."
    ],
    nextSceneId: "ep3-complete"
  },
  {
    id: "ep3-complete",
    episodeId: "episode-3",
    type: "summary",
    title: "Episode 3 Complete",
    body:
      "You refused both half-stories of Canossa. The record now carries one account, longer than either petition wished: a true absolution, sought under a deadline, granted on terms, followed by a war.",
    teacherNote:
      "This episode assesses whether the student can hold a both-and finding under pressure from two directions at once. The five contradictions target, in plain terms: the belief that Henry's crossing was purely penitential; the belief that Canossa settled the conflict; the belief that Gregory stood above politics; the belief that Gregory was a cold calculator — the correction shows him agonizing, and the proof is his own letter; and the belief that either side's story truly ends at the gate. The strongest sign of understanding is the student's handling of Gregory's testimony: every correction should make him larger, not smaller — a reformer who saw the politics and chose the sacrament anyway. Abbot Hugh's deposition extends the earlier lesson about weighing partisan sources: his bias is affection for both men, and the court weighs his love without discarding his eyes. The Forchheim dispatch defeating both witnesses' final claims is the episode's thesis in mechanical form — no ending is the one thing both sides left out. Partial-credit entries mark places the student resolved a claim with a weaker document than the file contained; treat these as discussion openers, not errors. A good post-play discussion question is the second reflection point: how do historians infer motive when no source can see a heart? Pairs with the Investiture Controversy lectures and the Gregory VII and Henry IV handouts from the course."
  }
];

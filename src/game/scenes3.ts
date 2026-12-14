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
  "The court needs seven exhibits. Find the decree and chronicle in the gatehouse, the princes’ plans and Henry’s oath in the hall, and the pope’s letter, the Forchheim dispatch and Hugh’s deposition in the courtyard.";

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
          "Two petitions, Advocate. One gate. In January 1077, Henry IV came to Canossa seeking release from the excommunication Gregory VII had pronounced the previous February. Now two parties want us to seal their accounts of those three days."
      },
      {
        id: "ep3-open-2",
        speakerId: "chancellor_otto",
        frameId: "formal",
        text:
          "The papal party offers a chronicle of a penitent king, a merciful pope and a quarrel laid to rest. A lovely ending. I should like the court to check whether it happened."
      },
      {
        id: "ep3-open-3",
        speakerId: "magister_canon",
        frameId: "formal",
        text:
          "The king’s petition says that once Gregory lifted the ban, Henry had settled everything he owed the princes. I ask what the Chancellor asks. Test it."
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
          "My king crossed the Alps in winter. I have heard men say that he did it all for a crown. I doubt any of them can see that far into another man’s heart."
      },
      {
        id: "ep3-open-7",
        speakerId: "magister_canon",
        frameId: "dry",
        text: "Our chronicler never saw Canossa. Gregory did. If the two disagree, Advocate, do the Holy Father the courtesy of reading his letter."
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
        rect: { xPct: 25.84, yPct: 63, widthPct: 9.49, heightPct: 20 },
        evidenceId: "ep3-ev-excommunication",
        description: "A weather-stained satchel — the document that put a king outside this gate.",
        collectFeedback:
          "Evidence added: the Excommunication Decree. The bond everything else in this case is trying to loose, keep, or survive."
      },
      {
        id: "ep3-hotspot-petition-case",
        label: "The petition case",
        rect: { xPct: 13.76, yPct: 60, widthPct: 10.35, heightPct: 13 },
        evidenceId: "ep3-ev-chronicle",
        description: "A fine document case, ribboned — the account attached to the papal petition.",
        collectFeedback:
          "Evidence added: a Chronicler's Account. Stirring, beautiful — and written hundreds of miles from the snow."
      },
      {
        id: "ep3-hotspot-threshold-stone",
        label: "The threshold stone",
        rect: { xPct: 50, yPct: 74, widthPct: 22.43, heightPct: 13 },
        description:
          "The stone before the gate, dished by centuries of feet. For three days in January, the most powerful man in Europe stood on it and could not make it move.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-arrow-loops",
        label: "The arrow loops",
        rect: { xPct: 44.82, yPct: 33, widthPct: 6.9, heightPct: 20 },
        description:
          "Narrow eyes in the wall, watching the approach. Canossa was chosen for this. The pope did not climb a mountain for the view — he climbed it because assemblies were gathering in Germany and the roads were no longer safe for the man invited to judge them.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-brazier",
        label: "The guards' brazier",
        rect: { xPct: 77.61, yPct: 63, widthPct: 12.08, heightPct: 22 },
        description:
          "Cold ash now. The garrison kept a fire through those January nights. Down the wall, close enough to smell the smoke, a king kept nothing.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-triple-wall",
        label: "The triple wall",
        rect: { xPct: 13.76, yPct: 10, widthPct: 27.61, heightPct: 22 },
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
        rect: { xPct: 60.35, yPct: 55, widthPct: 17.26, heightPct: 14 },
        evidenceId: "ep3-ev-resolution",
        description: "Sorted document bundles — the countess corresponded with everyone.",
        collectFeedback:
          "Evidence added. The princes’ plans at Tribur. Read what they scheduled, and for when."
      },
      {
        id: "ep3-hotspot-maps",
        label: "The countess's maps",
        rect: { xPct: 20.66, yPct: 48, widthPct: 25.89, heightPct: 18 },
        description:
          "Roads, passes, fords — northern Italy drawn as a thing to be held. The pope needed her castle. The king needed her road. Whoever tells you this story has no third power in it has not read her maps.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-signet",
        label: "Her signet",
        rect: { xPct: 72.43, yPct: 72, widthPct: 13.81, heightPct: 15 },
        description:
          "Matilda's seal, and her formula beneath it: Matilda, by the grace of God, if she is anything. Emperors signed with more confidence and held less ground.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-hearth",
        label: "The hearth",
        rect: { xPct: 6.86, yPct: 28, widthPct: 17.26, heightPct: 32 },
        description:
          "Large enough to roast an ox and warm enough to thaw a January. The kneeling happened in the snow. Whatever talking there was happened in here.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-correspondence-chest",
        label: "The correspondence chest",
        rect: { xPct: 69.85, yPct: 28, widthPct: 12.94, heightPct: 26 },
        description:
          "Letter-boxes for Rome, for the German princes, for Cluny. The countess wrote to everyone in this quarrel, and everyone wrote back. Neutrality was never among her assets.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-matilda",
        label: "Countess Matilda",
        // Seated in the high-backed chair behind the map table: the rect
        // stays pixel-square but is NOT bottom-anchored; the occluder
        // redraws the table over her sprite so its lower cut edge hides
        // behind the painted table (the sanctioned exception to the
        // bottom-anchor rule). Chair center x 33.5, table far edge y ~55.
        // Declared LAST so the person wins clicks over any furniture her
        // rect overlaps.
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
          "The king gave his word, Advocate, and Gregory sent a copy to the princes. He named me among those who stood surety. I can hardly guarantee a man’s word without knowing what he promised. Here. Read it."
      },
      {
        id: "ep3-matilda-8",
        speakerId: "countess_matilda",
        frameId: "dry",
        text:
          "Take care with it. My good name went into that bargain, and I intend to have it back."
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
        rect: { xPct: 73.3, yPct: 60, widthPct: 12.94, heightPct: 16 },
        evidenceId: "ep3-ev-gregory-letter",
        description: "Drafting materials under a lean-to — a letter took shape here in the days after.",
        collectFeedback:
          "Evidence added: the Pope's Letter to the Princes. His own account, in his own hand — read what it reserves."
      },
      {
        id: "ep3-hotspot-dispatch",
        label: "A rider's dispatch, filed late",
        rect: { xPct: 79.34, yPct: 49, widthPct: 8.63, heightPct: 13 },
        evidenceId: "ep3-ev-rudolf",
        description: "A dispatch from Forchheim, filed with the court after the meeting at Canossa. Dated March.",
        collectFeedback:
          "Evidence added: the Dispatch from Forchheim. Less than seven weeks after the gate. Dates matter in this case."
      },
      {
        id: "ep3-hotspot-chapel-door",
        label: "The chapel door",
        rect: { xPct: 51.73, yPct: 54, widthPct: 6.9, heightPct: 14 },
        description:
          "Through a door like this Henry could once again approach the altar and receive the Body of Christ. Think what that meant to him, even if no prince ever bowed to him again.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-swept-ground",
        label: "The swept ground",
        rect: { xPct: 27.57, yPct: 70, widthPct: 12.08, heightPct: 12 },
        description:
          "A patch of courtyard kept clear of snow. Someone knelt here long enough that the garrison began sweeping it. Pity is a habit; it starts small.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-traveling-altar",
        label: "The traveling altar",
        rect: { xPct: 16.35, yPct: 59, widthPct: 9.49, heightPct: 22 },
        description:
          "A portable altar, packed for a journey across the Alps. The escort Gregory expected failed to arrive. Even after the king left Canossa, the pope still hoped to meet the princes in Germany.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-mule",
        label: "The mule",
        rect: { xPct: 44.82, yPct: 56, widthPct: 8.63, heightPct: 17 },
        description:
          "Hugh’s mule has found a patch of winter sun. In all the arguments about why men crossed the Alps that winter, nobody has asked the mule.",
        collectFeedback: ""
      },
      {
        id: "ep3-hotspot-hugh",
        label: "Abbot Hugh of Cluny",
        // Pixel-square and bottom-anchored. Declared LAST so the person
        // wins clicks over anything he overlaps.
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
          "Yes. Henry is my godson. Gregory is my friend. When the two people you love most take hold of each other’s throats, you do not choose. You go."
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
          "Both. I saw the bare feet, the wool, the tears. I believed my godson was sorry. I have known him since he was a child, Advocate, and even I cannot tell you all that passed between that man and God."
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
        text: "The court calls Gregory, bishop of Rome. Holiness, will you read the claims filed on your behalf?"
      },
      {
        id: "ep3-entrance-2",
        speakerId: "gregory_vii",
        frameId: "calm",
        text:
          "Gladly. But the chronicler has put a good many words in my mouth. I wrote to the German princes myself. Keep that letter close, Advocate."
      },
      {
        id: "ep3-entrance-3",
        speakerId: "chancellor_otto",
        frameId: "dry",
        text: "Clerk, enter the petition and the pope’s letter under separate seals."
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
      "Gregory reads three claims from the petition filed in his name. Press each one, then present the evidence that tests the chronicler’s story.",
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
          "Henry did penance. Gregory lifted the ban and restored him to communion with the Church. Henry still owed the princes an answer. As for the chronicler’s tale of perfect agreement, Gregory himself preserved the voices of those who begged him to show mercy. We can record what each man did. God alone knows their hearts. Sealed."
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
          "I prayed for his salvation when I bound him and when I loosed him. I shall have to answer for both."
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
          "Enjoy the agreement, gentlemen. In March 1080 Gregory would excommunicate Henry again and back Rudolf. The next case will ask what it took to make peace when neither man was alive to sign it. The court stands adjourned."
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
          "The ruling stands, Advocate, though it took a cold and winding road to get here. Henry returned to communion. His promises to answer the princes remained. The court can record the penance, the pardon and the quarrel that followed. It leaves the judgment of hearts to God."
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
    title: "Reflection: What Changed at Canossa?",
    references: [
      { label: "Gregory on correcting and receiving Henry, 1076", url: "https://avalon.law.yale.edu/medieval/inv06.asp" },
      { label: "Gregory’s second sentence against Henry, March 1080", url: "https://avalon.law.yale.edu/medieval/inv12.asp" }
    ],
    body:
      "In January 1077 Pope St. Gregory VII lifted Henry’s excommunication. Henry could receive Holy Communion again. Imagine hearing that news after nearly a year under the ban. Then imagine riding home to face the princes whose grievances you had sworn to address.",
    keyTakeaways: [
      "The approaching meeting at Augsburg gave Henry reason to hurry. Could a man fear losing his kingdom and sincerely repent of his sins?",
      "Gregory believed he would answer to God for Henry’s soul. His own letter records that some called him cruel. Why might a shepherd hesitate? Why might he finally open the gate?",
      "In March 1077, less than seven weeks later, princes elected Rudolf of Swabia at Forchheim. Gregory initially withheld his support. In March 1080 he backed Rudolf and excommunicated Henry again."
    ],
    nextSceneId: "ep3-complete"
  },
  {
    id: "ep3-complete",
    episodeId: "episode-3",
    type: "summary",
    title: "Episode 3 Complete",
    body:
      "Henry returned to communion with the Church at Canossa. His oath to address the princes’ grievances still bound him.",
    teacherNote:
      "Read Gregory’s explanation of his duty to correct Henry alongside his letter from Canossa. Where do you see justice and mercy in each? Hugh’s deposition and the partisan chronicle are imagined. Gregory’s letter names Hugh, Matilda and Adelaide. What does it tell us that the chronicler omits? Compare the legates’ presence in March 1077 with Gregory’s decision in 1080."
  }
];

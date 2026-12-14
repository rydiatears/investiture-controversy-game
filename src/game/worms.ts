import type { AuthorityScore, CharacterFrameId, FeedbackLine, GameState } from "./types";

export const petitionClaims = [
  { id: "ep2-contradiction-neutral-judges", claim: "The signers had nothing at stake.", full: "The bishops feared losing authority over ordinations.", partial: "A bishop could owe service to his king. The oath alone cannot tell us why these bishops signed." },
  { id: "ep2-contradiction-forged-case", claim: "Gregory invented reform to attack Henry.", full: "Reims investigated simony in 1049, before Henry’s birth.", partial: "The register predates Worms. It leaves the earlier history of reform open." },
  { id: "ep2-contradiction-nothing-against-kings", claim: "Rome made no claim concerning crowns.", full: "Entries 12 and 27 concern deposition and the release of subjects from loyalty.", partial: "The evidence reaches the sale of offices. The claim about rulers still needs proof." }
];

export function partialJudgment(state: GameState) {
  const record = state.contradictionResolutionsByEpisode["episode-2"] ?? {};
  const open = petitionClaims.filter(row => record[row.id] === "partial");
  if (!open.length) return;
  const count = open.length === 1 ? "One finding is" : open.length === 2 ? "Two findings are" : "All three findings are";
  return `${count} partial. The clerk will mark where the evidence runs out. ${open[0].partial} Even so, the king’s own letter gives us reason to amend the petition.`;
}

export const chronology = [
  { id: "reims", title: "The inquiry at Reims", asset: "attestation", date: "1049",
    clue: "Leo IX asks whether any bishop bought his office. Henry will be born the following year." },
  { id: "register", title: "The papal register", asset: "dictatusPapae", date: "1075",
    clue: "Gregory’s claims about rulers are recorded in the year before the bishops meet at Worms." },
  { id: "worms", title: "The letters from Worms", asset: "wormsRoll", date: "January 1076",
    clue: "The bishops renounce obedience. Henry tells Gregory to step down. The sentence follows a month later." },
  { id: "sentence", title: "The sentence against Henry", asset: "excommunication", date: "February 1076",
    clue: "Gregory excommunicates Henry and releases his subjects from their oaths after the letters arrive." }
];

export const letterChoices = [
  { id: "command", label: "Henry admitted Gregory could depose him over Milan.",
    response: "Milan? Show me where I yielded that point. You’ve put a whole city into a sentence about faith." },
  { id: "limit", label: "Henry allowed an exception for straying from the faith.",
    response: "" },
  { id: "verdict", label: "The king confessed that he had strayed from the faith.",
    response: "If I said a thief should return a purse, would you call me a thief? Find a confession in that letter if you can." }
];

export type WormsCase = {
  order: string[];
  misplaced?: number;
  chronologyDone?: boolean;
  sawBench?: boolean;
  asked: string[];
  missed: string[];
  reopened: string[];
  lost: Partial<AuthorityScore>;
  passage?: string;
  argument?: string;
  corrected?: boolean;
  ending?: "letter" | "defend" | "answered" | "judgment" | "entered";
};
export const newWormsCase = (): WormsCase => ({ order: [], asked: [], missed: [], reopened: [], lost: {} });

export type WormsAction =
  | { type: "PLACE_EVENT"; event: string }
  | { type: "REVISE_ORDER"; index: number }
  | { type: "CHECK_ORDER" }
  | { type: "REOPEN_FINDING" }
  | { type: "CITE_HENRY"; passage: string }
  | { type: "DEFEND_READING"; argument: string }
  | { type: "RESUME_RULING" }
  | { type: "ENTER_JUDGMENT" };

export function wormsStage(state: GameState) {
  if (state.currentEpisodeId !== "episode-2") return;
  if (state.appMode === "investigationComplete" && !state.worms.chronologyDone) return "chronology";
  if (state.appMode === "dialogue" && state.currentSceneId?.startsWith("ep2-closing-")) return state.worms.ending;
}

export function updateWorms(state: GameState, action: Exclude<WormsAction, { type: "REOPEN_FINDING" }>): GameState {
  const file = state.worms;
  const stage = wormsStage(state);
  const update = (changes: Partial<WormsCase>) => ({ ...state, worms: { ...file, ...changes } });
  switch (action.type) {
    case "PLACE_EVENT":
      if (stage !== "chronology" || file.order.includes(action.event) || !chronology.some(e => e.id === action.event)) return state;
      return update({ order: [...file.order, action.event], misplaced: undefined });
    case "REVISE_ORDER":
      if (stage !== "chronology" || !file.order[action.index]) return state;
      return update({ order: file.order.slice(0, action.index), misplaced: undefined });
    case "CHECK_ORDER": {
      if (stage !== "chronology" || file.order.length !== chronology.length) return state;
      const wrong = chronology.findIndex((e, i) => e.id !== file.order[i]);
      return wrong === -1 ? update({ chronologyDone: true, misplaced: undefined }) : update({ misplaced: wrong, corrected: true });
    }
    case "CITE_HENRY":
      if (stage !== "letter" || !["letter-1", "letter-2", "letter-3"].includes(action.passage)) return state;
      return action.passage === "letter-2"
        ? update({ passage: action.passage, ending: "defend" })
        : update({ passage: action.passage, corrected: true });
    case "DEFEND_READING":
      if (stage !== "defend" || !letterChoices.some(c => c.id === action.argument)) return state;
      return action.argument === "limit"
        ? update({ argument: action.argument, ending: "answered" })
        : update({ argument: action.argument, corrected: true });
    case "RESUME_RULING":
      return stage === "answered" ? update({ ending: undefined }) : state;
    case "ENTER_JUDGMENT":
      return stage === "judgment" ? update({ ending: "entered" }) : state;
  }
}

type Question = {
  id: string; label: string; reply: string; clue: string; frame: CharacterFrameId;
  follow?: string; afterMiss?: boolean; fromBench?: boolean;
  retort?: string;
};

const questions: Record<string, Question[]> = {
  "ep2-statement-neutral-judges": [
    { id: "summons", label: "Who summoned the bishops, Majesty?", frame: "proud",
      reply: "I did. I can command a bishop to attend. Can I command what he believes? Be careful, Advocate.",
      clue: "The summons cannot tell you what the bishops feared. Listen to the signers themselves." },
    { id: "interest", label: "What would the bishops lose if Gregory prevailed?", frame: "defensive",
      reply: "Their duty to govern their churches is a sacred trust. What sort of bishop would sit idle while another man decided whom he might ordain?",
      clue: "Who put that fear about ordinations into writing?" },
    { id: "signers", follow: "interest", label: "Then they had a personal stake in the verdict?", frame: "angry",
      reply: "I said a duty! Show me one of their own names beneath a complaint and I will answer you.",
      clue: "Look for Mainz, Utrecht and Constance.",
      retort: "Mainz, Utrecht, Constance … I asked for one name. You seem determined to empty a cathedral." },
    { id: "greetings", fromBench: true, label: "The scribe kept two letters. Which greeting was yours?", frame: "amused",
      reply: "I called him a false monk. The bishops settled for Brother Hildebrand. I trust you can tell our hands apart now.",
      clue: "The bishops’ own grievance follows their greeting to Brother Hildebrand.",
      retort: "Yes, that is their greeting. I see you have been talking to my scribes." },
    { id: "voices", afterMiss: true, label: "Let the bishops speak for themselves. Who signed?", frame: "dismissive",
      reply: "Siegfried of Mainz heads the list. Read what follows his name. I will answer for my words and he for his.",
      clue: "Find the roll headed by the bishops’ names." }
  ],
  "ep2-statement-forged-case": [
    { id: "clock", label: "How old were you when Leo IX met the bishops at Reims?", frame: "shaken",
      reply: "I was … You have a date in mind. Put a witness behind it. And tell us precisely what that council examined.",
      clue: "You dated the inquiry. Who testified about what the bishops had to swear?",
      retort: "Before my birth, you say. I should like to hear who swore to that date." },
    { id: "price", label: "Could a king give a staff without selling it?", frame: "confident",
      reply: "Of course. There is a world of difference between a gift and a sale. You argued as much for Anselm.",
      clue: "Separate the older fight against buying office from the dispute over royal investiture." },
    { id: "sale", follow: "price", label: "Who investigated the sale of office before Gregory?", frame: "stern",
      reply: "Give me a council, a pope and a year. Three small things, if you have them.",
      clue: "Find testimony naming Leo IX and the oath at Reims.",
      retort: "Reims. Leo. 1049. Three small things indeed. And who vouches for your witness?" },
    { id: "witness", afterMiss: true, label: "Would you accept sworn testimony about an earlier council?", frame: "amused",
      reply: "Even a scholar in Rome’s service may give a date. I reserve the right to check it.",
      clue: "Read Canon’s account of the oath at Reims." }
  ],
  "ep2-statement-nothing-against-kings": [
    { id: "crown", label: "May a priest tell his king that he has sinned?", frame: "composed",
      reply: "He must. My confessor has never lacked courage. But I have yet to see him take my crown on the way out.",
      clue: "Find a written claim about deposition, beyond a shepherd’s duty to correct sin." },
    { id: "binding", label: "Who could release your princes from their oaths?", frame: "angry",
      reply: "Those men swore on the Gospels. Put the words before me if Gregory claims he may loose them.",
      clue: "Look for a claim about the loyalty of subjects." },
    { id: "keys", follow: "crown", label: "Then show us where Gregory draws the line.", frame: "proud",
      reply: "Peter was given the keys. Show me where Gregory wrote that those keys could turn in the lock of a throne.",
      clue: "Two numbered entries concern rulers and their subjects.",
      retort: "Twelve and twenty-seven. So he did write it. That is still a long road from writing a claim to proving it." },
    { id: "hand", afterMiss: true, label: "Whose words would settle what Rome claimed?", frame: "dismissive",
      reply: "The pope’s, of course. Preferably from his own register. Will you have the clerk fetch it?",
      clue: "Find the numbered claims recorded in 1075." }
  ]
};

export function henryQuestions(file: WormsCase, id: string) {
  return questions[id]?.filter(q =>
    (!q.fromBench || file.sawBench) && (!q.follow || file.asked.includes(q.follow)) &&
    (!q.afterMiss || file.missed.includes(id) || file.reopened.includes(id))) ?? [];
}

export function henryQuestion(file: WormsCase, id: string) {
  return questions[id]?.find(q => q.id === file.asked[file.asked.length - 1]);
}

export function askedRecovery(file: WormsCase, id: string) {
  return questions[id]?.some(q => q.afterMiss && file.asked.includes(q.id)) ?? false;
}

export function henryReply(file: WormsCase, id: string): FeedbackLine[] | undefined {
  const q = henryQuestion(file, id);
  if (q) return [{ id: "henry-" + q.id, speakerId: "henry_iv", frameId: q.frame, text: q.reply }];
}

export function henryFinding(file: WormsCase, id: string, lines: FeedbackLine[]) {
  const retort = henryQuestion(file, id)?.retort;
  return retort ? lines.map(line => line.speakerId === "henry_iv" ? { ...line, text: retort } : line) : lines;
}

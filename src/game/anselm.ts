import type { FeedbackLine, GameState } from "./types";

// The mill accounts and the receipt are invented details of Anselm's case.
export const mills = [
  { id: "oak", name: "Oak Mill", bank: "West", ground: 14, kept: 6 },
  { id: "willow", name: "Willow Mill", bank: "West", ground: 14, kept: 8 },
  { id: "abbey", name: "Abbey Mill", bank: "East", ground: 10, kept: 4 }
] as const;

export const destinations = [
  { id: "hospital", name: "Hospital", mark: "Cross", sacks: 6 },
  { id: "market", name: "Market", mark: "Crown", sacks: 8 },
  { id: "household", name: "Royal household", mark: "Crown", sacks: 6 }
] as const;

export const objections = [
  { id: "amount", label: "Count the sacks", reply: "Six in each account. You have only made my case stronger, Advocate." },
  { id: "bank", label: "Trace the cart’s route", reply: "" },
  { id: "date", label: "Check the day", reply: "Both on Easter Monday. I remember the bells. What else do you have?" }
] as const;

export type AnselmCase = {
  heardBridgeStory?: boolean;
  mill?: string;
  destination?: string;
  checked?: boolean;
  corrections?: number;
  objection?: string;
  seal?: "ready" | "sealed";
  asked: string[];
  missed: string[];
  leads: string[];
};

export const newAnselmCase = (): AnselmCase => ({ asked: [], missed: [], leads: [] });

export function deliveryError({ mill, destination }: AnselmCase): string | undefined {
  const origin = mills.find(item => item.id === mill);
  const stop = destinations.find(item => item.id === destination);
  if (!origin || !stop) return "Choose a mill and a destination.";
  if (origin.bank !== "West") return "A cart crossing eastward starts on the west bank. Check the river on the map.";
  if (origin.ground - origin.kept !== 6) return "Subtract what stayed in the village from what the mill ground. That cart carried just six sacks.";
  if (stop.mark !== "Crown") return "The hospital received six sacks too. Look at the mark on the cart.";
  if (stop.sacks !== 6) return "The mark matches, but the market took a different load. Check the count.";
}

export function deliverySolved(file: AnselmCase) {
  return file.checked && !deliveryError(file);
}

export function interruptionPending(state: GameState) {
  return state.currentSceneId === "ep1-cross-examination" &&
    state.activeTestimonyStatementId === "ep1-statement-lands" &&
    state.testimonyPhase === "challenge" && !!state.anselm.objection && state.anselm.objection !== "bank";
}

type Question = {
  requiresBridgeStory?: boolean;
  id: string;
  label: string;
  reply: string;
  clue: string;
  follow?: string;
  afterMiss?: boolean;
};

export const questions: Record<string, Question[]> = {
  "ep1-statement-ceremony": [
    { id: "grace", label: "Who made you a bishop?", reply: "Christ did, through the laying on of hands and the prayer of the bishops. My king knelt in that chapel just as I did.", clue: "The king could hand over a staff. What could he ask for in return?" },
    { id: "clerk", label: "Why bring a royal clerk?", reply: "To set down a few words of mine. He fussed so over the wax that the king had to hold the candle.", clue: "Find a promise in Anselm’s own voice." },
    { id: "words", label: "What did the clerk seal?", follow: "clerk", reply: "My promise of counsel and aid. The clerk wanted every word. I wanted the dripping wax off my sleeve.", clue: "Look for “I will be faithful” and the lands named after it." },
    { id: "repair1", label: "What did you give the king in return?", afterMiss: true, reply: "My word. On the lands, mind you. The king had no power to ordain me.", clue: "Find the sworn promise made in the chapel." }
  ],
  "ep1-statement-lands": [
    { id: "bread", label: "Who got the flour after Easter?", reply: "The king’s household received flour. Even a weary king deserves a loaf. Must every kindness be a debt?", clue: "A delivery alone cannot prove a duty. Find what the bishopric owed." },
    { id: "heir", label: "If you died tonight, who would feed the court?", reply: "A cheerful question! My steward would open the storehouse even if my chair stood empty.", clue: "Find the record binding the bishopric itself." },
    { id: "steward", label: "Whose orders does the steward follow?", follow: "heir", reply: "He reads from a book kept in the chancery. It lists lodging, provisions, counsel … I begin to see where you are going.", clue: "Find the list of services due when the king travels." },
    { id: "repair2", label: "Could your successor refuse to supply the king?", afterMiss: true, reply: "He might refuse a private favor. The chancery keeps a list of things he owes by office.", clue: "Find the entry that names the bishopric as debtor." }
  ],
  "ep1-statement-secondary": [
    { id: "agnes", requiresBridgeStory: true, label: "Agnes paid your man a toll. Who rebuilt her bridge?", reply: "I sent the carpenters. Martin set the first beam himself. A dozen villages would have been cut off if we had left it to the spring floods.", clue: "Look for the river crossings and toll rights in the bishopric’s inventory." },
    { id: "appeal", label: "A merchant is charged twice. Who hears his appeal?", reply: "My officers. The men at the bridge answer to them. A poor merchant deserves an honest hearing.", clue: "Find the extent of Anselm’s courts and tolls." },
    { id: "farms", label: "How far do these few farms stretch?", reply: "From the river to the forest, if you count the towns between. I suppose you will insist on counting them.", clue: "Look for mills, towns and forest on the same exhibit." },
    { id: "justice", label: "Can your officers order a refund?", follow: "appeal", reply: "Yes. Last week they made the collector return two pennies. I told him to carry them back himself.", clue: "Look for the lands inventory that describes the bishop’s courts." },
    { id: "repair3", label: "Whose towns lie along the toll road?", afterMiss: true, reply: "They belong to this see. The clerk drew every one when he surveyed the river.", clue: "Find the survey of Anselm’s lands." }
  ]
};

export function availableQuestions(file: AnselmCase, statement: string) {
  return questions[statement]?.filter(q =>
    (!q.requiresBridgeStory || file.heardBridgeStory) &&
    (!q.follow || file.asked.includes(q.follow)) &&
    (!q.afterMiss || file.missed.includes(statement) || file.leads.includes(statement))
  ) ?? [];
}

export function lastQuestion(file: AnselmCase, statement: string) {
  return questions[statement]?.find(q => q.id === file.asked[file.asked.length - 1]);
}

// Keep the same exchange length for checkpoints made before the mill puzzle.
export function anselmFinding(file: AnselmCase, statement: string, lines: FeedbackLine[]) {
  const path = lastQuestion(file, statement);
  const replies: Record<string, string> = {};
  if (statement === "ep1-statement-lands" && file.objection === "bank") {
    replies["ep1-success-lands-advocate-1"] =
      "Abbey Mill is east of the river. The cart that crossed eastward came from Willow Mill on the west bank. Two deliveries! And here the ledger says the bishopric must supply the king’s household.";
    replies["ep1-success-lands-bishop-1"] =
      "Two carts! I had forgotten the steward sent his man across the bridge. I gave from my own stores as well as paying what was due.";
  }
  if (path?.id === "words") {
    replies["ep1-success-ceremony-otto-1"] = "Good thing the king held that candle. Your question about the seal saved us a morning’s work.";
  }
  if (path?.id === "steward") {
    replies["ep1-success-lands-judge-1"] = "Accepted. You asked what the steward would do if the bishop died tonight. This ledger gives us the answer. The next bishop would owe the same service.";
  }
  if (path?.id === "justice") {
    replies["ep1-success-secondary-otto-1"] = "Two pennies, Bishop. You remembered the sum and the collector’s walk. I suspect you care more about justice on that bridge than you let on.";
  }
  if (path?.id === "agnes") {
    replies["ep1-success-secondary-otto-1"] = "A dozen villages, Bishop. That’s a long way from a few farms. I’m glad you stopped to speak with Agnes, Advocate.";
  }
  return lines.map(line => replies[line.id] ? { ...line, text: replies[line.id] } : line);
}

export const leads: Record<string, { evidence: string; reply: string }> = {
  "ep1-statement-ceremony": { evidence: "ep1-royal-service-ledger", reply: "The ledger proves the king had business with this see. What did Anselm himself promise in the chapel?" },
  "ep1-statement-lands": { evidence: "ep1-oath-fealty", reply: "You have his personal promise. Could the king demand supper from the next bishop too? Find the entry naming the bishopric." },
  "ep1-statement-secondary": { evidence: "ep1-royal-service-ledger", reply: "You have shown service to the king. Now show which towns and crossings fall under the bishop’s courts." }
};

export function anselmExchange(state: GameState): FeedbackLine[] | undefined {
  const id = state.activeTestimonyStatementId;
  if (!id || !questions[id]) return;
  const file = state.anselm;
  const question = lastQuestion(file, id);
  if (state.testimonyPhase === "press" && question) {
    return [{ id: question.id, speakerId: "bishop_anselm", frameId: question.follow || question.afterMiss ? "defensive" : "thoughtful", text: question.reply }];
  }
  if (state.testimonyPhase === "ruling" && state.testimonyRuling === "failure" && leads[id]?.evidence === state.presentedEvidenceId) {
    return [{ id: id + "-lead", speakerId: "judge_historia", frameId: "thoughtful", text: leads[id].reply }];
  }
}

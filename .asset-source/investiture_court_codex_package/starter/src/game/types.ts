export type Emotion =
  | "neutral"
  | "confident"
  | "nervous"
  | "startled"
  | "defensive"
  | "humbled";

export type Character = {
  id: string;
  displayName: string;
  role: string;
  description: string;
};

export type Evidence = {
  id: string;
  title: string;
  shortDescription: string;
  fullText: string;
  sourceNote?: string;
  tags: string[];
};

export type DialogueLine = {
  speakerId: string;
  text: string;
  emotion?: Emotion;
  unlockEvidenceIds?: string[];
};

export type TestimonyStatement = {
  id: string;
  speakerId: string;
  text: string;
  pressText: string;
  contradiction?: {
    evidenceIds: string[];
    successText: string;
    failureHint: string;
    scoreDelta?: Partial<AuthorityScore>;
  };
};

export type SettlementClause = {
  id: string;
  text: string;
  historicallyCorrect: boolean;
  category: "spiritual" | "secular" | "overreach" | "chaos";
  explanation: string;
};

export type Scene =
  | {
      id: string;
      title: string;
      mode: "dialogue";
      lines: DialogueLine[];
    }
  | {
      id: string;
      title: string;
      mode: "testimony";
      witnessId: string;
      testimony: TestimonyStatement[];
    }
  | {
      id: string;
      title: string;
      mode: "settlement";
      clauses: SettlementClause[];
    }
  | {
      id: string;
      title: string;
      mode: "reflection";
      summary: string;
    };

export type AuthorityScore = {
  clarity: number;
  nuance: number;
  sourceUse: number;
  settlementQuality: number;
};

export type GameState = {
  sceneIndex: number;
  unlockedEvidenceIds: string[];
  selectedEvidenceId?: string;
  score: AuthorityScore;
  solvedStatementIds: string[];
};

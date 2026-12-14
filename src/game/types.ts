export type AppMode =
  | "title"
  | "episodeSelect"
  | "dialogue"
  | "investigation"
  | "investigationComplete"
  | "evidenceInventory"
  | "testimony"
  | "settlement"
  | "reflection"
  | "summary";

export type SceneMode = Exclude<AppMode, "title" | "episodeSelect" | "investigationComplete" | "evidenceInventory">;

export type EpisodeStatus = "available" | "planned" | "locked";

export type AuthorityScore = {
  historicalClarity: number;
  nuance: number;
  sourceUse: number;
  settlementQuality: number;
};

export type AuthorityScoreKey = keyof AuthorityScore;

export type CharacterFrameId =
  | "neutral"
  | "confident"
  | "thoughtful"
  | "stern"
  | "startled"
  | "defensive"
  | "humbled"
  | "formal"
  | "proud"
  | "dismissive"
  | "amused"
  | "shaken"
  | "composed"
  | "angry"
  | "dry"
  | "quiet"
  | "calm"
  | "warm"
  | "gentle"
  | "firm";

export type Character = {
  id: string;
  displayName: string;
  shortName: string;
  role: string;
  description: string;
  defaultFrameId: CharacterFrameId;
};

export type DialogueLine = {
  id: string;
  speakerId: string;
  text: string;
  frameId?: CharacterFrameId;
  grantsEvidenceId?: string;
};

export type FeedbackLine = DialogueLine;

export type CharacterPlacement = {
  characterId: string;
  position: "left" | "center" | "right";
  frameId?: CharacterFrameId;
};

export type InvestigationHotspot = {
  id: string;
  label: string;
  // Percentages of the background PAINTING (1672×941), not of the live
  // frame, so the hotspot stays on its object at every crop and width.
  rect: {
    xPct: number;
    yPct: number;
    widthPct: number;
    heightPct: number;
  };
  evidenceId?: string;
  sourceDocumentId?: string;
  dialogueSceneId?: string;
  characterId?: string;
  // Region of the background re-drawn ABOVE the NPC sprite, so painted
  // furniture can occlude a seated character's lower edge. Background
  // copied over background is invisible except where it overlaps the
  // sprite, so only the top edge needs precision; generous sides and
  // bottom are harmless. Presence of this field is the sanctioned
  // exception to the bottom-anchored NPC rect rule. Like `rect`, it is
  // in PAINTING percentages of the background image.
  occluderRect?: {
    xPct: number;
    yPct: number;
    widthPct: number;
    heightPct: number;
  };
  description: string;
  collectFeedback: string;
};

export type InvestigationExit = {
  id: string;
  label: string;
  targetSceneId: string;
  position: "bottomLeft" | "bottomRight";
};

export type EvidenceAffiliation = "imperial" | "papal" | "archive" | "mixed";

export type Evidence = {
  id: string;
  episodeId: string;
  title: string;
  shortDescription: string;
  inspectText: string;
  teachingPoint: string;
  assetId: string;
  sourceDocumentId?: string;
  affiliation: EvidenceAffiliation;
  tags: string[];
  glossary?: Record<string, string>;
};

export type SourceLine = {
  id: string;
  text: string;
  isKey?: boolean;
  glossaryTerms?: string[];
};

export type SourceDocument = {
  id: string;
  episodeId: string;
  title: string;
  provenance: "Primary source" | "Adapted primary source" | "Historical reconstruction" | "Fictional court exhibit";
  citationUrl?: string;
  artifactType: "codex" | "letter" | "scroll";
  historicalDate?: string;
  sourceNote: string;
  citation: string;
  excerpt: SourceLine[];
  glossary?: Record<string, string>;
  keyIdea: string;
  evidenceId?: string;
};

export type Misconception =
  | "bishops_only_religious"
  | "investiture_only_symbolic"
  | "bishoprics_not_political"
  | "single_side_simple_answer"
  | "source_not_connected"
  | "worms_bishops_neutral"
  | "gregory_case_ad_hoc"
  | "gregory_no_institutional_argument"
  | "henry_crossing_purely_penitential"
  | "canossa_closed_the_matter"
  | "gregory_above_politics"
  | "gregory_cold_calculator"
  | "canossa_ends_the_story"
  | "custom_equals_right"
  | "reform_as_roman_absolutism"
  | "unstated_veto"
  | "election_abolished_by_its_defenders"
  | "investiture_in_gloves"
  | "purity_at_any_cost"
  | "one_rule_fits_all"
  | "crown_without_stake";

export type FeedbackRecord = {
  id: string;
  episodeId: string;
  kind: "success" | "misconception" | "hint" | "partial";
  misconception?: Misconception;
  evidenceUsed?: string[];
  message: string;
};

export type TestimonyPhase = "statement" | "press" | "challenge" | "ruling";

export type EpisodeCheckpoint = {
  appMode: AppMode;
  currentSceneId: string;
  currentDialoguePosition: number;
  selectedEvidenceId?: string;
  activeTestimonyStatementId?: string;
  testimonyPhase: TestimonyPhase;
  testimonyExchangeLinePosition: number;
  testimonyRuling?: "success" | "failure";
  presentedEvidenceId?: string;
  currentTransitionLinePosition: number;
  inventoryReturnMode?: "scene" | "court";
  settlementRefusalLines?: FeedbackLine[];
  settlementRefusalPosition: number;
};

export type SettlementOutcome = {
  endingSceneId: string;
  penalty: number | null;
};

export type EpisodeSettlementState = {
  draft: Record<string, string>;
  submissions: number;
  refused: boolean;
  /** The first refused draft's deferred settlement-quality deduction. */
  penalty: number | null;
  sealed?: Record<string, string>;
  outcome?: SettlementOutcome;
};

export type TestimonyStatement = {
  id: string;
  speakerId: string;
  text: string;
  pressFeedbackLines?: FeedbackLine[];
  contradictionId?: string;
};

export type Contradiction = {
  id: string;
  statementId: string;
  acceptedEvidenceIds: string[];
  partialEvidenceIds?: string[];
  successFeedbackLines?: FeedbackLine[];
  partialSuccessLinesByEvidenceId?: Record<string, FeedbackLine[]>;
  failureFeedbackLines?: FeedbackLine[];
  failureFeedbackLinesByEvidenceId?: Record<string, FeedbackLine[]>;
  courtFinding: {
    title: string;
    evidenceId: string;
    text: string;
  };
  misconception: Misconception;
  scoreDelta: Partial<AuthorityScore>;
  partialScoreDelta?: Partial<AuthorityScore>;
  missPenalty?: Partial<AuthorityScore>;
};

export type DialogueScene = {
  id: string;
  episodeId: string;
  type: "dialogue";
  title: string;
  backgroundId: string;
  lines: DialogueLine[];
  characterPlacements: CharacterPlacement[];
  focusSpeakerOnly?: boolean;
  finalChoices?: { label: string; targetSceneId: string }[];
  nextSceneId: string;
};

export type InvestigationScene = {
  id: string;
  episodeId: string;
  type: "investigation";
  title: string;
  backgroundId: string;
  introduction: string;
  hotspots: InvestigationHotspot[];
  requiredEvidenceIds: string[];
  incompleteFeedback: string;
  completeFeedbackLines?: FeedbackLine[];
  exits?: InvestigationExit[];
  nextSceneId: string;
};

export type TestimonyScene = {
  id: string;
  episodeId: string;
  type: "testimony";
  title: string;
  backgroundId: string;
  witnessId: string;
  openingPrompt: string;
  statements: TestimonyStatement[];
  contradictions: Contradiction[];
  completeFeedback: string;
  nextSceneIdByPerformance?: { strong: string; weak: string; maxMissesForStrong: number };
  nextSceneId: string;
};

export type SettlementClauseKind = "sound" | "partial" | "wrong";
export type SettlementDirection = "imperial" | "papal";

export type SettlementClauseCard = {
  id: string;
  text: string;
  kind: SettlementClauseKind;
  direction?: SettlementDirection;
  reactionLines: FeedbackLine[];
  refusalLines?: FeedbackLine[];
  misconception?: Misconception;
};

export type SettlementIssue = {
  id: string;
  prompt: string;
  clauses: SettlementClauseCard[];
};

export type SettlementScene = {
  id: string;
  episodeId: string;
  type: "settlement";
  title: string;
  backgroundId: string;
  issues: SettlementIssue[];
  unlockSourceIds: string[];
  lockedPrompt: string;
  refusalPreambleLines: FeedbackLine[];
  reopeningLines: FeedbackLine[];
  endingMap: {
    concordatStrong: string;
    concordatStrongPartial: string;
    concordatWeak: string;
    partial: string;
    imperial: string;
    papal: string;
    chaos: string;
  };
};

export type ReflectionScene = {
  id: string;
  episodeId: string;
  type: "reflection";
  title: string;
  body: string;
  keyTakeaways: string[];
  references?: { label: string; url: string }[];
  nextSceneId: string;
};

export type SummaryScene = {
  id: string;
  episodeId: string;
  type: "summary";
  title: string;
  body: string;
  teacherNote: string;
};

export type Scene = DialogueScene | InvestigationScene | TestimonyScene | SettlementScene | ReflectionScene | SummaryScene;

export type Episode = {
  id: string;
  title: string;
  subtitle: string;
  sequence: number;
  status: EpisodeStatus;
  description: string;
  learningGoal: string;
  startSceneId?: string;
  thumbnailBackgroundId: string;
};

export type GameState = {
  worms: import("./worms").WormsCase;
  anselm: import("./anselm").AnselmCase;
  saveVersion: number;
  appMode: AppMode;
  currentEpisodeId?: string;
  currentSceneId?: string;
  currentDialoguePosition: number;
  unlockedEvidenceIdsByEpisode: Record<string, string[]>;
  selectedEvidenceId?: string;
  solvedContradictionIdsByEpisode: Record<string, string[]>;
  contradictionResolutionsByEpisode: Record<string, Record<string, "full" | "partial">>;
  /** The exhibit actually entered for each resolved contradiction. */
  presentedEvidenceIdsByContradictionByEpisode: Record<string, Record<string, string>>;
  /** Finished press exchanges, keyed by testimony scene id. */
  pressedStatementIdsByScene: Record<string, string[]>;
  /** The last resumable position for each episode. */
  episodeCheckpointsByEpisode: Record<string, EpisodeCheckpoint>;
  completedEpisodeIds: string[];
  inspectedEvidenceIdsByEpisode: Record<string, string[]>;
  readSourceDocumentIdsByEpisode: Record<string, string[]>;
  authorityScoreByEpisode: Record<string, AuthorityScore>;
  activeTestimonyStatementId?: string;
  testimonyPhase: TestimonyPhase;
  testimonyExchangeLinePosition: number;
  testimonyRuling?: "success" | "failure";
  presentedEvidenceId?: string;
  settlementByEpisode: Record<string, EpisodeSettlementState>;
  settlementRefusalLines?: FeedbackLine[];
  settlementRefusalPosition: number;
  currentTransitionLinePosition: number;
  inventoryReturnMode?: "scene" | "court";
  feedbackRecords: FeedbackRecord[];
  lastFeedback?: string;
  lastFeedbackLines?: FeedbackLine[];
};

export type SpriteFrame = {
  path?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  anchorX: number;
  anchorY: number;
  column: number;
  row: number;
  alt: string;
};

export type CharacterSpriteAsset = {
  id: string;
  characterId: string;
  path: string;
  sheetWidth: number;
  sheetHeight: number;
  columns: number;
  rows: number;
  frameWidth: number;
  frameHeight: number;
  frames: Partial<Record<CharacterFrameId, SpriteFrame>> & { neutral: SpriteFrame };
};

export type BackgroundAsset = {
  id: string;
  path: string;
  sceneUse: string[];
  alt: string;
};

export type EvidenceAsset = {
  id: string;
  pickupPath?: string;
  inspectPath?: string;
  iconPath?: string;
  alt: string;
};

export type EvidenceCardSkinAsset = {
  neutralPath: string;
  selectedPath: string;
  lockedPath: string;
  panelPath: string;
};

export type SourceReaderFrameAsset = {
  artifactType: SourceDocument["artifactType"];
  path: string;
  textSafeArea: {
    leftPct: number;
    topPct: number;
    widthPct: number;
    heightPct: number;
  };
  // Two-page spreads flow the text in two columns; the gap (a percentage of
  // the safe area's width) covers the spine so no line crosses the gutter.
  twoPageGapPct?: number;
};

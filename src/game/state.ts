import { getEpisode } from "./episodes";
import { getEvidence } from "./evidence";
import { uiFeedback, makeFeedbackRecord } from "./feedback";
import { getAuthorityScoreMaxima } from "./scoring";
import { getScene } from "./scenes";
import { getSourceDocument } from "./sources";
import type {
  AppMode,
  AuthorityScore,
  Contradiction,
  FeedbackLine,
  FeedbackRecord,
  GameState,
  InvestigationScene,
  Scene,
  SettlementClauseCard,
  SettlementScene,
  TestimonyPhase,
  TestimonyScene
} from "./types";

export const SAVE_VERSION = 4;
export const SAVE_KEY = "ring-staff-crown-save-v1";

export type GameAction =
  | { type: "GO_TO_TITLE" }
  | { type: "GO_TO_EPISODE_SELECT" }
  | { type: "START_NEW_GAME" }
  | { type: "CONTINUE_GAME" }
  | { type: "START_EPISODE"; episodeId: string }
  | { type: "RESET_SAVE" }
  | { type: "ADVANCE_DIALOGUE" }
  | { type: "GO_TO_SCENE"; sceneId: string }
  | { type: "COLLECT_HOTSPOT"; hotspotId: string }
  | { type: "ATTEMPT_COMPLETE_INVESTIGATION" }
  | { type: "ADVANCE_INVESTIGATION_COMPLETE" }
  | { type: "OPEN_INVENTORY" }
  | { type: "OPEN_COURT_EVIDENCE" }
  | { type: "CLOSE_INVENTORY" }
  | { type: "CONTINUE_TO_COURT" }
  | { type: "SELECT_EVIDENCE"; evidenceId: string }
  | { type: "INSPECT_EVIDENCE"; evidenceId: string }
  | { type: "MARK_SOURCE_READ"; sourceDocumentId: string }
  | { type: "SET_ACTIVE_STATEMENT"; statementId: string }
  | { type: "PRESS_STATEMENT" }
  | { type: "ADVANCE_TESTIMONY_EXCHANGE" }
  | { type: "PRESENT_EVIDENCE" }
  | { type: "TRY_TESTIMONY_AGAIN" }
  | { type: "NEXT_TESTIMONY_STATEMENT" }
  | { type: "COMPLETE_TESTIMONY" }
  | { type: "SELECT_CLAUSE"; issueId: string; clauseId: string }
  | { type: "SUBMIT_SETTLEMENT" }
  | { type: "ADVANCE_SETTLEMENT_REFUSAL" }
  | { type: "CONTINUE_REFLECTION" }
  | { type: "COMPLETE_EPISODE" }
  | { type: "CLEAR_FEEDBACK" };

const initialScore: AuthorityScore = {
  historicalClarity: 0,
  nuance: 0,
  sourceUse: 0,
  settlementQuality: 0
};

export function createInitialState(appMode: AppMode = "title"): GameState {
  return {
    saveVersion: SAVE_VERSION,
    appMode,
    currentDialoguePosition: 0,
    unlockedEvidenceIdsByEpisode: {},
    solvedContradictionIdsByEpisode: {},
    contradictionResolutionsByEpisode: {},
    completedEpisodeIds: [],
    inspectedEvidenceIdsByEpisode: {},
    readSourceDocumentIdsByEpisode: {},
    authorityScoreByEpisode: {},
    testimonyPhase: "statement",
    testimonyExchangeLinePosition: 0,
    settlementByEpisode: {},
    settlementRefusalPosition: 0,
    currentTransitionLinePosition: 0,
    feedbackRecords: []
  };
}

export function loadGameState(): GameState {
  const fallback = createInitialState();
  const stored = localStorage.getItem(SAVE_KEY);
  if (!stored) return fallback;

  try {
    const parsed = JSON.parse(stored) as GameState;
    if (parsed.saveVersion !== SAVE_VERSION) return fallback;
    return {
      ...fallback,
      ...parsed,
      appMode: "title",
      lastFeedback: undefined,
      lastFeedbackLines: undefined
    };
  } catch {
    return fallback;
  }
}

export function saveGameState(state: GameState) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

export function clearGameState() {
  localStorage.removeItem(SAVE_KEY);
}

function scoreForEpisode(state: GameState, episodeId: string): AuthorityScore {
  return state.authorityScoreByEpisode[episodeId] ?? initialScore;
}

function scoreWithDelta(
  score: AuthorityScore,
  delta: Partial<AuthorityScore> = {},
  episodeId: string
): AuthorityScore {
  const maxima = getAuthorityScoreMaxima(episodeId) ?? initialScore;

  function clamp(key: keyof AuthorityScore): number {
    const max = Math.max(0, maxima[key]);
    return Math.min(max, Math.max(0, score[key] + (delta[key] ?? 0)));
  }

  return {
    historicalClarity: clamp("historicalClarity"),
    nuance: clamp("nuance"),
    sourceUse: clamp("sourceUse"),
    settlementQuality: clamp("settlementQuality")
  };
}

function uniquePush(items: string[] | undefined, item: string): string[] {
  const list = items ?? [];
  return list.includes(item) ? list : [...list, item];
}

function getCurrentScene(state: GameState): Scene | undefined {
  return getScene(state.currentSceneId);
}

function sceneMode(scene: Scene | undefined): AppMode {
  return scene?.type ?? "episodeSelect";
}

function grantDialogueLineEvidence(state: GameState, scene: Scene, line: FeedbackLine | undefined): GameState {
  if (scene.type !== "dialogue" || !line?.grantsEvidenceId) return state;
  const unlocked = state.unlockedEvidenceIdsByEpisode[scene.episodeId] ?? [];

  return {
    ...state,
    unlockedEvidenceIdsByEpisode: {
      ...state.unlockedEvidenceIdsByEpisode,
      [scene.episodeId]: uniquePush(unlocked, line.grantsEvidenceId)
    },
    selectedEvidenceId: line.grantsEvidenceId
  };
}

function enterScene(state: GameState, sceneId: string, feedback?: string, feedbackLines?: FeedbackLine[]): GameState {
  const scene = getScene(sceneId);
  if (!scene) return { ...state, appMode: "episodeSelect", lastFeedback: feedback, lastFeedbackLines: feedbackLines };
  const isTestimony = scene.type === "testimony";

  const enteredState: GameState = {
    ...state,
    appMode: sceneMode(scene),
    currentEpisodeId: scene.episodeId,
    currentSceneId: scene.id,
    currentDialoguePosition: 0,
    currentTransitionLinePosition: 0,
    inventoryReturnMode: undefined,
    selectedEvidenceId: isTestimony ? undefined : state.selectedEvidenceId,
    activeTestimonyStatementId: isTestimony ? scene.statements[0]?.id : undefined,
    testimonyPhase: "statement",
    testimonyExchangeLinePosition: 0,
    testimonyRuling: undefined,
    presentedEvidenceId: undefined,
    settlementRefusalLines: undefined,
    settlementRefusalPosition: 0,
    lastFeedback: feedback,
    lastFeedbackLines: feedbackLines
  };

  return grantDialogueLineEvidence(enteredState, scene, scene.type === "dialogue" ? scene.lines[0] : undefined);
}

function addFeedback(state: GameState, record: FeedbackRecord): FeedbackRecord[] {
  return [record, ...state.feedbackRecords].slice(0, 24);
}

function settlementStateFor(state: GameState, episodeId: string) {
  return state.settlementByEpisode[episodeId] ?? { draft: {}, submissions: 0, refused: false };
}

function findSettlementClause(
  scene: SettlementScene,
  issueId: string,
  clauseId: string
): SettlementClauseCard | undefined {
  return scene.issues.find((issue) => issue.id === issueId)?.clauses.find((clause) => clause.id === clauseId);
}

function draftedSettlementClauses(scene: SettlementScene, draft: Record<string, string>): SettlementClauseCard[] {
  return scene.issues
    .map((issue) => findSettlementClause(scene, issue.id, draft[issue.id]))
    .filter((clause): clause is SettlementClauseCard => Boolean(clause));
}

function settlementEndingSceneId(
  scene: SettlementScene,
  clauses: SettlementClauseCard[],
  refused: boolean
): string {
  const wrongClauses = clauses.filter((clause) => clause.kind === "wrong");
  const partialCount = clauses.filter((clause) => clause.kind === "partial").length;

  if (wrongClauses.length === 0) {
    if (!refused && partialCount <= 1) {
      return partialCount === 1 ? scene.endingMap.concordatStrongPartial : scene.endingMap.concordatStrong;
    }
    return scene.endingMap.concordatWeak;
  }

  if (wrongClauses.length === 1) return scene.endingMap.partial;

  const directions = wrongClauses.map((clause) => clause.direction);
  if (directions.every((direction) => direction === "imperial")) return scene.endingMap.imperial;
  if (directions.every((direction) => direction === "papal")) return scene.endingMap.papal;
  return scene.endingMap.chaos;
}

function solvedContradictionsFor(state: GameState, episodeId: string): string[] {
  return state.solvedContradictionIdsByEpisode[episodeId] ?? [];
}

function unlockedEvidenceFor(state: GameState, episodeId: string): string[] {
  return state.unlockedEvidenceIdsByEpisode[episodeId] ?? [];
}

function allRequiredEvidenceCollected(state: GameState, scene: InvestigationScene): boolean {
  const unlocked = unlockedEvidenceFor(state, scene.episodeId);
  return scene.requiredEvidenceIds.every((evidenceId) => unlocked.includes(evidenceId));
}

function allContradictionsSolved(state: GameState, scene: TestimonyScene): boolean {
  const solved = solvedContradictionsFor(state, scene.episodeId);
  return scene.contradictions.every((contradiction) => solved.includes(contradiction.id));
}

function getActiveContradiction(scene: TestimonyScene, statementId: string | undefined): Contradiction | undefined {
  const statement = scene.statements.find((item) => item.id === statementId);
  return scene.contradictions.find((item) => item.id === statement?.contradictionId);
}

function getActiveStatement(scene: TestimonyScene, state: GameState) {
  return scene.statements.find((item) => item.id === state.activeTestimonyStatementId) ?? scene.statements[0];
}

function getNextUnsolvedStatement(scene: TestimonyScene, solvedIds: string[]) {
  return scene.statements.find((statement) => {
    const contradiction = scene.contradictions.find((item) => item.id === statement.contradictionId);
    return contradiction && !solvedIds.includes(contradiction.id);
  });
}

function testimonyLinesForState(scene: TestimonyScene, state: GameState): FeedbackLine[] {
  const activeStatement = getActiveStatement(scene, state);
  const contradiction = getActiveContradiction(scene, activeStatement?.id);

  if (state.testimonyPhase === "press") {
    return activeStatement?.pressFeedbackLines ?? [];
  }

  if (state.testimonyPhase === "ruling" && contradiction) {
    if (state.testimonyRuling === "success") {
      if (isPartialResolution(state, scene, contradiction) && state.presentedEvidenceId) {
        return contradiction.partialSuccessLinesByEvidenceId?.[state.presentedEvidenceId] ?? [];
      }
      return contradiction.successFeedbackLines ?? [];
    }

    if (state.presentedEvidenceId) {
      return contradiction.failureFeedbackLinesByEvidenceId?.[state.presentedEvidenceId] ?? contradiction.failureFeedbackLines ?? [];
    }
  }

  return [];
}

function isPartialResolution(state: GameState, scene: TestimonyScene, contradiction: Contradiction): boolean {
  return state.contradictionResolutionsByEpisode[scene.episodeId]?.[contradiction.id] === "partial";
}

function enterInvestigationComplete(state: GameState, scene: InvestigationScene): GameState {
  return {
    ...state,
    appMode: "investigationComplete",
    currentEpisodeId: scene.episodeId,
    currentSceneId: scene.id,
    currentTransitionLinePosition: 0,
    inventoryReturnMode: undefined,
    lastFeedback: undefined,
    lastFeedbackLines: undefined
  };
}

function continueToCourt(state: GameState): GameState {
  const scene = getCurrentScene(state);
  if (scene?.type !== "investigation") return state;
  return enterScene(state, scene.nextSceneId);
}

function flattenFeedbackLines(lines: FeedbackLine[] | undefined): string | undefined {
  return lines?.map((line) => line.text).join(" ");
}

function failureFeedbackFor(
  contradiction: Contradiction,
  evidenceId: string
): { message: string; lines?: FeedbackLine[] } {
  const lines = contradiction.failureFeedbackLinesByEvidenceId?.[evidenceId] ?? contradiction.failureFeedbackLines;
  return {
    message: flattenFeedbackLines(lines) ?? "",
    lines
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "GO_TO_TITLE":
      return { ...state, appMode: "title", lastFeedback: undefined, lastFeedbackLines: undefined };

    case "GO_TO_EPISODE_SELECT":
      return { ...state, appMode: "episodeSelect", lastFeedback: undefined, lastFeedbackLines: undefined };

    case "CLEAR_FEEDBACK":
      return { ...state, lastFeedback: undefined, lastFeedbackLines: undefined };

    case "START_NEW_GAME":
      clearGameState();
      return createInitialState("episodeSelect");

    case "RESET_SAVE":
      clearGameState();
      return createInitialState("title");

    case "CONTINUE_GAME": {
      const scene = getCurrentScene(state);
      if (scene) return { ...state, appMode: sceneMode(scene), lastFeedback: undefined, lastFeedbackLines: undefined };
      return { ...state, appMode: "episodeSelect", lastFeedback: undefined, lastFeedbackLines: undefined };
    }

    case "START_EPISODE": {
      const episode = getEpisode(action.episodeId);
      if (!episode?.startSceneId || episode.status !== "available") {
        return { ...state, lastFeedback: "That episode is planned for a later build.", lastFeedbackLines: undefined };
      }

      if (state.currentEpisodeId === action.episodeId && state.currentSceneId) {
        return enterScene(state, state.currentSceneId);
      }

      return enterScene(
        {
          ...state,
          currentEpisodeId: action.episodeId,
          selectedEvidenceId: undefined,
          unlockedEvidenceIdsByEpisode: {
            ...state.unlockedEvidenceIdsByEpisode,
            [action.episodeId]: state.unlockedEvidenceIdsByEpisode[action.episodeId] ?? []
          },
          solvedContradictionIdsByEpisode: {
            ...state.solvedContradictionIdsByEpisode,
            [action.episodeId]: state.solvedContradictionIdsByEpisode[action.episodeId] ?? []
          },
          contradictionResolutionsByEpisode: {
            ...state.contradictionResolutionsByEpisode,
            [action.episodeId]: state.contradictionResolutionsByEpisode[action.episodeId] ?? {}
          },
          inspectedEvidenceIdsByEpisode: {
            ...state.inspectedEvidenceIdsByEpisode,
            [action.episodeId]: state.inspectedEvidenceIdsByEpisode[action.episodeId] ?? []
          },
          readSourceDocumentIdsByEpisode: {
            ...state.readSourceDocumentIdsByEpisode,
            [action.episodeId]: state.readSourceDocumentIdsByEpisode[action.episodeId] ?? []
          },
          authorityScoreByEpisode: {
            ...state.authorityScoreByEpisode,
            [action.episodeId]: state.authorityScoreByEpisode[action.episodeId] ?? initialScore
          },
          settlementByEpisode: {
            ...state.settlementByEpisode,
            [action.episodeId]: state.settlementByEpisode[action.episodeId] ?? {
              draft: {},
              submissions: 0,
              refused: false
            }
          }
        },
        episode.startSceneId
      );
    }

    case "ADVANCE_DIALOGUE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "dialogue") return state;
      if (state.currentDialoguePosition < scene.lines.length - 1) {
        const nextPosition = state.currentDialoguePosition + 1;
        const advancedState: GameState = {
          ...state,
          currentDialoguePosition: nextPosition,
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
        return grantDialogueLineEvidence(advancedState, scene, scene.lines[nextPosition]);
      }
      return enterScene(state, scene.nextSceneId);
    }

    case "GO_TO_SCENE":
      return enterScene(state, action.sceneId);

    case "COLLECT_HOTSPOT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "investigation") return state;
      const hotspot = scene.hotspots.find((item) => item.id === action.hotspotId);
      if (hotspot?.dialogueSceneId) {
        return enterScene(state, hotspot.dialogueSceneId);
      }
      if (!hotspot?.evidenceId) {
        return { ...state, lastFeedback: hotspot?.description, lastFeedbackLines: undefined };
      }

      const unlocked = unlockedEvidenceFor(state, scene.episodeId);
      if (unlocked.includes(hotspot.evidenceId)) {
        return {
          ...state,
          selectedEvidenceId: hotspot.evidenceId,
          lastFeedback: `${getEvidence(hotspot.evidenceId)?.title ?? "This evidence"} is already in the deck.`,
          lastFeedbackLines: undefined
        };
      }

      const newUnlocked = [...unlocked, hotspot.evidenceId];
      const completedInvestigation = scene.requiredEvidenceIds.every((evidenceId) => newUnlocked.includes(evidenceId));

      const updatedState: GameState = {
        ...state,
        selectedEvidenceId: hotspot.evidenceId,
        unlockedEvidenceIdsByEpisode: {
          ...state.unlockedEvidenceIdsByEpisode,
          [scene.episodeId]: newUnlocked
        },
        lastFeedback: completedInvestigation ? undefined : hotspot.collectFeedback,
        lastFeedbackLines: undefined
      };

      if (completedInvestigation) {
        return enterInvestigationComplete(updatedState, scene);
      }

      return updatedState;
    }

    case "ATTEMPT_COMPLETE_INVESTIGATION": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "investigation") return state;
      if (!allRequiredEvidenceCollected(state, scene)) {
        return { ...state, lastFeedback: scene.incompleteFeedback, lastFeedbackLines: undefined };
      }
      return enterInvestigationComplete(state, scene);
    }

    case "ADVANCE_INVESTIGATION_COMPLETE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "investigation") return state;
      const lineCount = scene.completeFeedbackLines?.length ?? 1;
      return {
        ...state,
        currentTransitionLinePosition: Math.min(state.currentTransitionLinePosition + 1, lineCount - 1),
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "OPEN_INVENTORY":
      return {
        ...state,
        appMode: "evidenceInventory",
        inventoryReturnMode: "scene",
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };

    case "OPEN_COURT_EVIDENCE":
      return {
        ...state,
        appMode: "evidenceInventory",
        inventoryReturnMode: "court",
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };

    case "CLOSE_INVENTORY": {
      const scene = getCurrentScene(state);
      return {
        ...state,
        appMode: sceneMode(scene),
        inventoryReturnMode: undefined,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "CONTINUE_TO_COURT":
      return continueToCourt(state);

    case "SELECT_EVIDENCE":
      return { ...state, selectedEvidenceId: action.evidenceId, lastFeedback: undefined, lastFeedbackLines: undefined };

    case "INSPECT_EVIDENCE": {
      const item = getEvidence(action.evidenceId);
      if (!item) return state;
      const inspected = state.inspectedEvidenceIdsByEpisode[item.episodeId] ?? [];
      return {
        ...state,
        selectedEvidenceId: action.evidenceId,
        inspectedEvidenceIdsByEpisode: {
          ...state.inspectedEvidenceIdsByEpisode,
          [item.episodeId]: uniquePush(inspected, action.evidenceId)
        }
      };
    }

    case "MARK_SOURCE_READ": {
      const currentEpisodeId = state.currentEpisodeId;
      if (!currentEpisodeId) return state;
      const sourceDocument = getSourceDocument(action.sourceDocumentId);
      if (sourceDocument?.episodeId !== currentEpisodeId) return state;
      const read = state.readSourceDocumentIdsByEpisode[currentEpisodeId] ?? [];
      const alreadyRead = read.includes(action.sourceDocumentId);
      const currentScore = scoreForEpisode(state, currentEpisodeId);

      return {
        ...state,
        readSourceDocumentIdsByEpisode: {
          ...state.readSourceDocumentIdsByEpisode,
          [currentEpisodeId]: uniquePush(read, action.sourceDocumentId)
        },
        authorityScoreByEpisode: {
          ...state.authorityScoreByEpisode,
          [currentEpisodeId]: alreadyRead
            ? currentScore
            : scoreWithDelta(currentScore, { sourceUse: 1 }, currentEpisodeId)
        },
        lastFeedback: "Source marked as read.",
        lastFeedbackLines: undefined
      };
    }

    case "SET_ACTIVE_STATEMENT": {
      const scene = getCurrentScene(state);
      if (scene?.type === "testimony") {
        // Statements unlock in order; later statements reveal earlier answers.
        const solved = solvedContradictionsFor(state, scene.episodeId);
        const targetIndex = scene.statements.findIndex((item) => item.id === action.statementId);
        const locked = scene.statements.slice(0, Math.max(0, targetIndex)).some((prior) => {
          const priorContradiction = scene.contradictions.find((item) => item.id === prior.contradictionId);
          return priorContradiction && !solved.includes(priorContradiction.id);
        });
        if (targetIndex === -1 || locked) return state;
      }
      return {
        ...state,
        activeTestimonyStatementId: action.statementId,
        selectedEvidenceId: undefined,
        testimonyPhase: "statement",
        testimonyExchangeLinePosition: 0,
        testimonyRuling: undefined,
        presentedEvidenceId: undefined,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "PRESS_STATEMENT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const statement =
        scene.statements.find((item) => item.id === state.activeTestimonyStatementId) ?? scene.statements[0];
      return {
        ...state,
        activeTestimonyStatementId: statement?.id,
        selectedEvidenceId: undefined,
        testimonyPhase: "press",
        testimonyExchangeLinePosition: 0,
        testimonyRuling: undefined,
        presentedEvidenceId: undefined,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "ADVANCE_TESTIMONY_EXCHANGE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const lines = testimonyLinesForState(scene, state);
      const lastIndex = Math.max(0, lines.length - 1);

      if (state.testimonyExchangeLinePosition < lastIndex) {
        return {
          ...state,
          testimonyExchangeLinePosition: state.testimonyExchangeLinePosition + 1,
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      if (state.testimonyPhase === "press") {
        const activeStatement = getActiveStatement(scene, state);
        if (!activeStatement?.contradictionId) {
          return {
            ...state,
            testimonyPhase: "statement",
            testimonyExchangeLinePosition: 0,
            lastFeedback: undefined,
            lastFeedbackLines: undefined
          };
        }
        return {
          ...state,
          testimonyPhase: "challenge",
          testimonyExchangeLinePosition: 0,
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      return state;
    }

    case "PRESENT_EVIDENCE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const activeContradiction = getActiveContradiction(scene, state.activeTestimonyStatementId);
      if (state.testimonyPhase !== "challenge") {
        return {
          ...state,
          lastFeedback: "Press the statement first, then choose evidence for the court.",
          lastFeedbackLines: undefined
        };
      }
      if (!state.selectedEvidenceId) {
        return { ...state, lastFeedback: uiFeedback.chooseEvidenceFirst, lastFeedbackLines: undefined };
      }

      const selectedEvidenceItem = getEvidence(state.selectedEvidenceId);
      const selectedSourceDocumentId = selectedEvidenceItem?.sourceDocumentId;
      const readSourceDocumentIds = state.readSourceDocumentIdsByEpisode[scene.episodeId] ?? [];
      if (selectedSourceDocumentId && !readSourceDocumentIds.includes(selectedSourceDocumentId)) {
        return { ...state, lastFeedback: uiFeedback.sourceMustBeRead, lastFeedbackLines: undefined };
      }

      if (!activeContradiction) {
        return { ...state, lastFeedback: uiFeedback.statementHasNoContradiction, lastFeedbackLines: undefined };
      }

      const solved = solvedContradictionsFor(state, scene.episodeId);
      if (solved.includes(activeContradiction.id)) {
        return { ...state, lastFeedback: uiFeedback.statementAlreadySolved, lastFeedbackLines: undefined };
      }

      const selectedEvidence = state.selectedEvidenceId;
      if (activeContradiction.acceptedEvidenceIds.includes(selectedEvidence)) {
        const newSolved = [...solved, activeContradiction.id];
        const currentScore = scoreForEpisode(state, scene.episodeId);

        return {
          ...state,
          solvedContradictionIdsByEpisode: {
            ...state.solvedContradictionIdsByEpisode,
            [scene.episodeId]: newSolved
          },
          contradictionResolutionsByEpisode: {
            ...state.contradictionResolutionsByEpisode,
            [scene.episodeId]: {
              ...(state.contradictionResolutionsByEpisode[scene.episodeId] ?? {}),
              [activeContradiction.id]: "full"
            }
          },
          authorityScoreByEpisode: {
            ...state.authorityScoreByEpisode,
            [scene.episodeId]: scoreWithDelta(currentScore, activeContradiction.scoreDelta, scene.episodeId)
          },
          selectedEvidenceId: undefined,
          testimonyPhase: "ruling",
          testimonyExchangeLinePosition: 0,
          testimonyRuling: "success",
          presentedEvidenceId: selectedEvidence,
          feedbackRecords: addFeedback(
            state,
            makeFeedbackRecord(
              scene.episodeId,
              flattenFeedbackLines(activeContradiction.successFeedbackLines) ?? "",
              "success",
              undefined,
              [selectedEvidence]
            )
          ),
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      if (activeContradiction.partialEvidenceIds?.includes(selectedEvidence)) {
        const newSolved = [...solved, activeContradiction.id];
        const currentScore = scoreForEpisode(state, scene.episodeId);
        const partialLines = activeContradiction.partialSuccessLinesByEvidenceId?.[selectedEvidence];

        return {
          ...state,
          solvedContradictionIdsByEpisode: {
            ...state.solvedContradictionIdsByEpisode,
            [scene.episodeId]: newSolved
          },
          contradictionResolutionsByEpisode: {
            ...state.contradictionResolutionsByEpisode,
            [scene.episodeId]: {
              ...(state.contradictionResolutionsByEpisode[scene.episodeId] ?? {}),
              [activeContradiction.id]: "partial"
            }
          },
          authorityScoreByEpisode: {
            ...state.authorityScoreByEpisode,
            [scene.episodeId]: scoreWithDelta(currentScore, activeContradiction.partialScoreDelta, scene.episodeId)
          },
          selectedEvidenceId: undefined,
          testimonyPhase: "ruling",
          testimonyExchangeLinePosition: 0,
          testimonyRuling: "success",
          presentedEvidenceId: selectedEvidence,
          feedbackRecords: addFeedback(
            state,
            makeFeedbackRecord(
              scene.episodeId,
              flattenFeedbackLines(partialLines) ?? "",
              "partial",
              undefined,
              [selectedEvidence]
            )
          ),
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      const failure = failureFeedbackFor(activeContradiction, selectedEvidence);
      const currentScore = scoreForEpisode(state, scene.episodeId);

      return {
        ...state,
        authorityScoreByEpisode: {
          ...state.authorityScoreByEpisode,
          [scene.episodeId]: scoreWithDelta(currentScore, activeContradiction.missPenalty, scene.episodeId)
        },
        testimonyPhase: "ruling",
        testimonyExchangeLinePosition: 0,
        testimonyRuling: "failure",
        presentedEvidenceId: selectedEvidence,
        feedbackRecords: addFeedback(
          state,
          makeFeedbackRecord(
            scene.episodeId,
            failure.message,
            "misconception",
            activeContradiction.misconception,
            [selectedEvidence]
          )
        ),
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "TRY_TESTIMONY_AGAIN":
      return {
        ...state,
        selectedEvidenceId: undefined,
        testimonyPhase: "challenge",
        testimonyExchangeLinePosition: 0,
        testimonyRuling: undefined,
        presentedEvidenceId: undefined,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };

    case "NEXT_TESTIMONY_STATEMENT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const solved = solvedContradictionsFor(state, scene.episodeId);
      const nextStatement = getNextUnsolvedStatement(scene, solved);
      return {
        ...state,
        activeTestimonyStatementId: nextStatement?.id ?? state.activeTestimonyStatementId,
        selectedEvidenceId: undefined,
        testimonyPhase: "statement",
        testimonyExchangeLinePosition: 0,
        testimonyRuling: undefined,
        presentedEvidenceId: undefined,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "COMPLETE_TESTIMONY": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      if (!allContradictionsSolved(state, scene)) {
        return {
          ...state,
          lastFeedback: "Resolve each contradiction before closing testimony.",
          lastFeedbackLines: undefined
        };
      }
      if (scene.nextSceneIdByPerformance) {
        const misses = state.feedbackRecords.filter(
          (record) => record.episodeId === scene.episodeId && record.kind === "misconception"
        ).length;
        const nextSceneId =
          misses <= scene.nextSceneIdByPerformance.maxMissesForStrong
            ? scene.nextSceneIdByPerformance.strong
            : scene.nextSceneIdByPerformance.weak;
        return enterScene(state, nextSceneId, scene.completeFeedback);
      }
      return enterScene(state, scene.nextSceneId, scene.completeFeedback);
    }

    case "SELECT_CLAUSE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "settlement" || !findSettlementClause(scene, action.issueId, action.clauseId)) return state;
      const current = settlementStateFor(state, scene.episodeId);
      return {
        ...state,
        settlementByEpisode: {
          ...state.settlementByEpisode,
          [scene.episodeId]: {
            ...current,
            draft: {
              ...current.draft,
              [action.issueId]: action.clauseId
            }
          }
        },
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "SUBMIT_SETTLEMENT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "settlement") return state;
      const current = settlementStateFor(state, scene.episodeId);
      const allIssuesFilled = scene.issues.every((issue) => Boolean(current.draft[issue.id]));
      if (!allIssuesFilled) {
        return { ...state, lastFeedback: "Complete all four clauses before submitting.", lastFeedbackLines: undefined };
      }

      const draftedClauses = draftedSettlementClauses(scene, current.draft);
      if (draftedClauses.length !== scene.issues.length) return state;

      const wrongClauses = draftedClauses.filter((clause) => clause.kind === "wrong");
      if (current.submissions === 0 && wrongClauses.length > 0) {
        const currentScore = scoreForEpisode(state, scene.episodeId);
        const refusalLines = [
          ...scene.refusalPreambleLines,
          ...wrongClauses.flatMap((clause) => clause.refusalLines ?? []),
          ...scene.reopeningLines
        ];
        const newRecords = wrongClauses.map((clause) =>
          makeFeedbackRecord(
            scene.episodeId,
            flattenFeedbackLines(clause.refusalLines) ?? clause.text,
            "misconception",
            clause.misconception
          )
        );

        return {
          ...state,
          settlementByEpisode: {
            ...state.settlementByEpisode,
            [scene.episodeId]: {
              ...current,
              submissions: 1,
              refused: true
            }
          },
          authorityScoreByEpisode: {
            ...state.authorityScoreByEpisode,
            [scene.episodeId]: scoreWithDelta(
              currentScore,
              { settlementQuality: -wrongClauses.length },
              scene.episodeId
            )
          },
          feedbackRecords: [...newRecords, ...state.feedbackRecords].slice(0, 24),
          settlementRefusalLines: refusalLines,
          settlementRefusalPosition: 0,
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      const currentScore = scoreForEpisode(state, scene.episodeId);
      const settlementQuality = draftedClauses.reduce((total, clause) => {
        if (clause.kind === "sound") return total + 3;
        if (clause.kind === "partial") return total + 2;
        return total;
      }, 0);
      const sealed = { ...current.draft };
      const endingSceneId = settlementEndingSceneId(scene, draftedClauses, current.refused);

      return enterScene(
        {
          ...state,
          settlementByEpisode: {
            ...state.settlementByEpisode,
            [scene.episodeId]: {
              ...current,
              submissions: current.submissions + 1,
              sealed
            }
          },
          authorityScoreByEpisode: {
            ...state.authorityScoreByEpisode,
            [scene.episodeId]: scoreWithDelta(currentScore, { settlementQuality }, scene.episodeId)
          },
          settlementRefusalLines: undefined,
          settlementRefusalPosition: 0
        },
        endingSceneId
      );
    }

    case "ADVANCE_SETTLEMENT_REFUSAL": {
      const lines = state.settlementRefusalLines ?? [];
      if (!lines.length) return state;
      const lastIndex = Math.max(0, lines.length - 1);
      if (state.settlementRefusalPosition < lastIndex) {
        return {
          ...state,
          settlementRefusalPosition: state.settlementRefusalPosition + 1,
          lastFeedback: undefined,
          lastFeedbackLines: undefined
        };
      }

      return {
        ...state,
        settlementRefusalLines: undefined,
        settlementRefusalPosition: 0,
        lastFeedback: undefined,
        lastFeedbackLines: undefined
      };
    }

    case "CONTINUE_REFLECTION": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "reflection") return state;
      return enterScene(state, scene.nextSceneId);
    }

    case "COMPLETE_EPISODE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "summary") return state;
      return {
        ...state,
        appMode: "episodeSelect",
        completedEpisodeIds: uniquePush(state.completedEpisodeIds, scene.episodeId),
        lastFeedback: `${scene.title} saved.`,
        lastFeedbackLines: undefined
      };
    }

    default:
      return state;
  }
}

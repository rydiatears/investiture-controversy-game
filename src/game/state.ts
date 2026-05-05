import { getEpisode } from "./episodes";
import { getEvidence } from "./evidence";
import { uiFeedback, makeFeedbackRecord } from "./feedback";
import { getScene } from "./scenes";
import type {
  AppMode,
  AuthorityScore,
  Contradiction,
  FeedbackRecord,
  GameState,
  InvestigationScene,
  Scene,
  TestimonyScene
} from "./types";

export const SAVE_VERSION = 1;
export const SAVE_KEY = "ring-staff-crown-save-v1";

export type GameAction =
  | { type: "GO_TO_TITLE" }
  | { type: "GO_TO_EPISODE_SELECT" }
  | { type: "START_NEW_GAME" }
  | { type: "CONTINUE_GAME" }
  | { type: "START_EPISODE"; episodeId: string }
  | { type: "RESET_SAVE" }
  | { type: "ADVANCE_DIALOGUE" }
  | { type: "COLLECT_HOTSPOT"; hotspotId: string }
  | { type: "ATTEMPT_COMPLETE_INVESTIGATION" }
  | { type: "OPEN_INVENTORY" }
  | { type: "CLOSE_INVENTORY" }
  | { type: "SELECT_EVIDENCE"; evidenceId: string }
  | { type: "INSPECT_EVIDENCE"; evidenceId: string }
  | { type: "MARK_SOURCE_READ"; sourceDocumentId: string }
  | { type: "SET_ACTIVE_STATEMENT"; statementId: string }
  | { type: "PRESS_STATEMENT" }
  | { type: "PRESENT_EVIDENCE" }
  | { type: "COMPLETE_TESTIMONY" }
  | { type: "CONTINUE_REFLECTION" }
  | { type: "COMPLETE_EPISODE" };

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
    completedEpisodeIds: [],
    inspectedEvidenceIdsByEpisode: {},
    readSourceDocumentIdsByEpisode: {},
    authorityScore: initialScore,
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
      lastFeedback: undefined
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

function scoreWithDelta(score: AuthorityScore, delta: Partial<AuthorityScore> = {}): AuthorityScore {
  return {
    historicalClarity: score.historicalClarity + (delta.historicalClarity ?? 0),
    nuance: score.nuance + (delta.nuance ?? 0),
    sourceUse: score.sourceUse + (delta.sourceUse ?? 0),
    settlementQuality: score.settlementQuality + (delta.settlementQuality ?? 0)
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

function enterScene(state: GameState, sceneId: string, feedback?: string): GameState {
  const scene = getScene(sceneId);
  if (!scene) return { ...state, appMode: "episodeSelect", lastFeedback: feedback };

  return {
    ...state,
    appMode: sceneMode(scene),
    currentEpisodeId: scene.episodeId,
    currentSceneId: scene.id,
    currentDialoguePosition: 0,
    activeTestimonyStatementId: scene.type === "testimony" ? scene.statements[0]?.id : undefined,
    lastFeedback: feedback
  };
}

function addFeedback(state: GameState, record: FeedbackRecord): FeedbackRecord[] {
  return [record, ...state.feedbackRecords].slice(0, 24);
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

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "GO_TO_TITLE":
      return { ...state, appMode: "title", lastFeedback: undefined };

    case "GO_TO_EPISODE_SELECT":
      return { ...state, appMode: "episodeSelect", lastFeedback: undefined };

    case "START_NEW_GAME":
      clearGameState();
      return createInitialState("episodeSelect");

    case "RESET_SAVE":
      clearGameState();
      return createInitialState("title");

    case "CONTINUE_GAME": {
      const scene = getCurrentScene(state);
      if (scene) return { ...state, appMode: sceneMode(scene), lastFeedback: undefined };
      return { ...state, appMode: "episodeSelect", lastFeedback: undefined };
    }

    case "START_EPISODE": {
      const episode = getEpisode(action.episodeId);
      if (!episode?.startSceneId || episode.status !== "available") {
        return { ...state, lastFeedback: "That episode is planned for a later build." };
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
          inspectedEvidenceIdsByEpisode: {
            ...state.inspectedEvidenceIdsByEpisode,
            [action.episodeId]: state.inspectedEvidenceIdsByEpisode[action.episodeId] ?? []
          },
          readSourceDocumentIdsByEpisode: {
            ...state.readSourceDocumentIdsByEpisode,
            [action.episodeId]: state.readSourceDocumentIdsByEpisode[action.episodeId] ?? []
          }
        },
        episode.startSceneId
      );
    }

    case "ADVANCE_DIALOGUE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "dialogue") return state;
      if (state.currentDialoguePosition < scene.lines.length - 1) {
        return {
          ...state,
          currentDialoguePosition: state.currentDialoguePosition + 1,
          lastFeedback: undefined
        };
      }
      return enterScene(state, scene.nextSceneId);
    }

    case "COLLECT_HOTSPOT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "investigation") return state;
      const hotspot = scene.hotspots.find((item) => item.id === action.hotspotId);
      if (!hotspot?.evidenceId) return { ...state, lastFeedback: hotspot?.description };

      const unlocked = unlockedEvidenceFor(state, scene.episodeId);
      if (unlocked.includes(hotspot.evidenceId)) {
        return {
          ...state,
          selectedEvidenceId: hotspot.evidenceId,
          lastFeedback: `${getEvidence(hotspot.evidenceId)?.title ?? "This evidence"} is already in the deck.`
        };
      }

      return {
        ...state,
        selectedEvidenceId: hotspot.evidenceId,
        unlockedEvidenceIdsByEpisode: {
          ...state.unlockedEvidenceIdsByEpisode,
          [scene.episodeId]: [...unlocked, hotspot.evidenceId]
        },
        lastFeedback: hotspot.collectFeedback
      };
    }

    case "ATTEMPT_COMPLETE_INVESTIGATION": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "investigation") return state;
      if (!allRequiredEvidenceCollected(state, scene)) {
        return { ...state, lastFeedback: scene.incompleteFeedback };
      }
      return enterScene(state, scene.nextSceneId, scene.completeFeedback);
    }

    case "OPEN_INVENTORY":
      return { ...state, appMode: "evidenceInventory", lastFeedback: undefined };

    case "CLOSE_INVENTORY": {
      const scene = getCurrentScene(state);
      return { ...state, appMode: sceneMode(scene), lastFeedback: undefined };
    }

    case "SELECT_EVIDENCE":
      return { ...state, selectedEvidenceId: action.evidenceId, lastFeedback: undefined };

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
      const read = state.readSourceDocumentIdsByEpisode[currentEpisodeId] ?? [];
      return {
        ...state,
        readSourceDocumentIdsByEpisode: {
          ...state.readSourceDocumentIdsByEpisode,
          [currentEpisodeId]: uniquePush(read, action.sourceDocumentId)
        },
        authorityScore: scoreWithDelta(state.authorityScore, { sourceUse: 1 }),
        lastFeedback: "Source marked as read."
      };
    }

    case "SET_ACTIVE_STATEMENT":
      return { ...state, activeTestimonyStatementId: action.statementId, lastFeedback: undefined };

    case "PRESS_STATEMENT": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const statement =
        scene.statements.find((item) => item.id === state.activeTestimonyStatementId) ?? scene.statements[0];
      return { ...state, activeTestimonyStatementId: statement?.id, lastFeedback: statement?.pressFeedback };
    }

    case "PRESENT_EVIDENCE": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      const activeContradiction = getActiveContradiction(scene, state.activeTestimonyStatementId);
      if (!state.selectedEvidenceId) return { ...state, lastFeedback: uiFeedback.chooseEvidenceFirst };
      if (!activeContradiction) return { ...state, lastFeedback: uiFeedback.statementHasNoContradiction };

      const solved = solvedContradictionsFor(state, scene.episodeId);
      if (solved.includes(activeContradiction.id)) {
        return { ...state, lastFeedback: uiFeedback.statementAlreadySolved };
      }

      const selectedEvidence = state.selectedEvidenceId;
      if (activeContradiction.acceptedEvidenceIds.includes(selectedEvidence)) {
        const newSolved = [...solved, activeContradiction.id];
        const nextUnsolved = scene.statements.find((statement) => {
          const contradiction = scene.contradictions.find((item) => item.id === statement.contradictionId);
          return contradiction && !newSolved.includes(contradiction.id);
        });

        return {
          ...state,
          solvedContradictionIdsByEpisode: {
            ...state.solvedContradictionIdsByEpisode,
            [scene.episodeId]: newSolved
          },
          authorityScore: scoreWithDelta(state.authorityScore, activeContradiction.scoreDelta),
          activeTestimonyStatementId: nextUnsolved?.id ?? state.activeTestimonyStatementId,
          feedbackRecords: addFeedback(
            state,
            makeFeedbackRecord(
              scene.episodeId,
              activeContradiction.successFeedback,
              "success",
              undefined,
              [selectedEvidence]
            )
          ),
          lastFeedback: activeContradiction.successFeedback
        };
      }

      return {
        ...state,
        feedbackRecords: addFeedback(
          state,
          makeFeedbackRecord(
            scene.episodeId,
            activeContradiction.failureFeedback,
            "misconception",
            activeContradiction.misconception,
            [selectedEvidence]
          )
        ),
        lastFeedback: activeContradiction.failureFeedback
      };
    }

    case "COMPLETE_TESTIMONY": {
      const scene = getCurrentScene(state);
      if (scene?.type !== "testimony") return state;
      if (!allContradictionsSolved(state, scene)) {
        return { ...state, lastFeedback: "Resolve each contradiction before closing testimony." };
      }
      return enterScene(state, scene.nextSceneId, scene.completeFeedback);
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
        lastFeedback: `${scene.title} saved.`
      };
    }

    default:
      return state;
  }
}

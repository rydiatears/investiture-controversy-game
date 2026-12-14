import { useEffect, useMemo, useReducer, useRef } from "react";
import CourtHeader from "./components/CourtHeader";
import WormsCaseView from "./components/WormsCaseView";
import { wormsStage } from "./game/worms";
import { CartPuzzle, ReceiptChallenge, SealRecord } from "./components/AnselmCaseView";
import { deliverySolved, interruptionPending } from "./game/anselm";
import DialogueSceneView from "./components/DialogueSceneView";
import EpisodeSelect from "./components/EpisodeSelect";
import EvidenceDeck from "./components/EvidenceDeck";
import EvidenceInventory from "./components/EvidenceInventory";
import InvestigationCompleteSceneView from "./components/InvestigationCompleteSceneView";
import InvestigationSceneView from "./components/InvestigationSceneView";
import ReflectionSceneView from "./components/ReflectionSceneView";
import SettlementSceneView from "./components/SettlementSceneView";
import SummarySceneView from "./components/SummarySceneView";
import TestimonySceneView from "./components/TestimonySceneView";
import TitleScreen from "./components/TitleScreen";
import { getEpisode } from "./game/episodes";
import { getAuthorityScoreMaxima } from "./game/scoring";
import { getScene } from "./game/scenes";
import { gameReducer, loadGameState, saveGameState } from "./game/state";
import type { GameAction } from "./game/state";
import type { AuthorityScore, GameState, Scene } from "./game/types";

const emptyAuthorityScore: AuthorityScore = {
  historicalClarity: 0,
  nuance: 0,
  sourceUse: 0,
  settlementQuality: 0
};

// Top-level component (NOT nested in App): nesting it gave it a new
// identity every render, remounting the scene views and wiping their
// local state on every dispatch.
function SceneRouter({
  scene,
  state,
  dispatch
}: {
  scene: Scene | undefined;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}) {
  if (!scene) {
    return (
      <section className="empty-stage">
        <h1>Case file unavailable</h1>
        <button type="button" onClick={() => dispatch({ type: "GO_TO_EPISODE_SELECT" })}>
          Return to Episode Select
        </button>
      </section>
    );
  }

  switch (scene.type) {
    case "dialogue":
      return <DialogueSceneView scene={scene} state={state} dispatch={dispatch} />;
    case "investigation":
      return <InvestigationSceneView scene={scene} state={state} dispatch={dispatch} />;
    case "testimony":
      return <TestimonySceneView scene={scene} state={state} dispatch={dispatch} />;
    case "settlement":
      return <SettlementSceneView scene={scene} state={state} dispatch={dispatch} />;
    case "reflection":
      return <ReflectionSceneView scene={scene} dispatch={dispatch} />;
    case "summary":
      return <SummarySceneView scene={scene} state={state} dispatch={dispatch} />;
    default:
      return null;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadGameState);
  const currentScene = getScene(state.currentSceneId);
  const currentEpisode = getEpisode(state.currentEpisodeId);
  const puzzle = state.currentEpisodeId === "episode-1" && state.appMode === "investigationComplete" && !deliverySolved(state.anselm);
  const receipt = state.appMode === "testimony" && interruptionPending(state);
  const seal = state.appMode === "dialogue" && state.currentEpisodeId === "episode-1" && state.anselm.seal;
  const worms = wormsStage(state);
  const wormsTitle = worms === "chronology" ? "The Order of Events" :
    worms === "judgment" || worms === "entered" ? "The Royal Petition" : worms ? "The King’s Own Words" : undefined;
  const focusedStage = state.appMode === "investigationComplete" || state.appMode === "evidenceInventory" || receipt || !!seal || !!worms;
  const courtTransitionActive =
    state.appMode === "investigationComplete" ||
    (state.appMode === "evidenceInventory" && state.inventoryReturnMode === "court");
  const currentAuthorityScore = state.currentEpisodeId
    ? state.authorityScoreByEpisode[state.currentEpisodeId] ?? emptyAuthorityScore
    : undefined;
  const currentAuthorityScoreMaxima = getAuthorityScoreMaxima(state.currentEpisodeId);

  useEffect(() => {
    saveGameState(state);
  }, [state]);

  // On narrow screens the player is often scrolled deep into a long scene
  // when it changes. Bring the new scene's top back into view, but leave the
  // page alone when the stage top is already on screen (desktop). Returning
  // from the inventory to testimony goes back to the Present button instead.
  const stageRef = useRef<HTMLElement>(null);
  const previousAppModeRef = useRef(state.appMode);
  useEffect(() => {
    const returningToTestimony =
      previousAppModeRef.current === "evidenceInventory" && state.appMode === "testimony";
    previousAppModeRef.current = state.appMode;
    if (returningToTestimony) {
      const actions = stageRef.current?.querySelector(".testimony-actions");
      const rect = actions?.getBoundingClientRect();
      if (actions && rect && (rect.top < 0 || rect.bottom > window.innerHeight)) {
        actions.scrollIntoView({ block: "center" });
      }
      return;
    }
    const stage = stageRef.current;
    if (stage && stage.getBoundingClientRect().top < 0) {
      stage.scrollIntoView({ block: "start" });
    }
  }, [state.currentSceneId, state.appMode, puzzle, receipt, seal, worms]);

  const hasProgress = useMemo(
    () => Boolean(state.currentEpisodeId && state.currentSceneId) || state.completedEpisodeIds.length > 0,
    [state.completedEpisodeIds.length, state.currentEpisodeId, state.currentSceneId]
  );

  if (state.appMode === "title") {
    return <TitleScreen state={state} hasProgress={hasProgress} dispatch={dispatch} />;
  }

  if (state.appMode === "episodeSelect") {
    return <EpisodeSelect state={state} dispatch={dispatch} />;
  }

  return (
    <main className="app-shell">
      <CourtHeader
        episode={currentEpisode}
        scene={currentScene}
        sceneTitle={wormsTitle ?? (puzzle ? "The Mill Accounts" : receipt ? "Anselm’s Challenge" : seal ? "The Court’s Findings" : courtTransitionActive ? "Court Transition" : undefined)}
        score={currentAuthorityScore}
        scoreMaxima={currentAuthorityScoreMaxima}
        onTitle={() => dispatch({ type: "GO_TO_TITLE" })}
        onEpisodeSelect={() => dispatch({ type: "GO_TO_EPISODE_SELECT" })}
        onReset={() => dispatch({ type: "RESET_SAVE" })}
      />
      <div className={`play-layout ${focusedStage ? "focused-layout" : ""}`}>
        {focusedStage ? null : <EvidenceDeck state={state} dispatch={dispatch} />}
        <section className="stage-shell" aria-live="polite" ref={stageRef}>
          {worms ? (
            <WormsCaseView state={state} dispatch={dispatch} />
          ) : puzzle ? (
            <CartPuzzle state={state} dispatch={dispatch} />
          ) : receipt ? (
            <ReceiptChallenge state={state} dispatch={dispatch} />
          ) : seal ? (
            <SealRecord state={state} dispatch={dispatch} />
          ) : state.appMode === "evidenceInventory" ? (
            <EvidenceInventory state={state} dispatch={dispatch} />
          ) : state.appMode === "investigationComplete" && currentScene?.type === "investigation" ? (
            <InvestigationCompleteSceneView scene={currentScene} state={state} dispatch={dispatch} />
          ) : (
            <SceneRouter scene={currentScene} state={state} dispatch={dispatch} />
          )}
        </section>
      </div>
    </main>
  );
}

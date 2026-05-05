import { useEffect, useMemo, useState } from "react";
import CourtHeader from "./components/CourtHeader";
import DialogueBox from "./components/DialogueBox";
import EvidencePanel from "./components/EvidencePanel";
import TestimonyView from "./components/TestimonyView";
import ChoicePanel from "./components/ChoicePanel";
import ReflectionCard from "./components/ReflectionCard";
import { evidenceDeck } from "./game/evidence";
import { scenes } from "./game/scenes";
import { addScores, initialGameState, loadGame, saveGame } from "./game/engine";
import type { GameState, TestimonyStatement } from "./game/types";

export default function App() {
  const [state, setState] = useState<GameState>(() => loadGame() ?? initialGameState);
  const [dialogueLineIndex, setDialogueLineIndex] = useState(0);
  const currentScene = scenes[state.sceneIndex] ?? scenes[0];

  useEffect(() => {
    saveGame(state);
  }, [state]);

  const unlockedEvidence = useMemo(
    () => evidenceDeck.filter((item) => state.unlockedEvidenceIds.includes(item.id)),
    [state.unlockedEvidenceIds]
  );

  function goToNextScene() {
    setDialogueLineIndex(0);
    setState((current) => ({
      ...current,
      sceneIndex: current.sceneIndex + 1 >= scenes.length ? 0 : current.sceneIndex + 1
    }));
  }

  function handleDialogueNext() {
    if (currentScene.mode !== "dialogue") return;
    if (dialogueLineIndex < currentScene.lines.length - 1) {
      setDialogueLineIndex((index) => index + 1);
    } else {
      goToNextScene();
    }
  }

  function handleCorrectStatement(statement: TestimonyStatement) {
    if (state.solvedStatementIds.includes(statement.id)) return;
    setState((current) => ({
      ...current,
      solvedStatementIds: [...current.solvedStatementIds, statement.id],
      score: addScores(current.score, statement.contradiction?.scoreDelta)
    }));
  }

  function resetGame() {
    localStorage.removeItem("investiture-court-save");
    setDialogueLineIndex(0);
    setState(initialGameState);
  }

  return (
    <main className="app-shell">
      <CourtHeader title={currentScene.title} score={state.score} onReset={resetGame} />
      <div className="main-grid">
        <EvidencePanel
          evidence={unlockedEvidence}
          selectedEvidenceId={state.selectedEvidenceId}
          onSelect={(selectedEvidenceId) => setState((current) => ({ ...current, selectedEvidenceId }))}
        />
        <section className="scene-stage">
          {currentScene.mode === "dialogue" ? (
            <DialogueBox
              line={currentScene.lines[dialogueLineIndex]}
              onNext={handleDialogueNext}
              isLastLine={dialogueLineIndex === currentScene.lines.length - 1}
            />
          ) : null}

          {currentScene.mode === "testimony" ? (
            <TestimonyView
              witnessId={currentScene.witnessId}
              testimony={currentScene.testimony}
              selectedEvidenceId={state.selectedEvidenceId}
              solvedStatementIds={state.solvedStatementIds}
              onCorrect={handleCorrectStatement}
              onFinish={goToNextScene}
            />
          ) : null}

          {currentScene.mode === "settlement" ? (
            <ChoicePanel
              clauses={currentScene.clauses}
              onEvaluated={(settlementQuality) =>
                setState((current) => ({
                  ...current,
                  score: addScores(current.score, { settlementQuality })
                }))
              }
              onContinue={goToNextScene}
            />
          ) : null}

          {currentScene.mode === "reflection" ? (
            <ReflectionCard
              title={currentScene.title}
              summary={currentScene.summary}
              onContinue={goToNextScene}
              isFinal={state.sceneIndex === scenes.length - 1}
            />
          ) : null}
        </section>
      </div>
    </main>
  );
}

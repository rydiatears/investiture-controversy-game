import CharacterSprite from "./CharacterSprite";
import { decorativeAssets, getBackgroundAsset } from "../game/assets";
import { getCharacter } from "../game/characters";
import { getEvidence } from "../game/evidence";
import type { GameAction } from "../game/state";
import type { GameState, TestimonyScene } from "../game/types";

type Props = {
  scene: TestimonyScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function TestimonySceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const witness = getCharacter(scene.witnessId);
  const active =
    scene.statements.find((statement) => statement.id === state.activeTestimonyStatementId) ?? scene.statements[0];
  const solved = state.solvedContradictionIdsByEpisode[scene.episodeId] ?? [];
  const allSolved = scene.contradictions.every((contradiction) => solved.includes(contradiction.id));
  const selectedEvidenceId = state.selectedEvidenceId;
  const selectedEvidence = selectedEvidenceId ? getEvidence(selectedEvidenceId) : undefined;

  return (
    <section className="scene-frame testimony-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <div className="testimony-character" aria-hidden="true">
        <CharacterSprite
          characterId={scene.witnessId}
          frameId={allSolved ? "humbled" : solved.length > 0 ? "defensive" : "neutral"}
        />
      </div>

      <article className="testimony-panel">
        <div className="testimony-header">
          <div>
            <p className="eyebrow">Witness Testimony</p>
            <h1>{witness.displayName}</h1>
          </div>
          <img src={decorativeAssets.markerContradiction} alt="" aria-hidden="true" />
        </div>
        <p className="testimony-prompt">{scene.openingPrompt}</p>
        <blockquote>{active?.text}</blockquote>

        <div className="statement-strip" aria-label="Testimony statements">
          {scene.statements.map((statement, index) => {
            const contradiction = scene.contradictions.find((item) => item.id === statement.contradictionId);
            const isSolved = Boolean(contradiction && solved.includes(contradiction.id));
            return (
              <button
                type="button"
                key={statement.id}
                className={statement.id === active?.id ? "statement-tab active" : "statement-tab"}
                onClick={() => dispatch({ type: "SET_ACTIVE_STATEMENT", statementId: statement.id })}
              >
                <span>{index + 1}</span>
                {isSolved ? "Resolved" : "Statement"}
              </button>
            );
          })}
        </div>

        <div className="testimony-actions">
          <button type="button" onClick={() => dispatch({ type: "PRESS_STATEMENT" })}>
            Press
          </button>
          <button type="button" onClick={() => dispatch({ type: "PRESENT_EVIDENCE" })}>
            Present Evidence
          </button>
          {allSolved ? (
            <button type="button" onClick={() => dispatch({ type: "COMPLETE_TESTIMONY" })}>
              Finish Cross-Examination
            </button>
          ) : null}
        </div>

        <div className="selected-evidence-note">
          <strong>Selected Evidence:</strong> {selectedEvidence?.title ?? "None"}
        </div>
        {state.lastFeedback ? <p className="scene-feedback">{state.lastFeedback}</p> : null}
      </article>
    </section>
  );
}

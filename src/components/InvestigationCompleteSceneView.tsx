import CharacterSprite from "./CharacterSprite";
import { getBackgroundAsset } from "../game/assets";
import { getCharacter } from "../game/characters";
import { getScene } from "../game/scenes";
import type { GameAction } from "../game/state";
import type { FeedbackLine, InvestigationScene } from "../game/types";

type Props = {
  scene: InvestigationScene;
  state: {
    currentTransitionLinePosition: number;
  };
  dispatch: React.Dispatch<GameAction>;
};

const fallbackLine: FeedbackLine = {
  id: "investigation-complete-fallback",
  speakerId: "judge_historia",
  text: "The evidence record is complete. The court will now hear testimony."
};

export default function InvestigationCompleteSceneView({ scene, state, dispatch }: Props) {
  const nextScene = getScene(scene.nextSceneId);
  const backgroundId = nextScene && "backgroundId" in nextScene ? nextScene.backgroundId : scene.backgroundId;
  const background = getBackgroundAsset(backgroundId);
  const lines = scene.completeFeedbackLines?.length ? scene.completeFeedbackLines : [fallbackLine];
  const lineIndex = Math.min(state.currentTransitionLinePosition, lines.length - 1);
  const activeLine = lines[lineIndex];
  const speaker = getCharacter(activeLine.speakerId);
  const isLastLine = lineIndex >= lines.length - 1;
  const frameId = activeLine.frameId ?? speaker.defaultFrameId;

  return (
    <section
      className="scene-frame investigation-complete-scene"
      style={{ backgroundImage: `url(${background.path})` }}
      aria-live="polite"
    >
      <div className="transition-character" key={`${activeLine.id}-character`}>
        <CharacterSprite characterId={activeLine.speakerId} frameId={frameId} />
      </div>

      <article className="transition-panel" key={`${activeLine.id}-panel`}>
        <p className="eyebrow">Court Transition</p>
        <h1>{speaker.displayName}</h1>
        <p>{activeLine.text}</p>
        <div className="transition-actions">
          {isLastLine ? (
            <>
              <button type="button" className="ghost-button" onClick={() => dispatch({ type: "OPEN_COURT_EVIDENCE" })}>
                Open Evidence Deck
              </button>
              <button type="button" onClick={() => dispatch({ type: "CONTINUE_TO_COURT" })}>
                Continue to Court
              </button>
            </>
          ) : (
            <button type="button" onClick={() => dispatch({ type: "ADVANCE_INVESTIGATION_COMPLETE" })}>
              Continue
            </button>
          )}
        </div>
      </article>
    </section>
  );
}

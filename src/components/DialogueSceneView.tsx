import CharacterSprite from "./CharacterSprite";
import { getBackgroundAsset } from "../game/assets";
import { getCharacter } from "../game/characters";
import { getScene } from "../game/scenes";
import { partialJudgment } from "../game/worms";
import type { GameAction } from "../game/state";
import type { DialogueScene, GameState } from "../game/types";

type Props = {
  scene: DialogueScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function DialogueSceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const line = scene.lines[state.currentDialoguePosition] ?? scene.lines[0];
  const speaker = getCharacter(line.speakerId);
  const judgment = scene.nextSceneId === "ep2-reflection" && state.currentDialoguePosition === 0
    ? partialJudgment(state) : undefined;
  const isLast = state.currentDialoguePosition >= scene.lines.length - 1;
  const nextScene = getScene(scene.nextSceneId);
  const advanceLabel = isLast && scene.id === "ep1-agnes-bridge" ? "Return to the chapel" :
    isLast && nextScene?.type === "investigation" ? "Enter Investigation" :
    isLast && scene.nextSceneId === "ep1-reflection" ? "Review the findings" :
    isLast && scene.nextSceneId === "ep2-reflection" ? "Review the royal petition" : "Continue";
  const activePlacement = scene.characterPlacements.find((placement) => placement.characterId === line.speakerId);

  return (
    <section className="scene-frame dialogue-scene" data-scene={scene.id} style={{ backgroundImage: `url(${background.path})` }}>
      <div className="character-layer" aria-hidden="true">
        {scene.focusSpeakerOnly ? (
          <CharacterSprite
            characterId={line.speakerId}
            position="center"
            frameId={line.frameId ?? activePlacement?.frameId ?? speaker.defaultFrameId}
          />
        ) : (
          scene.characterPlacements.map((placement) => (
            <CharacterSprite
              key={placement.characterId}
              characterId={placement.characterId}
              position={placement.position}
              frameId={placement.characterId === line.speakerId ? line.frameId ?? placement.frameId : placement.frameId}
            />
          ))
        )}
      </div>
      <article className="dialogue-panel">
        <div className="speaker-name">{speaker.displayName}</div>
        <p>{judgment ?? line.text}</p>
        {isLast && scene.finalChoices ? (
          <div className="dialogue-choices">
            {scene.finalChoices.map(choice => (
              <button key={choice.targetSceneId} type="button"
                onClick={() => dispatch({ type: "GO_TO_SCENE", sceneId: choice.targetSceneId })}>
                {choice.label}
              </button>
            ))}
          </div>
        ) : <button type="button" onClick={() => dispatch({ type: "ADVANCE_DIALOGUE" })}>
          {advanceLabel}
        </button>}
      </article>
    </section>
  );
}

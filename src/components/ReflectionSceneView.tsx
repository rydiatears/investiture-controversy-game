import { decorativeAssets, getBackgroundAsset } from "../game/assets";
import type { GameAction } from "../game/state";
import type { ReflectionScene } from "../game/types";

type Props = {
  scene: ReflectionScene;
  dispatch: React.Dispatch<GameAction>;
};

export default function ReflectionSceneView({ scene, dispatch }: Props) {
  const background = getBackgroundAsset("courtMemory");

  return (
    <section className="scene-frame reflection-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <article className="reflection-card">
        <img src={decorativeAssets.markerImportant} alt="" aria-hidden="true" />
        <p className="eyebrow">Reflection</p>
        <h1>{scene.title}</h1>
        <p>{scene.body}</p>
        <ul>
          {scene.keyTakeaways.map((takeaway) => (
            <li key={takeaway}>{takeaway}</li>
          ))}
        </ul>
        <button type="button" onClick={() => dispatch({ type: "CONTINUE_REFLECTION" })}>
          Continue
        </button>
      </article>
    </section>
  );
}

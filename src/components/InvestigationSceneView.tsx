import CharacterSprite from "./CharacterSprite";
import FeedbackExchange from "./FeedbackExchange";
import { getBackgroundAsset } from "../game/assets";
import { getEvidence } from "../game/evidence";
import type { GameAction } from "../game/state";
import type { GameState, InvestigationScene } from "../game/types";

type Props = {
  scene: InvestigationScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function InvestigationSceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const unlocked = state.unlockedEvidenceIdsByEpisode[scene.episodeId] ?? [];
  const allCollected = scene.requiredEvidenceIds.every((evidenceId) => unlocked.includes(evidenceId));

  return (
    <section className="scene-frame investigation-scene">
      <img className="scene-background-image" src={background.path} alt="" aria-hidden="true" draggable={false} />
      <div className="investigation-topbar">
        <div>
          <p className="eyebrow">Investigation</p>
          <h1>{scene.title}</h1>
          <p>{scene.introduction}</p>
        </div>
        <button type="button" onClick={() => dispatch({ type: "ATTEMPT_COMPLETE_INVESTIGATION" })}>
          {allCollected ? "Enter Testimony" : "Call Court"}
        </button>
      </div>

      {scene.hotspots
        .filter((hotspot) => hotspot.characterId)
        .map((hotspot) => (
          <div
            key={`npc-${hotspot.id}`}
            className="investigation-npc"
            aria-hidden="true"
            style={{
              left: `${hotspot.rect.xPct}%`,
              top: `${hotspot.rect.yPct}%`,
              width: `${hotspot.rect.widthPct}%`,
              height: `${hotspot.rect.heightPct}%`
            }}
          >
            <CharacterSprite characterId={hotspot.characterId as string} />
          </div>
        ))}

      <div className="hotspot-layer">
        {scene.hotspots.map((hotspot) => {
          const evidence = hotspot.evidenceId ? getEvidence(hotspot.evidenceId) : undefined;
          const collected = Boolean(hotspot.evidenceId && unlocked.includes(hotspot.evidenceId));
          const label = evidence?.title ?? hotspot.label;
          const description = evidence?.shortDescription ?? hotspot.description;

          return (
            <button
              type="button"
              key={hotspot.id}
              className={`hotspot ${collected ? "collected" : ""}`}
              style={{
                left: `${hotspot.rect.xPct}%`,
                top: `${hotspot.rect.yPct}%`,
                width: `${hotspot.rect.widthPct}%`,
                height: `${hotspot.rect.heightPct}%`
              }}
              aria-label={`${hotspot.label}. ${hotspot.description}`}
              onClick={() => dispatch({ type: "COLLECT_HOTSPOT", hotspotId: hotspot.id })}
            >
              <span>
                <strong>{collected ? `Collected: ${label}` : label}</strong>
                <small>{description}</small>
              </span>
            </button>
          );
        })}
      </div>

      {scene.exits?.length ? (
        <div className="investigation-exits" aria-label="Investigation movement">
          {scene.exits.map((exit) => (
            <button
              type="button"
              key={exit.id}
              className={`investigation-exit ${exit.position}`}
              onClick={() => dispatch({ type: "GO_TO_SCENE", sceneId: exit.targetSceneId })}
            >
              {exit.label}
            </button>
          ))}
        </div>
      ) : null}

      {state.lastFeedback || state.lastFeedbackLines?.length ? (
        <div className="scene-feedback-dock">
          <button
            type="button"
            className="feedback-dismiss"
            aria-label="Dismiss note"
            onClick={() => dispatch({ type: "CLEAR_FEEDBACK" })}
          >
            ✕
          </button>
          <FeedbackExchange message={state.lastFeedback} lines={state.lastFeedbackLines} />
        </div>
      ) : null}
    </section>
  );
}

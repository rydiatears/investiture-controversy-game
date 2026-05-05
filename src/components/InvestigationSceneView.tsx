import { getBackgroundAsset, getEvidenceAsset } from "../game/assets";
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
    <section className="scene-frame investigation-scene" style={{ backgroundImage: `url(${background.path})` }}>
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

      <div className="hotspot-layer">
        {scene.hotspots.map((hotspot) => {
          const evidence = hotspot.evidenceId ? getEvidence(hotspot.evidenceId) : undefined;
          const asset = evidence ? getEvidenceAsset(evidence.assetId) : undefined;
          const collected = Boolean(hotspot.evidenceId && unlocked.includes(hotspot.evidenceId));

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
              {asset?.pickupPath ? <img src={asset.pickupPath} alt="" aria-hidden="true" /> : null}
              <span>{collected ? "Collected" : hotspot.label}</span>
            </button>
          );
        })}
      </div>

      {state.lastFeedback ? <p className="scene-feedback">{state.lastFeedback}</p> : null}
    </section>
  );
}

import { useLayoutEffect, useRef, useState } from "react";
import CharacterSprite from "./CharacterSprite";
import FeedbackExchange from "./FeedbackExchange";
import { getBackgroundAsset, getCharacterSpriteAsset } from "../game/assets";
import { getEvidence } from "../game/evidence";
import type { GameAction } from "../game/state";
import type { GameState, InvestigationScene } from "../game/types";

type Props = {
  scene: InvestigationScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

type Rect = { xPct: number; yPct: number; widthPct: number; heightPct: number };

// The background fills the frame with object-fit: cover, so frame
// percentages drift against the painting as the frame's aspect changes.
// Chunky hotspot rects tolerate that; precisely placed characters do not.
// Hotspots explicitly using painting coordinates, plus every hotspot with
// an occluderRect, are converted to frame percentages from the live cover fit.
type CoverFit = { scale: number; offX: number; offY: number; cw: number; ch: number; nw: number; nh: number };

const toFrameRect = (rect: Rect, fit: CoverFit): Rect => ({
  xPct: (((rect.xPct / 100) * fit.nw * fit.scale - fit.offX) / fit.cw) * 100,
  yPct: (((rect.yPct / 100) * fit.nh * fit.scale - fit.offY) / fit.ch) * 100,
  widthPct: (((rect.widthPct / 100) * fit.nw * fit.scale) / fit.cw) * 100,
  heightPct: (((rect.heightPct / 100) * fit.nh * fit.scale) / fit.ch) * 100
});

export default function InvestigationSceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const unlocked = state.unlockedEvidenceIdsByEpisode[scene.episodeId] ?? [];
  const allCollected = scene.requiredEvidenceIds.every((evidenceId) => unlocked.includes(evidenceId));

  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [coverFit, setCoverFit] = useState<CoverFit | null>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    const measure = () => {
      const cw = frame.clientWidth;
      const ch = frame.clientHeight;
      const nw = image.naturalWidth;
      const nh = image.naturalHeight;
      if (!cw || !ch || !nw || !nh) return;
      const scale = Math.max(cw / nw, ch / nh);
      const [positionX = "50%", positionY = "50%"] = getComputedStyle(image).objectPosition.split(/\s+/);
      const parsePosition = (value: string) => {
        const parsed = Number.parseFloat(value);
        return Number.isFinite(parsed) ? parsed / 100 : 0.5;
      };
      setCoverFit({
        scale,
        offX: (nw * scale - cw) * parsePosition(positionX),
        offY: (nh * scale - ch) * parsePosition(positionY),
        cw,
        ch,
        nw,
        nh
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    image.addEventListener("load", measure);
    return () => {
      observer.disconnect();
      image.removeEventListener("load", measure);
    };
  }, [background.path]);

  const usesPaintingCoordinates = (hotspot: InvestigationScene["hotspots"][number]) =>
    hotspot.rectCoordinateSpace === "painting" || Boolean(hotspot.occluderRect);

  const hotspotFrameRect = (hotspot: InvestigationScene["hotspots"][number]): Rect =>
    usesPaintingCoordinates(hotspot) && coverFit ? toFrameRect(hotspot.rect, coverFit) : hotspot.rect;

  return (
    <section className="scene-frame investigation-scene" data-background-id={background.id}>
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

      <div ref={frameRef} className="investigation-picture">
        <img
          ref={imageRef}
          className="scene-background-image"
          src={background.path}
          alt=""
          aria-hidden="true"
          draggable={false}
        />

        {scene.hotspots
          .filter((hotspot) => hotspot.characterId && (!usesPaintingCoordinates(hotspot) || coverFit))
          .map((hotspot) => {
            const rect = hotspotFrameRect(hotspot);
            const sprite = getCharacterSpriteAsset(hotspot.characterId as string);
            // Frame-space NPC rects use the h = w × 16/9 authoring rule, but
            // the stage frame is usually NOT 16:9 (its width is capped), so a
            // percentage height stretches the sprite by whatever the frame's
            // aspect differs from 16:9. Anchor the rect's bottom edge and let
            // the visual height follow the sprite cell's true aspect instead.
            // Painting-space rects (occluder hotspots) are already pixel-square
            // after conversion and keep their exact box.
            const style = usesPaintingCoordinates(hotspot)
              ? {
                  left: `${rect.xPct}%`,
                  top: `${rect.yPct}%`,
                  width: `${rect.widthPct}%`,
                  height: `${rect.heightPct}%`
                }
              : {
                  left: `${rect.xPct}%`,
                  bottom: `${100 - rect.yPct - rect.heightPct}%`,
                  width: `${rect.widthPct}%`,
                  aspectRatio: `${sprite?.frameWidth ?? 1} / ${sprite?.frameHeight ?? 1}`
                };
            return (
              <div
                key={`npc-${hotspot.id}`}
                className={`investigation-npc ${usesPaintingCoordinates(hotspot) ? "painting-space" : "frame-space"}`}
                aria-hidden="true"
                style={style}
              >
                <CharacterSprite characterId={hotspot.characterId as string} />
              </div>
            );
          })}

        {coverFit
          ? scene.hotspots
              .filter((hotspot) => hotspot.occluderRect)
              .map((hotspot) => {
                const clip = toFrameRect(hotspot.occluderRect as Rect, coverFit);
                return (
                  <div
                    key={`occluder-${hotspot.id}`}
                    className="npc-occluder"
                    aria-hidden="true"
                    style={{
                      clipPath: `inset(${clip.yPct}% ${100 - clip.xPct - clip.widthPct}% ${
                        100 - clip.yPct - clip.heightPct
                      }% ${clip.xPct}%)`
                    }}
                  >
                    <img className="scene-background-image" src={background.path} alt="" draggable={false} />
                  </div>
                );
              })
          : null}

        <div className="hotspot-layer">
          {scene.hotspots.map((hotspot) => {
            const evidence = hotspot.evidenceId ? getEvidence(hotspot.evidenceId) : undefined;
            const collected = Boolean(hotspot.evidenceId && unlocked.includes(hotspot.evidenceId));
            const label = evidence?.title ?? hotspot.label;
            const description = evidence?.shortDescription ?? hotspot.description;
            const rect = hotspotFrameRect(hotspot);

            return (
              <button
                type="button"
                key={hotspot.id}
                className={`hotspot ${collected ? "collected" : ""} ${
                  hotspot.characterId ? "character-hotspot" : ""
                } ${hotspot.characterId && !usesPaintingCoordinates(hotspot) ? "frame-space" : ""}`}
                style={{
                  left: `${rect.xPct}%`,
                  top: `${rect.yPct}%`,
                  width: `${rect.widthPct}%`,
                  height: `${rect.heightPct}%`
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
      </div>
    </section>
  );
}

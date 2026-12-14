import { useEffect, useLayoutEffect, useRef, useState } from "react";
import CharacterSprite from "./CharacterSprite";
import { DismissibleNote } from "./FeedbackExchange";
import { getBackgroundAsset } from "../game/assets";
import { getEvidence } from "../game/evidence";
import type { GameAction } from "../game/state";
import type { GameState, InvestigationScene } from "../game/types";

type Props = {
  scene: InvestigationScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

type Rect = { xPct: number; yPct: number; widthPct: number; heightPct: number };

// Every hotspot rect is authored in percentages of the background painting.
// The canvas shows the painting with object-fit: cover, so rects are
// converted to canvas percentages from the live cover fit and stay on their
// painted objects at every width. On phones the canvas takes the painting's
// own aspect inside a horizontal pan strip, so nothing is cropped at all.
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

  const panRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [coverFit, setCoverFit] = useState<CoverFit | null>(null);
  const centeredSceneIdRef = useRef<string | null>(null);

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

  // Measure the wrapped text when a tooltip opens. The visible part of a
  // phone's panning canvas can be much narrower than the painting itself.
  useLayoutEffect(() => {
    const pan = panRef.current;
    if (!pan || !coverFit) return;
    const placeTips = () => {
      const view = pan.getBoundingClientRect();
      const gap = 8;
      const bottom = view.top + pan.clientHeight - gap;
      pan.querySelectorAll<HTMLElement>(".hotspot:is(:hover, :focus-visible) > span").forEach(tip => {
        const button = tip.parentElement!;
        const target = button.getBoundingClientRect();
        const { width, height } = tip.getBoundingClientRect();
        const center = target.left + (target.width - width) / 2;
        const left = Math.max(view.left + gap, Math.min(center, view.right - width - gap));
        const above = target.top - gap - height;
        const top = above >= view.top + gap ? above : Math.min(target.bottom + gap, bottom - height);
        tip.style.left = `${left - target.left - button.clientLeft}px`;
        tip.style.top = `${top - target.top - button.clientTop}px`;
      });
    };
    const observer = new ResizeObserver(placeTips);
    observer.observe(pan);
    pan.querySelectorAll(".hotspot > span").forEach(tip => observer.observe(tip));
    pan.addEventListener("scroll", placeTips);
    return () => {
      observer.disconnect();
      pan.removeEventListener("scroll", placeTips);
    };
  }, [coverFit, scene.id]);

  // Below 1180px the note follows the painting and exits. If it lands below
  // the screen after a tap, bring it into view. (Above that it is hidden here
  // and shown in the deck, so its bottom edge measures zero.)
  const sceneRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const note = sceneRef.current?.querySelector(".scene-feedback-dock");
    if (note && note.getBoundingClientRect().bottom > window.innerHeight) {
      note.scrollIntoView({ block: "nearest" });
    }
  }, [state.lastFeedback, state.lastFeedbackLines]);

  // When the pan strip is scrollable (phones), open each room centered on
  // its first character, or on the middle of the painting if it has none.
  useLayoutEffect(() => {
    const pan = panRef.current;
    if (!pan || !coverFit || centeredSceneIdRef.current === scene.id) return;
    centeredSceneIdRef.current = scene.id;
    if (pan.scrollWidth <= pan.clientWidth) return;
    const person = scene.hotspots.find((hotspot) => hotspot.characterId);
    const focusPct = person ? person.rect.xPct + person.rect.widthPct / 2 : 50;
    pan.scrollLeft = (focusPct / 100) * pan.scrollWidth - pan.clientWidth / 2;
  }, [coverFit, scene.id, scene.hotspots]);

  return (
    <section ref={sceneRef} className="scene-frame investigation-scene" data-background-id={background.id}>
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

      <div ref={panRef} className="investigation-picture">
        <div ref={frameRef} className="investigation-canvas">
          <img
            ref={imageRef}
            className="scene-background-image"
            src={background.path}
            alt=""
            aria-hidden="true"
            draggable={false}
          />

          {coverFit
            ? scene.hotspots
                .filter((hotspot) => hotspot.characterId)
                .map((hotspot) => {
                  const rect = toFrameRect(hotspot.rect, coverFit);
                  // The archive uses the interview's desk mask and portrait placement.
                  // Its hotspot only covers the visible part of Canon.
                  const atDesk = hotspot.id === "ep2-hotspot-canon";
                  return (
                    <div
                      key={`npc-${hotspot.id}`}
                      className={atDesk ? "investigation-npc archive-desk" : "investigation-npc"}
                      aria-hidden="true"
                      style={atDesk ? undefined : {
                        left: `${rect.xPct}%`,
                        top: `${rect.yPct}%`,
                        width: `${rect.widthPct}%`,
                        height: `${rect.heightPct}%`
                      }}
                    >
                      <CharacterSprite characterId={hotspot.characterId as string} />
                    </div>
                  );
                })
            : null}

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

          {coverFit ? (
            <div className="hotspot-layer">
              {scene.hotspots.map((hotspot) => {
                const evidence = hotspot.evidenceId ? getEvidence(hotspot.evidenceId) : undefined;
                const collected = Boolean(hotspot.evidenceId && unlocked.includes(hotspot.evidenceId));
                const label = evidence?.title ?? hotspot.label;
                const description = evidence?.shortDescription ?? hotspot.description;
                const rect = toFrameRect(hotspot.rect, coverFit);

                return (
                  <button
                    type="button"
                    key={hotspot.id}
                    data-character={hotspot.characterId}
                    className={`hotspot ${collected ? "collected" : ""} ${hotspot.characterId ? "character-hotspot" : ""}`}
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
          ) : null}
        </div>
      </div>
      <p className="pan-hint">Swipe the picture sideways to search the whole room.</p>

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
        <DismissibleNote
          className="scene-feedback-dock"
          message={state.lastFeedback}
          lines={state.lastFeedbackLines}
          onDismiss={() => dispatch({ type: "CLEAR_FEEDBACK" })}
        />
      ) : null}
    </section>
  );
}

import { decorativeAssets, getBackgroundAsset } from "../game/assets";
import { gameTitle, titleScreenCopy } from "../game/uiText";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";

type Props = {
  state: GameState;
  hasProgress: boolean;
  dispatch: React.Dispatch<GameAction>;
};

export default function TitleScreen({ state, hasProgress, dispatch }: Props) {
  const background = getBackgroundAsset("courtMemory");

  return (
    <main className="title-screen" style={{ backgroundImage: `url(${background.path})` }}>
      <section className="title-copy">
        <p className="eyebrow">{titleScreenCopy.eyebrow}</p>
        <h1>{gameTitle}</h1>
        <p>{titleScreenCopy.summary}</p>
        <div className="title-actions">
          {hasProgress ? (
            <button type="button" onClick={() => dispatch({ type: "CONTINUE_GAME" })}>
              Continue Case
            </button>
          ) : null}
          <button type="button" onClick={() => dispatch({ type: "GO_TO_EPISODE_SELECT" })}>
            Episode Select
          </button>
          <button type="button" className="ghost-button" onClick={() => dispatch({ type: "START_NEW_GAME" })}>
            New Game
          </button>
        </div>
        {state.completedEpisodeIds.length > 0 ? (
          <p className="save-note">{state.completedEpisodeIds.length} episode saved in this browser.</p>
        ) : null}
      </section>
      <div className="title-cast" aria-hidden="true">
        <img src={decorativeAssets.castLineupOne} alt="" />
        <img src={decorativeAssets.castLineupTwo} alt="" />
      </div>
    </main>
  );
}

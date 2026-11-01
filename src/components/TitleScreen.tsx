import { type CSSProperties, useState } from "react";
import { decorativeAssets } from "../game/assets";
import { gameTitle, titleScreenCopy } from "../game/uiText";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";

type Props = {
  state: GameState;
  hasProgress: boolean;
  dispatch: React.Dispatch<GameAction>;
};

export default function TitleScreen({ state, hasProgress, dispatch }: Props) {
  const [castImage] = useState(() =>
    Math.random() < 0.5 ? decorativeAssets.castLineupOne : decorativeAssets.castLineupTwo
  );
  const startNewGame = () => {
    if (
      hasProgress &&
      !window.confirm(
        "Start a new game? This will permanently remove ALL saved progress from this browser, including completed episodes. Cancel to keep your case."
      )
    ) {
      return;
    }

    dispatch({ type: "START_NEW_GAME" });
  };
  const castStyle = { "--cast-image": `url(${castImage})` } as CSSProperties;

  return (
    <main className="title-screen">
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
          <button type="button" className="ghost-button" onClick={startNewGame}>
            New Game
          </button>
        </div>
        {state.completedEpisodeIds.length > 0 ? (
          <p className="save-note">
            {state.completedEpisodeIds.length} {state.completedEpisodeIds.length === 1 ? "episode" : "episodes"} saved in
            this browser.
          </p>
        ) : null}
      </section>
      <div className="title-cast" aria-hidden="true" style={castStyle}>
        <img src={castImage} alt="" />
      </div>
    </main>
  );
}

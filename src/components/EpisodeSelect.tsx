import { episodes } from "../game/episodes";
import { getBackgroundAsset } from "../game/assets";
import { gameTitle } from "../game/uiText";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";

type Props = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function EpisodeSelect({ state, dispatch }: Props) {
  return (
    <main className="episode-select-screen">
      <header className="select-header">
        <div>
          <p className="eyebrow">Court Docket</p>
          <h1>{gameTitle}</h1>
        </div>
        <button type="button" className="ghost-button" onClick={() => dispatch({ type: "GO_TO_TITLE" })}>
          Title Screen
        </button>
      </header>

      <section className="episode-grid" aria-label="Episode select">
        {episodes.map((episode) => {
          const background = getBackgroundAsset(episode.thumbnailBackgroundId);
          const completed = state.completedEpisodeIds.includes(episode.id);
          const active = Boolean(state.episodeCheckpointsByEpisode[episode.id]) && !completed;
          return (
            <article
              className={`episode-card ${episode.status === "available" ? "available" : "planned"}`}
              key={episode.id}
            >
              <div
                className="episode-thumb"
                style={{ backgroundImage: `url(${background.path})` }}
                role="img"
                aria-label={background.alt}
              />
              <div className="episode-card-body">
                <div className="episode-card-copy">
                  <p className="episode-kicker">{completed ? "Completed" : episode.status}</p>
                  <h2>
                    {episode.title}: {episode.subtitle}
                  </h2>
                  <p>{episode.description}</p>
                  <p className="learning-goal">{episode.learningGoal}</p>
                </div>
                {completed ? (
                  <div className="episode-actions">
                    <button
                      type="button"
                      disabled={episode.status !== "available"}
                      onClick={() => dispatch({ type: "START_EPISODE", episodeId: episode.id })}
                    >
                      Review Case
                    </button>
                    <button
                      type="button"
                      className="ghost-button"
                      disabled={episode.status !== "available"}
                      onClick={() => {
                        if (window.confirm("Start a fresh replay? This clears this case's evidence, findings, score, and settlement record.")) {
                          dispatch({ type: "REPLAY_EPISODE", episodeId: episode.id });
                        }
                      }}
                    >
                      Fresh Replay
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={episode.status !== "available"}
                    onClick={() => dispatch({ type: "START_EPISODE", episodeId: episode.id })}
                  >
                    {active ? "Resume Case" : "Start Case"}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </section>
      {state.lastFeedback ? <p className="floating-feedback">{state.lastFeedback}</p> : null}
    </main>
  );
}

import AuthorityMeter from "./AuthorityMeter";
import { gameTitle } from "../game/uiText";
import type { AuthorityScore, Episode, Scene } from "../game/types";

type Props = {
  episode?: Episode;
  scene?: Scene;
  sceneTitle?: string;
  score?: AuthorityScore;
  scoreMaxima?: AuthorityScore;
  onTitle: () => void;
  onEpisodeSelect: () => void;
  onReset: () => void;
};

export default function CourtHeader({
  episode,
  scene,
  sceneTitle,
  score,
  scoreMaxima,
  onTitle,
  onEpisodeSelect,
  onReset
}: Props) {
  const resetGame = () => {
    if (
      !window.confirm(
        "Reset this game? This will permanently remove ALL saved progress from this browser, including completed episodes. Cancel to keep your case."
      )
    ) {
      return;
    }

    onReset();
  };

  return (
    <header className="court-header">
      <div className="case-heading">
        <p className="eyebrow">{episode ? `${episode.title}: ${episode.subtitle}` : "Court Docket"}</p>
        <h1>{sceneTitle ?? scene?.title ?? gameTitle}</h1>
      </div>
      <AuthorityMeter score={score} maxima={scoreMaxima} />
      <nav className="header-actions" aria-label="Game navigation">
        <button type="button" className="ghost-button" onClick={onTitle}>
          Title
        </button>
        <button type="button" className="ghost-button" onClick={onEpisodeSelect}>
          Episodes
        </button>
        <button type="button" className="danger-button" onClick={resetGame}>
          Reset
        </button>
      </nav>
    </header>
  );
}

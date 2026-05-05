import AuthorityMeter from "./AuthorityMeter";
import { getBackgroundAsset } from "../game/assets";
import { misconceptionNotes } from "../game/feedback";
import type { GameAction } from "../game/state";
import type { GameState, SummaryScene } from "../game/types";

type Props = {
  scene: SummaryScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function SummarySceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset("wormsSettlement");
  const feedback = state.feedbackRecords.filter((record) => record.episodeId === scene.episodeId).slice(0, 4);

  return (
    <section className="scene-frame summary-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <article className="summary-card">
        <p className="eyebrow">Episode Complete</p>
        <h1>{scene.title}</h1>
        <p>{scene.body}</p>
        <AuthorityMeter score={state.authorityScore} />
        <section className="teacher-summary">
          <h2>Case Summary</h2>
          <p>{scene.teacherNote}</p>
          {feedback.length > 0 ? (
            <div className="feedback-log">
              {feedback.map((record) => (
                <p key={record.id}>
                  <strong>{record.kind === "success" ? "Accepted" : "Review"}:</strong>{" "}
                  {record.misconception ? misconceptionNotes[record.misconception] : record.message}
                </p>
              ))}
            </div>
          ) : null}
        </section>
        <button type="button" onClick={() => dispatch({ type: "COMPLETE_EPISODE" })}>
          Save Episode Progress
        </button>
      </article>
    </section>
  );
}

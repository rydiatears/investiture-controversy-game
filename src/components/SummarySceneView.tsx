import AuthorityMeter from "./AuthorityMeter";
import { getBackgroundAsset } from "../game/assets";
import { getEvidence } from "../game/evidence";
import { getAuthorityScoreMaxima } from "../game/scoring";
import { getEpisodeScenes } from "../game/scenes";
import type { GameAction } from "../game/state";
import type { AuthorityScore, GameState, SummaryScene, TestimonyScene } from "../game/types";

const emptyAuthorityScore: AuthorityScore = {
  historicalClarity: 0,
  nuance: 0,
  sourceUse: 0,
  settlementQuality: 0
};

type Props = {
  scene: SummaryScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function SummarySceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset("wormsSettlement");
  // An episode may chain multiple testimony scenes; aggregate all of them.
  const testimonyScenes = getEpisodeScenes(scene.episodeId).filter(
    (item): item is TestimonyScene => item.type === "testimony"
  );
  const solved = state.solvedContradictionIdsByEpisode[scene.episodeId] ?? [];
  const courtFindings = testimonyScenes
    .flatMap((item) => item.contradictions)
    .filter((contradiction) => solved.includes(contradiction.id));
  const score = state.authorityScoreByEpisode[scene.episodeId] ?? emptyAuthorityScore;
  const scoreMaxima = getAuthorityScoreMaxima(scene.episodeId);

  return (
    <section className="scene-frame summary-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <article className="summary-card">
        <p className="eyebrow">Episode Complete</p>
        <h1>{scene.title}</h1>
        <p>{scene.body}</p>
        <AuthorityMeter score={score} maxima={scoreMaxima} />
        <section className="teacher-summary">
          <h2>Case Summary</h2>
          <p>{scene.teacherNote}</p>
          {courtFindings.length > 0 ? (
            <ol className="court-findings">
              {courtFindings.map((contradiction) => {
                const evidence = getEvidence(contradiction.courtFinding.evidenceId);
                const resolution = state.contradictionResolutionsByEpisode[scene.episodeId]?.[contradiction.id];
                const strongerEvidence = getEvidence(contradiction.acceptedEvidenceIds[0]);
                return (
                  <li key={contradiction.id} className={resolution === "partial" ? "partial-finding" : undefined}>
                    <strong>{contradiction.courtFinding.title}</strong>
                    {resolution === "partial" && strongerEvidence ? (
                      <small>entered in a smaller hand; stronger exhibit: {strongerEvidence.title}</small>
                    ) : null}
                    <span>{contradiction.courtFinding.text}</span>
                    {evidence ? <em>Evidence: {evidence.title}</em> : null}
                  </li>
                );
              })}
            </ol>
          ) : null}
        </section>
        <button type="button" onClick={() => dispatch({ type: "COMPLETE_EPISODE" })}>
          Save Episode Progress
        </button>
      </article>
    </section>
  );
}

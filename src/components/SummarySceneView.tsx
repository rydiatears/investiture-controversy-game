import AuthorityMeter from "./AuthorityMeter";
import { getBackgroundAsset } from "../game/assets";
import { getEvidence } from "../game/evidence";
import { getAuthorityScoreMaxima } from "../game/scoring";
import { getEpisodeScenes, getScene } from "../game/scenes";
import type { GameAction } from "../game/state";
import type {
  AuthorityScore,
  GameState,
  SettlementClauseCard,
  SettlementScene,
  SummaryScene,
  TestimonyScene
} from "../game/types";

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

function clauseStatusLabel(clause: SettlementClauseCard): string {
  if (clause.kind === "sound") return "Sound";
  if (clause.kind === "partial") return "Partial";
  return "Wrong";
}

function resolutionLabel(resolution: "full" | "partial" | undefined): string {
  if (resolution === "partial") return "Partial resolution";
  if (resolution === "full") return "Full resolution";
  return "Resolution: not recorded in this older save";
}

function clauseComparisonText(clause: SettlementClauseCard): string {
  if (clause.kind === "sound") return "Matches the court's sound clause.";
  if (clause.kind === "partial") return "Compare with the sound model to see what the wording leaves unresolved.";
  return "This clause conflicts with the court's finding; compare with the sound model.";
}

function EpisodeFourSettlementSummary({ scene, state }: { scene: SummaryScene; state: GameState }) {
  const settlementScene = getEpisodeScenes(scene.episodeId).find(
    (item): item is SettlementScene => item.type === "settlement"
  );
  const settlementState = state.settlementByEpisode[scene.episodeId];
  if (!settlementScene || !settlementState?.sealed) return null;

  const endingScene = settlementState.outcome?.endingSceneId
    ? getScene(settlementState.outcome.endingSceneId)
    : undefined;
  const endingLabel = endingScene?.title ?? "not recorded in this older save";
  const penalty = settlementState.outcome?.penalty;
  const penaltyLabel =
    penalty === undefined || penalty === null
      ? "not recorded in this older save"
      : penalty === 0
        ? "none"
        : `−${penalty}`;

  return (
    <section className="settlement-summary">
      <h2>Sealed Draft</h2>
      <p className="settlement-final-path"><strong>Final path:</strong> {endingLabel}</p>
      <p className="settlement-penalty"><strong>Settlement-quality penalty:</strong> {penaltyLabel}</p>
      <ol className="sealed-clauses">
        {settlementScene.issues.map((issue) => {
          const selectedClause = issue.clauses.find(
            (clause) => clause.id === settlementState.sealed?.[issue.id]
          );
          const modelClause = issue.clauses.find((clause) => clause.kind === "sound");
          return (
            <li key={issue.id} className={`clause-${selectedClause?.kind ?? "unknown"}`}>
              <div className="sealed-clause-heading">
                <strong className="sealed-clause-prompt">{issue.prompt}</strong>
                <span className="sealed-clause-status">
                  {selectedClause ? clauseStatusLabel(selectedClause) : "Not recorded"}
                </span>
              </div>
              <p className="sealed-clause-text">
                {selectedClause?.text ?? "Student clause: not recorded in this older save."}
              </p>
              <p className="sealed-clause-comparison">
                {selectedClause
                  ? clauseComparisonText(selectedClause)
                  : "Comparison unavailable because the sealed clause is not recorded in this older save."}{" "}
                <span className="sound-model-label">Sound model:</span>{" "}
                {modelClause?.text ?? "not recorded in this older save"}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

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
  const submittedEvidenceByContradiction =
    state.presentedEvidenceIdsByContradictionByEpisode?.[scene.episodeId] ?? {};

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
                const submittedEvidenceId = submittedEvidenceByContradiction[contradiction.id];
                const submittedEvidence = submittedEvidenceId ? getEvidence(submittedEvidenceId) : undefined;
                const modelEvidence = getEvidence(contradiction.courtFinding.evidenceId);
                const resolution = state.contradictionResolutionsByEpisode[scene.episodeId]?.[contradiction.id];
                return (
                  <li key={contradiction.id} className={resolution === "partial" ? "partial-finding" : undefined}>
                    <strong>{contradiction.courtFinding.title}</strong>
                    <small className="court-finding-resolution">{resolutionLabel(resolution)}</small>
                    <span>{contradiction.courtFinding.text}</span>
                    {submittedEvidence ? (
                      <em className="submitted-exhibit">Submitted exhibit: {submittedEvidence.title}</em>
                    ) : (
                      <small className="submitted-exhibit-missing">Submitted exhibit: not recorded in this older save.</small>
                    )}
                    {modelEvidence ? (
                      <small className="model-exhibit">
                        {submittedEvidenceId && submittedEvidenceId !== modelEvidence.id
                          ? "Stronger/model exhibit: "
                          : "Model exhibit: "}
                        {modelEvidence.title}
                      </small>
                    ) : (
                      <small className="model-exhibit-missing">Model exhibit: not recorded in this older save.</small>
                    )}
                  </li>
                );
              })}
            </ol>
          ) : null}
          <EpisodeFourSettlementSummary scene={scene} state={state} />
        </section>
        <button type="button" onClick={() => dispatch({ type: "COMPLETE_EPISODE" })}>
          Save Episode Progress
        </button>
      </article>
    </section>
  );
}
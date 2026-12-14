import FeedbackExchange from "./FeedbackExchange";
import CharacterSprite from "./CharacterSprite";
import { decorativeAssets, getBackgroundAsset } from "../game/assets";
import { getCharacter } from "../game/characters";
import { getEvidence } from "../game/evidence";
import type { GameAction } from "../game/state";
import { testimonyLinesForState } from "../game/state";
import { availableQuestions, lastQuestion, leads } from "../game/anselm";
import { askedRecovery, henryQuestion, henryQuestions } from "../game/worms";
import type { GameState, TestimonyScene } from "../game/types";

type Props = {
  scene: TestimonyScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function TestimonySceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const witness = getCharacter(scene.witnessId);
  const phase = state.testimonyPhase ?? "statement";
  const active =
    scene.statements.find((statement) => statement.id === state.activeTestimonyStatementId) ?? scene.statements[0];
  const solved = state.solvedContradictionIdsByEpisode[scene.episodeId] ?? [];
  const allSolved = scene.contradictions.every((contradiction) => solved.includes(contradiction.id));
  const activeContradiction = scene.contradictions.find((item) => item.id === active?.contradictionId);
  const activeSolved = Boolean(activeContradiction && solved.includes(activeContradiction.id));
  const selectedEvidenceId = state.selectedEvidenceId;
  const selectedEvidence = selectedEvidenceId ? getEvidence(selectedEvidenceId) : undefined;
  const exchangeLines = testimonyLinesForState(scene, state);
  const isAnselm = scene.episodeId === "episode-1";
  const isHenry = scene.episodeId === "episode-2";
  const interactive = isAnselm || isHenry;
  const file = isHenry ? state.worms : state.anselm;
  const question = isHenry ? henryQuestion(state.worms, active.id) : isAnselm && lastQuestion(state.anselm, active.id);
  const options = isHenry ? henryQuestions(state.worms, active.id) : isAnselm ? availableQuestions(state.anselm, active.id) : [];
  const lead = isAnselm && state.testimonyRuling === "failure" && leads[active.id]?.evidence === state.presentedEvidenceId;
  const recoveryReady = isHenry && askedRecovery(state.worms, active.id);
  const recovered = isAnselm ? (file.missed.includes(active.id) || state.anselm.leads.includes(active.id))
    : isHenry && (state.worms.reopened.includes(active.id) || recoveryReady);
  const success = phase === "ruling" && state.testimonyRuling === "success";
  const partial = isHenry && success && activeContradiction &&
    state.contradictionResolutionsByEpisode[scene.episodeId]?.[activeContradiction.id] === "partial";
  const activeLine =
    exchangeLines.length > 0
      ? exchangeLines[Math.min(state.testimonyExchangeLinePosition, exchangeLines.length - 1)]
      : undefined;
  const activeSpeakerId = activeLine?.speakerId ?? scene.witnessId;
  const activeSpeaker = getCharacter(activeSpeakerId);
  const isLastExchangeLine = state.testimonyExchangeLinePosition >= exchangeLines.length - 1;
  const showChallenge = phase === "challenge";
  const canChooseEvidence = showChallenge && !activeSolved;
  // Press-only hearings (no contradictions) have no ruling phase, so they
  // need their own exit: conclude once every statement has been pressed.
  const isHearing = scene.contradictions.length === 0;
  const pressedStatementIds = state.pressedStatementIdsByScene[scene.id] ?? [];
  const allPressed = scene.statements.every((statement) => pressedStatementIds.includes(statement.id));

  return (
    <section className="scene-frame testimony-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <div className="testimony-character" aria-hidden="true">
        <CharacterSprite
          characterId={activeSpeakerId}
          frameId={
            activeLine?.frameId ??
            (activeSpeakerId === scene.witnessId
              ? allSolved
                ? "humbled"
                : solved.length > 0
                  ? "defensive"
                  : "neutral"
              : activeSpeaker.defaultFrameId)
          }
        />
      </div>

      <article className={interactive ? "testimony-panel anselm-panel" : "testimony-panel"}>
        <div className="testimony-header">
          <div>
            <p className="eyebrow">{partial ? "Partial finding" : lead ? "A promising lead" : interactive && success
              ? recovered ? "Objection sustained · Case recovered" : `Finding ${solved.length} of 3 · Sustained`
              : phase === "ruling" ? "Court Ruling" : "Witness Testimony"}</p>
            <h1>{phase === "statement" || phase === "challenge" ? witness.displayName : activeSpeaker.displayName}</h1>
          </div>
          <img src={decorativeAssets.markerContradiction} alt="" aria-hidden="true" />
        </div>
        {!interactive && <p className="testimony-prompt">{scene.openingPrompt}</p>}
        <blockquote>{active?.text}</blockquote>

        <div className="statement-strip" aria-label="Testimony statements">
          {scene.statements.map((statement, index) => {
            const contradiction = scene.contradictions.find((item) => item.id === statement.contradictionId);
            const isSolved = Boolean(contradiction && solved.includes(contradiction.id));
            // Statements unlock in order: the testimony is written as an
            // escalation, and later statements reveal earlier answers.
            const isLocked = scene.statements.slice(0, index).some((prior) => {
              const priorContradiction = scene.contradictions.find((item) => item.id === prior.contradictionId);
              return priorContradiction && !solved.includes(priorContradiction.id);
            });
            return (
              <button
                type="button"
                key={statement.id}
                className={statement.id === active?.id ? "statement-tab active" : "statement-tab"}
                disabled={phase !== "statement" || isSolved || isLocked}
                onClick={() => dispatch({ type: "SET_ACTIVE_STATEMENT", statementId: statement.id })}
              >
                <span>{index + 1}</span>
                {isSolved ? "Resolved" : isLocked ? "Locked" : "Statement"}
              </button>
            );
          })}
        </div>

        {interactive && phase === "challenge" && question && (
          <p className="reply-note"><strong>Your notes · </strong>{question.clue}</p>
        )}
        {canChooseEvidence ? (
          <div className="selected-evidence-note challenge-note">
            <strong>Evidence Challenge:</strong>{" "}
            {selectedEvidence ? `${selectedEvidence.title} is ready to present.` : "Choose evidence that answers this gap."}
          </div>
        ) : null}

        {activeLine ? (
          <div className="testimony-exchange-wrap">
            <p className="eyebrow">
              {phase === "press" && question ? question.label :
                `Exchange ${Math.min(state.testimonyExchangeLinePosition + 1, exchangeLines.length)}/${exchangeLines.length}`}
            </p>
            <FeedbackExchange lines={[activeLine]} className="testimony-exchange" />
          </div>
        ) : state.lastFeedback ? (
          <FeedbackExchange message={state.lastFeedback} />
        ) : null}

        <div className="testimony-actions">
          {interactive && (phase === "statement" || phase === "challenge") && !activeSolved && (
            <div className="question-options">
              {isHenry && file.missed.includes(active.id) && (
                <p className="reply-note">{recoveryReady
                  ? "Henry has answered. Present the strongest exhibit to earn back lost points on this claim."
                  : "Ask the recovery question, then present the strongest exhibit to earn back lost points on this claim."}</p>
              )}
              <p className="eyebrow">{showChallenge ? "Ask another question or present an exhibit" : "Choose your question"}</p>
              {options.map(option => (
                <button key={option.id} type="button"
                  onClick={() => dispatch({ type: "PRESS_STATEMENT", question: option.id })}>
                  <span>{option.afterMiss ? "Recover" : file.asked.includes(option.id) ? "Asked" : option.follow ? "Follow up" : option.id === "greetings" ? "Scribe" : "Ask"}</span>
                  {option.label}
                </button>
              ))}
            </div>
          )}
          {phase === "statement" && !interactive ? (
            <button
              type="button"
              disabled={activeSolved}
              onClick={() => dispatch({ type: "PRESS_STATEMENT" })}
            >
              Press Statement
            </button>
          ) : null}

          {isHearing && phase === "statement" ? (
            <button
              type="button"
              disabled={!allPressed}
              onClick={() => dispatch({ type: "COMPLETE_TESTIMONY" })}
            >
              Conclude the Hearing
            </button>
          ) : null}

          {phase === "press" ? (
            <button type="button" onClick={() => dispatch({ type: "ADVANCE_TESTIMONY_EXCHANGE" })}>
              {isLastExchangeLine ? (isHearing ? "Return to the Statement" : interactive ? "Weigh the answer" : "Choose Evidence") : "Continue"}
            </button>
          ) : null}

          {showChallenge ? (
            <>
              <button type="button" className="ghost-button" onClick={() => dispatch({ type: "OPEN_INVENTORY" })}>
                Choose Evidence
              </button>
              <button type="button" disabled={!selectedEvidence} onClick={() => dispatch({ type: "PRESENT_EVIDENCE" })}>
                Present to Court
              </button>
            </>
          ) : null}

          {phase === "ruling" && !isLastExchangeLine ? (
            <button type="button" onClick={() => dispatch({ type: "ADVANCE_TESTIMONY_EXCHANGE" })}>
              Continue
            </button>
          ) : null}

          {phase === "ruling" && isLastExchangeLine && state.testimonyRuling === "failure" ? (
            <button type="button" onClick={() => dispatch({ type: "TRY_TESTIMONY_AGAIN" })}>
              {interactive ? lead ? "Strengthen the argument" : "Regroup" : "Try Again"}
            </button>
          ) : null}

          {partial && isLastExchangeLine && (
            <button type="button" onClick={() => dispatch({ type: "REOPEN_FINDING" })}>Reopen for full credit</button>
          )}
          {phase === "ruling" && isLastExchangeLine && state.testimonyRuling === "success" && !allSolved ? (
            <button type="button" onClick={() => dispatch({ type: "NEXT_TESTIMONY_STATEMENT" })}>
              {partial ? "Keep partial finding" : "Next Statement"}
            </button>
          ) : null}

          {phase === "ruling" && isLastExchangeLine && state.testimonyRuling === "success" && allSolved ? (
            <button type="button" onClick={() => dispatch({ type: "COMPLETE_TESTIMONY" })}>
              {partial ? "Keep partial finding and finish" : "Finish Cross-Examination"}
            </button>
          ) : null}
        </div>
      </article>
    </section>
  );
}

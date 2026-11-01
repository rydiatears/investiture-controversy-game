import { useEffect, useMemo, useRef, useState } from "react";
import CharacterSprite from "./CharacterSprite";
import FeedbackExchange from "./FeedbackExchange";
import { getBackgroundAsset } from "../game/assets";
import { getCharacter } from "../game/characters";
import type { GameAction } from "../game/state";
import type { GameState, SettlementClauseCard, SettlementIssue, SettlementScene } from "../game/types";

type Props = {
  scene: SettlementScene;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function SettlementSceneView({ scene, state, dispatch }: Props) {
  const background = getBackgroundAsset(scene.backgroundId);
  const settlementState = state.settlementByEpisode[scene.episodeId] ?? {
    draft: {},
    submissions: 0,
    refused: false
  };
  const [activeIssueId, setActiveIssueId] = useState(scene.issues[0]?.id);
  const activeIssue = scene.issues.find((issue) => issue.id === activeIssueId) ?? scene.issues[0];
  const selectedClause = activeIssue ? clauseForIssue(activeIssue) : undefined;
  const readSourceIds = state.readSourceDocumentIdsByEpisode[scene.episodeId] ?? [];
  const unlocked = scene.unlockSourceIds.every((sourceId) => readSourceIds.includes(sourceId));
  const allSlotsFilled = scene.issues.every((issue) => Boolean(settlementState.draft[issue.id]));
  const refusalLines = state.settlementRefusalLines ?? [];
  const refusalActive = refusalLines.length > 0;
  const activeRefusalLine = refusalActive
    ? refusalLines[Math.min(state.settlementRefusalPosition, refusalLines.length - 1)]
    : undefined;
  const isLastRefusalLine = state.settlementRefusalPosition >= refusalLines.length - 1;

  const selectedByIssue = useMemo(
    () =>
      scene.issues.reduce<Record<string, SettlementClauseCard | undefined>>((lookup, issue) => {
        lookup[issue.id] = clauseForIssue(issue);
        return lookup;
      }, {}),
    [scene.issues, settlementState.draft]
  );

  // On phones the reaction panel stacks below the clause list. After a pick,
  // bring it on screen so the player sees counsel respond.
  const reactionRef = useRef<HTMLElement>(null);
  const revealReactionRef = useRef(false);
  useEffect(() => {
    if (!revealReactionRef.current) return;
    revealReactionRef.current = false;
    const panel = reactionRef.current;
    if (panel && panel.getBoundingClientRect().top > window.innerHeight - 120) {
      panel.scrollIntoView({ block: "nearest" });
    }
  }, [selectedClause?.id]);

  if (refusalActive) {
    return (
      <section
        className="scene-frame settlement-scene settlement-refusal-scene"
        style={{ backgroundImage: `url(${background.path})` }}
      >
        {activeRefusalLine ? (
          <div className="transition-character" key={`${activeRefusalLine.id}-character`}>
            <CharacterSprite
              characterId={activeRefusalLine.speakerId}
              frameId={activeRefusalLine.frameId ?? getCharacter(activeRefusalLine.speakerId).defaultFrameId}
            />
          </div>
        ) : null}
        <article className="settlement-refusal-panel">
          <p className="eyebrow">
            Court Refusal {Math.min(state.settlementRefusalPosition + 1, refusalLines.length)}/{refusalLines.length}
          </p>
          {activeRefusalLine ? <FeedbackExchange lines={[activeRefusalLine]} className="settlement-refusal-line" /> : null}
          <button type="button" onClick={() => dispatch({ type: "ADVANCE_SETTLEMENT_REFUSAL" })}>
            {isLastRefusalLine ? "Return to Draft" : "Continue"}
          </button>
        </article>
      </section>
    );
  }

  return (
    <section className="scene-frame settlement-scene" style={{ backgroundImage: `url(${background.path})` }}>
      <article className="settlement-panel">
        <header className="settlement-header">
          <div>
            <p className="eyebrow">Settlement Draft</p>
            <h1>{scene.title}</h1>
          </div>
          <div className="settlement-actions">
            <button type="button" className="ghost-button" onClick={() => dispatch({ type: "OPEN_INVENTORY" })}>
              Consult
            </button>
            <button
              type="button"
              disabled={!unlocked || !allSlotsFilled}
              onClick={() => dispatch({ type: "SUBMIT_SETTLEMENT" })}
            >
              Submit
            </button>
          </div>
        </header>

        {!unlocked ? (
          <FeedbackExchange
            lines={[
              {
                id: `${scene.id}-locked`,
                speakerId: "judge_historia",
                frameId: "stern",
                text: scene.lockedPrompt
              }
            ]}
            className="settlement-lock-note"
          />
        ) : null}

        <div className="settlement-draft-grid">
          <nav className="settlement-issue-tabs" aria-label="Settlement issues">
            {scene.issues.map((issue, index) => {
              const issueClause = selectedByIssue[issue.id];
              return (
                <button
                  type="button"
                  key={issue.id}
                  className={issue.id === activeIssue?.id ? "settlement-issue-tab active" : "settlement-issue-tab"}
                  onClick={() => setActiveIssueId(issue.id)}
                >
                  <span>{index + 1}</span>
                  <strong>{issue.prompt}</strong>
                  <small>{issueClause?.text ?? "Unfilled"}</small>
                </button>
              );
            })}
          </nav>

          <section className="settlement-clause-column" aria-label={activeIssue?.prompt}>
            {activeIssue ? (
              <>
                <h2>{activeIssue.prompt}</h2>
                <div className="settlement-clause-list">
                  {activeIssue.clauses.map((clause) => (
                    <button
                      type="button"
                      key={clause.id}
                      className={
                        settlementState.draft[activeIssue.id] === clause.id
                          ? "settlement-clause-card selected"
                          : "settlement-clause-card"
                      }
                      disabled={!unlocked}
                      onClick={() => {
                        if (clause.id !== selectedClause?.id) revealReactionRef.current = true;
                        dispatch({ type: "SELECT_CLAUSE", issueId: activeIssue.id, clauseId: clause.id });
                      }}
                    >
                      {clause.text}
                    </button>
                  ))}
                </div>
              </>
            ) : null}
          </section>

          <aside className="settlement-reaction-panel" ref={reactionRef}>
            <p className="eyebrow">Counsel Reaction</p>
            {selectedClause ? (
              <FeedbackExchange lines={selectedClause.reactionLines} className="settlement-reaction-lines" />
            ) : (
              <p className="quiet-note">Choose a clause for this issue.</p>
            )}
          </aside>
        </div>

        {state.lastFeedback ? <FeedbackExchange message={state.lastFeedback} /> : null}
      </article>
    </section>
  );

  function clauseForIssue(issue: SettlementIssue): SettlementClauseCard | undefined {
    const clauseId = settlementState.draft[issue.id];
    return issue.clauses.find((clause) => clause.id === clauseId);
  }
}

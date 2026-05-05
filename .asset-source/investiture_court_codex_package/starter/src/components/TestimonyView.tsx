import { useState } from "react";
import type { TestimonyStatement } from "../game/types";
import { getCharacter } from "../game/characters";
import { getCharacterImage } from "../game/characterAssets";

type Props = {
  witnessId: string;
  testimony: TestimonyStatement[];
  selectedEvidenceId?: string;
  solvedStatementIds: string[];
  onCorrect: (statement: TestimonyStatement) => void;
  onFinish: () => void;
};

export default function TestimonyView({
  witnessId,
  testimony,
  selectedEvidenceId,
  solvedStatementIds,
  onCorrect,
  onFinish
}: Props) {
  const [activeStatementId, setActiveStatementId] = useState(testimony[0]?.id);
  const [feedback, setFeedback] = useState("Press a statement or present selected evidence.");
  const witness = getCharacter(witnessId);
  const active = testimony.find((statement) => statement.id === activeStatementId) ?? testimony[0];
  const sprite = getCharacterImage(witnessId, solvedStatementIds.includes(active.id) ? "humbled" : "neutral");
  const allSolved = testimony.every((statement) => solvedStatementIds.includes(statement.id));

  function presentEvidence() {
    if (!active.contradiction || !selectedEvidenceId) {
      setFeedback("No contradiction is available here yet.");
      return;
    }
    if (active.contradiction.evidenceIds.includes(selectedEvidenceId)) {
      setFeedback(active.contradiction.successText);
      onCorrect(active);
    } else {
      setFeedback(active.contradiction.failureHint);
    }
  }

  return (
    <section className="testimony-layout">
      <div className="witness-card">
        {sprite ? <img src={sprite} alt={witness.displayName} /> : null}
        <h2>{witness.displayName}</h2>
        <p>{witness.role}</p>
      </div>

      <div className="testimony-box">
        <p className="eyebrow">Witness Testimony</p>
        <blockquote>{active.text}</blockquote>
        <div className="statement-list">
          {testimony.map((statement, index) => (
            <button
              key={statement.id}
              className={statement.id === active.id ? "statement active" : "statement"}
              onClick={() => {
                setActiveStatementId(statement.id);
                setFeedback("Press a statement or present selected evidence.");
              }}
            >
              {index + 1}. {solvedStatementIds.includes(statement.id) ? "Solved" : "Statement"}
            </button>
          ))}
        </div>
        <div className="court-actions">
          <button onClick={() => setFeedback(active.pressText)}>Press</button>
          <button onClick={presentEvidence}>Present Evidence</button>
          {allSolved ? <button onClick={onFinish}>Finish Cross-Examination</button> : null}
        </div>
        <p className="feedback">{feedback}</p>
      </div>
    </section>
  );
}

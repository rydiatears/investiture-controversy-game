import { useState } from "react";
import type { SettlementClause } from "../game/types";
import { evaluateSettlement } from "../game/engine";

type Props = {
  clauses: SettlementClause[];
  onEvaluated: (score: number) => void;
  onContinue: () => void;
};

export default function ChoicePanel({ clauses, onEvaluated, onContinue }: Props) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [result, setResult] = useState<{ ending: string; text: string; score: number } | undefined>();

  function toggle(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function evaluate() {
    const outcome = evaluateSettlement(selectedIds, clauses);
    setResult(outcome);
    onEvaluated(outcome.score);
  }

  return (
    <section className="settlement-panel">
      <p className="eyebrow">Draft the settlement</p>
      <h2>The Concordat Clause</h2>
      <p>Select the clauses that produce a historically accurate compromise.</p>
      <div className="clause-list">
        {clauses.map((clause) => (
          <label key={clause.id} className="clause-card">
            <input
              type="checkbox"
              checked={selectedIds.includes(clause.id)}
              onChange={() => toggle(clause.id)}
            />
            <span>{clause.text}</span>
          </label>
        ))}
      </div>
      <div className="court-actions">
        <button onClick={evaluate}>Evaluate Settlement</button>
        {result ? <button onClick={onContinue}>Continue</button> : null}
      </div>
      {result ? (
        <div className="feedback result-card">
          <h3>{result.ending}</h3>
          <p>{result.text}</p>
        </div>
      ) : null}
    </section>
  );
}

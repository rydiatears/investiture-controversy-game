import type { AuthorityScore, AuthorityScoreKey } from "../game/types";

const labels: Record<AuthorityScoreKey, string> = {
  historicalClarity: "Historical Clarity",
  nuance: "Nuance",
  sourceUse: "Source Use",
  settlementQuality: "Settlement Quality"
};

const maxByKey: Record<AuthorityScoreKey, number> = {
  historicalClarity: 4,
  nuance: 3,
  sourceUse: 4,
  settlementQuality: 4
};

export default function AuthorityMeter({ score }: { score: AuthorityScore }) {
  return (
    <section className="authority-meter" aria-label="Authority meter">
      {(Object.keys(labels) as AuthorityScoreKey[]).map((key) => {
        const max = maxByKey[key];
        const value = Math.min(score[key], max);
        const pct = Math.min(100, Math.round((value / max) * 100));
        return (
          <div className="meter-row" key={key}>
            <span>{labels[key]}</span>
            <div className="meter-track" aria-hidden="true">
              <div className="meter-fill" style={{ width: `${pct}%` }} />
            </div>
            <strong>
              {value}/{max}
            </strong>
          </div>
        );
      })}
    </section>
  );
}

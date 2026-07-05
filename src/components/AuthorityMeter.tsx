import type { AuthorityScore, AuthorityScoreKey } from "../game/types";

const labels: Record<AuthorityScoreKey, string> = {
  historicalClarity: "Historical Clarity",
  nuance: "Nuance",
  sourceUse: "Source Use",
  settlementQuality: "Settlement Quality"
};

const authorityScoreKeys = Object.keys(labels) as AuthorityScoreKey[];

export default function AuthorityMeter({ score, maxima }: { score?: AuthorityScore; maxima?: AuthorityScore }) {
  const visibleKeys = authorityScoreKeys.filter((key) => (maxima?.[key] ?? 0) > 0);

  if (!score || !maxima || visibleKeys.length === 0) return null;

  return (
    <section className="authority-meter" aria-label="Authority meter">
      {visibleKeys.map((key) => {
        const max = maxima[key];
        const value = Math.min(Math.max(0, score[key]), max);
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

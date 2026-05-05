import type { AuthorityScore } from "../game/types";

type Props = {
  title: string;
  score: AuthorityScore;
  onReset: () => void;
};

export default function CourtHeader({ title, score, onReset }: Props) {
  return (
    <header className="court-header">
      <div>
        <p className="eyebrow">Court of Historical Memory</p>
        <h1>{title}</h1>
      </div>
      <div className="score-panel" aria-label="Authority Meter">
        <span>Clarity {score.clarity}</span>
        <span>Nuance {score.nuance}</span>
        <span>Source {score.sourceUse}</span>
        <span>Settlement {score.settlementQuality}</span>
      </div>
      <button className="secondary" onClick={onReset}>Reset</button>
    </header>
  );
}

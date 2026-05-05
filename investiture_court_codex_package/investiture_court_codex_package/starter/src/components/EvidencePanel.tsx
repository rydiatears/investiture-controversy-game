import type { Evidence } from "../game/types";

type Props = {
  evidence: Evidence[];
  selectedEvidenceId?: string;
  onSelect: (id: string) => void;
};

export default function EvidencePanel({ evidence, selectedEvidenceId, onSelect }: Props) {
  return (
    <aside className="evidence-panel">
      <h2>Evidence</h2>
      {evidence.map((item) => (
        <button
          key={item.id}
          className={item.id === selectedEvidenceId ? "evidence-card selected" : "evidence-card"}
          onClick={() => onSelect(item.id)}
        >
          <strong>{item.title}</strong>
          <span>{item.shortDescription}</span>
        </button>
      ))}
    </aside>
  );
}

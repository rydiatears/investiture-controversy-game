type Props = {
  title: string;
  summary: string;
  onContinue: () => void;
  isFinal: boolean;
};

export default function ReflectionCard({ title, summary, onContinue, isFinal }: Props) {
  return (
    <section className="reflection-card">
      <p className="eyebrow">Reflection</p>
      <h2>{title}</h2>
      <p>{summary}</p>
      <button onClick={onContinue}>{isFinal ? "Restart" : "Continue"}</button>
    </section>
  );
}

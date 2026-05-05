import type { DialogueLine } from "../game/types";
import { getCharacter } from "../game/characters";
import { getCharacterImage } from "../game/characterAssets";

type Props = {
  line: DialogueLine;
  onNext: () => void;
  isLastLine: boolean;
};

export default function DialogueBox({ line, onNext, isLastLine }: Props) {
  const speaker = getCharacter(line.speakerId);
  const sprite = getCharacterImage(line.speakerId, line.emotion ?? "neutral");

  return (
    <section className="dialogue-layout">
      <div className="sprite-area">
        {sprite ? <img src={sprite} alt={speaker.displayName} /> : <div className="placeholder-sprite">{speaker.displayName}</div>}
      </div>
      <div className="dialogue-box">
        <div className="speaker-name">{speaker.displayName}</div>
        <p>{line.text}</p>
        <button onClick={onNext}>{isLastLine ? "Continue" : "Next"}</button>
      </div>
    </section>
  );
}

import { getCharacter } from "../game/characters";
import type { FeedbackLine } from "../game/types";

type Props = {
  message?: string;
  lines?: FeedbackLine[];
  className?: string;
};

export default function FeedbackExchange({ message, lines, className = "scene-feedback" }: Props) {
  if (lines?.length) {
    return (
      <div className={`${className} feedback-exchange`}>
        {lines.map((line) => {
          const speaker = getCharacter(line.speakerId);
          return (
            <div className="feedback-line" key={line.id}>
              <strong className="feedback-speaker">{speaker.shortName}</strong>
              <span className="feedback-text">{line.text}</span>
            </div>
          );
        })}
      </div>
    );
  }

  if (message) {
    return <p className={className}>{message}</p>;
  }

  return null;
}

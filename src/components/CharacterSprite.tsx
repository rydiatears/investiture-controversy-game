import { getCharacter } from "../game/characters";
import { getCharacterSpriteAsset } from "../game/assets";
import type { CharacterFrameId } from "../game/types";

type Props = {
  characterId: string;
  frameId?: CharacterFrameId;
  position?: "left" | "center" | "right";
};

export default function CharacterSprite({ characterId, frameId, position = "center" }: Props) {
  const character = getCharacter(characterId);
  const sprite = getCharacterSpriteAsset(characterId);
  const effectiveFrameId = frameId ?? character.defaultFrameId;
  const frame = sprite?.frames[effectiveFrameId] ?? sprite?.frames.neutral;

  if (!sprite || !frame) {
    return (
      <div className={`character-sprite placeholder ${position}`} role="img" aria-label={character.displayName}>
        {character.shortName}
      </div>
    );
  }

  const x = sprite.columns === 1 ? "0%" : `${(frame.column / (sprite.columns - 1)) * 100}%`;
  const y = sprite.rows === 1 ? "0%" : `${(frame.row / (sprite.rows - 1)) * 100}%`;

  return (
    <div
      className={`character-sprite ${position}`}
      data-character={characterId}
      role="img"
      aria-label={`${character.displayName}: ${frame.alt}`}
      style={{
        backgroundImage: `url(${frame.path ?? sprite.path})`,
        backgroundSize: `${sprite.columns * 100}% ${sprite.rows * 100}%`,
        backgroundPosition: `${x} ${y}`,
        aspectRatio: `${sprite.frameWidth} / ${sprite.frameHeight}`
      }}
    />
  );
}

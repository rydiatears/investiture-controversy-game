import type { Emotion } from "./types";
import conceptSheet from "../assets/characters/bishop_anselm/bishop_anselm_concept_sheet.png";
import main from "../assets/characters/bishop_anselm/anselm_reference_main.png";
import neutral from "../assets/characters/bishop_anselm/anselm_reference_neutral.png";
import nervous from "../assets/characters/bishop_anselm/anselm_reference_nervous.png";
import startled from "../assets/characters/bishop_anselm/anselm_reference_startled.png";
import defensive from "../assets/characters/bishop_anselm/anselm_reference_defensive.png";

export const characterAssets: Record<string, Partial<Record<Emotion | "main" | "concept", string>>> = {
  bishop_anselm: {
    concept: conceptSheet,
    main,
    neutral,
    confident: neutral,
    nervous,
    startled,
    defensive,
    humbled: neutral
  }
};

export function getCharacterImage(characterId: string, emotion: Emotion = "neutral") {
  return characterAssets[characterId]?.[emotion] ?? characterAssets[characterId]?.main;
}

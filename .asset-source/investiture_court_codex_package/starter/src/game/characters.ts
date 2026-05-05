import type { Character } from "./types";

export const characters: Character[] = [
  {
    id: "player",
    displayName: "Junior Advocate",
    role: "Player",
    description: "A student advocate in the Court of Historical Memory."
  },
  {
    id: "judge_historia",
    displayName: "Judge Historia",
    role: "Judge",
    description: "The court's guide, referee, and occasional source of dry correction."
  },
  {
    id: "bishop_anselm",
    displayName: "Bishop Anselm of Fictionalburg",
    role: "Tutorial witness",
    description:
      "A fictional composite bishop who shows that bishops could hold both spiritual and secular power."
  },
  {
    id: "chancellor_otto",
    displayName: "Chancellor Otto",
    role: "Imperial advocate",
    description: "Argues that bishops are essential to royal administration."
  },
  {
    id: "magister_canon",
    displayName: "Magister Canon",
    role: "Papal advocate",
    description: "Argues that spiritual office should not be controlled by lay rulers."
  }
];

export function getCharacter(id: string): Character {
  return characters.find((character) => character.id === id) ?? characters[0];
}

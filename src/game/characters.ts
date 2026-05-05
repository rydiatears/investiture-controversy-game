import type { Character } from "./types";

export const characters: Character[] = [
  {
    id: "junior_advocate",
    displayName: "Junior Advocate",
    shortName: "Advocate",
    role: "Player representative",
    description: "A student advocate asked to test claims with evidence in the Court of Historical Memory.",
    defaultFrameId: "neutral"
  },
  {
    id: "judge_historia",
    displayName: "Judge Historia",
    shortName: "Historia",
    role: "Presiding judge",
    description: "A stern but fair judge who keeps the court focused on historical evidence.",
    defaultFrameId: "stern"
  },
  {
    id: "bishop_anselm",
    displayName: "Bishop Anselm",
    shortName: "Anselm",
    role: "Bishop of Fictionalburg",
    description:
      "A composite bishop whose office shows how spiritual duties and secular obligations could overlap.",
    defaultFrameId: "neutral"
  },
  {
    id: "chancellor_otto",
    displayName: "Chancellor Otto",
    shortName: "Otto",
    role: "Royal administrator",
    description: "An imperial-side advocate who understands how bishoprics served royal administration.",
    defaultFrameId: "confident"
  },
  {
    id: "magister_canon",
    displayName: "Magister Canon",
    shortName: "Canon",
    role: "Papal legal scholar",
    description: "A papal-side scholar prepared for later episodes about Church reform and canon law.",
    defaultFrameId: "thoughtful"
  },
  {
    id: "henry_iv",
    displayName: "King Henry IV",
    shortName: "Henry",
    role: "German king",
    description: "A ruler whose conflict with Gregory VII will frame later episodes.",
    defaultFrameId: "stern"
  },
  {
    id: "gregory_vii",
    displayName: "Gregory VII",
    shortName: "Gregory",
    role: "Reform pope",
    description: "A reform pope whose authority claims will frame later episodes.",
    defaultFrameId: "stern"
  },
  {
    id: "countess_matilda",
    displayName: "Countess Matilda",
    shortName: "Matilda",
    role: "Mediator",
    description: "A powerful noblewoman and mediator for the Canossa episode.",
    defaultFrameId: "neutral"
  },
  {
    id: "abbot_hugh",
    displayName: "Abbot Hugh",
    shortName: "Hugh",
    role: "Monastic mediator",
    description: "A mediator whose role belongs to the later Canossa episode.",
    defaultFrameId: "neutral"
  }
];

export function getCharacter(characterId: string): Character {
  return characters.find((character) => character.id === characterId) ?? characters[0];
}

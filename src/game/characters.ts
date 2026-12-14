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
    id: "agnes",
    displayName: "Agnes, the widow",
    shortName: "Agnes",
    role: "Parishioner",
    description: "A fictional widow from across the river in Anselm’s diocese.",
    defaultFrameId: "neutral"
  },
  {
    id: "bishop_anselm",
    displayName: "Bishop Anselm",
    shortName: "Anselm",
    role: "Bishop in a fictional diocese",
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
  },
  {
    id: "henry_v",
    displayName: "Henry V",
    shortName: "Henry V",
    role: "Holy Roman Emperor",
    description:
      "Henry IV's son: colder and more lawyerly than his father, heir to a war he did not start and means to end without dishonoring his house.",
    defaultFrameId: "formal"
  },
  {
    id: "calixtus_ii",
    displayName: "Calixtus II",
    shortName: "Calixtus",
    role: "Pope and bishop of Rome",
    description:
      "Pope Calixtus II seeks a peace that protects the Church’s freedom to choose and consecrate her bishops.",
    defaultFrameId: "stern"
  }
];

export function getCharacter(characterId: string): Character {
  return characters.find((character) => character.id === characterId) ?? characters[0];
}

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
  },
  {
    id: "henry_v",
    displayName: "Henry V",
    shortName: "Henry V",
    role: "Imperial envoy; king of the Romans",
    description:
      "Henry IV's son: colder and more lawyerly than his father, heir to a war he did not start and means to end without dishonoring his house.",
    defaultFrameId: "formal"
  },
  {
    id: "calixtus_ii",
    displayName: "Calixtus II",
    shortName: "Calixtus",
    role: "Papal envoy; bishop of Rome",
    description:
      "An aristocrat and former hardliner of the reform, who will end by signing the peace he once denounced softer men for weighing.",
    defaultFrameId: "stern"
  }
];

export function getCharacter(characterId: string): Character {
  return characters.find((character) => character.id === characterId) ?? characters[0];
}

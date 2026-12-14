import courtMemory from "../assets/backgrounds/court-of-historical-memory.png";
import royalChapel from "../assets/backgrounds/royal-chapel-investiture.png";
import wormsAssembly from "../assets/backgrounds/worms-imperial-assembly.png";
import canossaCourtyard from "../assets/backgrounds/canossa-snowy-courtyard.png";
import wormsSettlement from "../assets/backgrounds/worms-settlement-chamber.png";
import archiveLibrary from "../assets/backgrounds/archive-library-investigation.png";
import royalChanceryAntechamber from "../assets/backgrounds/royal-chancery-antechamber.png";
import recordsAnnex from "../assets/backgrounds/court-records-annex.png";
import canossaGatehouse from "../assets/backgrounds/canossa-gatehouse.png";
import canossaGreatHall from "../assets/backgrounds/canossa-great-hall.png";
import envoysAntechamber from "../assets/backgrounds/envoys-antechamber.png";

import juniorAdvocateSprite from "../assets/characters/junior_advocate/sprites/junior-advocate-sprite-sheet.png";
import judgeHistoriaSprite from "../assets/characters/judge_historia/sprites/judge-historia-sprite-sheet.png";
import bishopAnselmSprite from "../assets/characters/bishop_anselm/sprites/bishop-anselm-sprite-sheet.png";
import agnesSprite from "../assets/characters/chapel_widow/agnes.png";
import chancellorOttoSprite from "../assets/characters/chancellor_otto/sprites/chancellor-otto-sprite-sheet.png";
import magisterCanonSprite from "../assets/characters/magister_canon/sprites/magister-canon-sprite-sheet.png";
import henrySprite from "../assets/characters/henry_iv/sprites/henry-iv-sprite-sheet.png";
import henryExpressiveSprite from "../assets/characters/henry_iv/sprites/henry-iv-expressive-sprite-sheet.png";
import gregorySprite from "../assets/characters/gregory_vii/sprites/gregory-vii-sprite-sheet.png";
import matildaSprite from "../assets/characters/countess_matilda/sprites/countess-matilda-sprite-sheet.png";
import abbotHughSprite from "../assets/characters/abbot_hugh/sprites/abbot-hugh-sprite-sheet.png";
import henryVSprite from "../assets/characters/henry_v/sprites/henry-v-sprite-sheet.png";
import calixtusSprite from "../assets/characters/calixtus_ii/sprites/calixtus-ii-sprite-sheet.png";

import castLineupOne from "../assets/characters/approval/batch-1-lineup.png";
import castLineupTwo from "../assets/characters/approval/batch-2-lineup.png";

import ringStaffPickup from "../assets/evidence/pickups/ring-and-staff-display.png";
import oathPickup from "../assets/evidence/pickups/oath-of-fealty-parchment.png";
import landsMapPickup from "../assets/evidence/pickups/bishopric-lands-map.png";
import ledgerPickup from "../assets/evidence/pickups/royal-service-ledger.png";
import dictatusPickup from "../assets/evidence/pickups/dictatus-papae-codex.png";
import henryLetterPickup from "../assets/evidence/pickups/henry-iv-sealed-letter.png";
import excommunicationPickup from "../assets/evidence/pickups/excommunication-decree.png";
import augsburgPickup from "../assets/evidence/pickups/augsburg-assembly-notice.png";
import rudolfPickup from "../assets/evidence/pickups/rudolf-anti-king-notice.png";
import concordatPickup from "../assets/evidence/pickups/concordat-draft-scroll.png";
import wormsRollPickup from "../assets/evidence/pickups/worms-subscription-roll.png";
import attestationPickup from "../assets/evidence/pickups/attestation-of-the-reform-synods.png";
import proclamationPickup from "../assets/evidence/pickups/proclamation-of-the-assemblys-righteousness.png";
import canossaOathPickup from "../assets/evidence/pickups/canossa-oath.png";
import gregoryLetterPickup from "../assets/evidence/pickups/gregory-letter.png";
import hughDepositionPickup from "../assets/evidence/pickups/hugh-deposition.png";
import chronicleLeafPickup from "../assets/evidence/pickups/chronicle-leaf.png";
import extortedPrivilegePickup from "../assets/evidence/pickups/extorted-privilege.png";
import exchangeProposalPickup from "../assets/evidence/pickups/exchange-proposal.png";
import courtRegisterPickup from "../assets/evidence/pickups/court-register.png";
import imperialMemorandumPickup from "../assets/evidence/pickups/imperial-memorandum.png";
import papalMemorandumPickup from "../assets/evidence/pickups/papal-memorandum.png";

import evidenceCardNeutral from "../assets/evidence/cards/evidence-card-neutral.png";
import evidenceCardSelected from "../assets/evidence/cards/evidence-card-selected.png";
import evidenceCardLocked from "../assets/evidence/cards/evidence-card-locked.png";
import deckFrame from "../assets/evidence/cards/deck-frame.png";

import sourceBadgeArchive from "../assets/evidence/icons/source-badge-archive.png";
import sourceBadgeImperial from "../assets/evidence/icons/source-badge-imperial.png";
import sourceBadgePapal from "../assets/evidence/icons/source-badge-papal.png";
import markerContradiction from "../assets/evidence/icons/marker-contradiction.png";
import markerImportant from "../assets/evidence/icons/marker-important.png";
import markerReadRequired from "../assets/evidence/icons/marker-read-required.png";

import codexFrame from "../assets/ui/source-reader/reader-open-codex-frame.png";
import letterFrame from "../assets/ui/source-reader/reader-imperial-letter-frame.png";
import scrollFrame from "../assets/ui/source-reader/reader-scroll-frame.png";

import type {
  BackgroundAsset,
  CharacterFrameId,
  CharacterSpriteAsset,
  EvidenceAsset,
  EvidenceCardSkinAsset,
  SourceReaderFrameAsset,
  SpriteFrame
} from "./types";

export const decorativeAssets = {
  castLineupOne,
  castLineupTwo,
  sourceBadgeArchive,
  sourceBadgeImperial,
  sourceBadgePapal,
  markerContradiction,
  markerImportant,
  markerReadRequired
};

export const backgroundAssets: Record<string, BackgroundAsset> = {
  courtMemory: {
    id: "courtMemory",
    path: courtMemory,
    sceneUse: ["dialogue", "testimony", "title"],
    alt: "A candlelit medieval court chamber prepared for historical judgment."
  },
  royalChapel: {
    id: "royalChapel",
    path: royalChapel,
    sceneUse: ["investigation", "dialogue"],
    alt: "A royal chapel with investiture objects and an oath parchment displayed on a lectern beside the altar steps."
  },
  royalChanceryAntechamber: {
    id: "royalChanceryAntechamber",
    path: royalChanceryAntechamber,
    sceneUse: ["investigation", "episode-1"],
    alt: "A royal chancery antechamber with a sealed file copy on a lectern, a bishopric lands map, and a service ledger."
  },
  wormsAssembly: {
    id: "wormsAssembly",
    path: wormsAssembly,
    sceneUse: ["investigation", "episode-2"],
    alt: "The imperial assembly hall at Worms, with the subscription roll on a long table and a dispatch chest beside it."
  },
  archiveLibrary: {
    id: "archiveLibrary",
    path: archiveLibrary,
    sceneUse: ["investigation", "dialogue", "episode-2"],
    alt: "A medieval archive library with a clasped codex on a reading stand, chained shelves, and a scholar's worktable."
  },
  recordsAnnex: {
    id: "recordsAnnex",
    path: recordsAnnex,
    sceneUse: ["investigation", "episode-2"],
    alt: "The court's records office: a petition ledger, a seal press, shelved verdicts, and a splendidly sealed proclamation on display."
  },
  canossaCourtyard: {
    id: "canossaCourtyard",
    path: canossaCourtyard,
    sceneUse: ["investigation", "dialogue", "episode-3"],
    alt: "The snowy inner courtyard at Canossa: a small cross-marked chapel door, a swept patch of ground, a packed traveling altar, a patient mule, and a writing desk under a lean-to."
  },
  canossaGatehouse: {
    id: "canossaGatehouse",
    path: canossaGatehouse,
    sceneUse: ["investigation", "episode-3"],
    alt: "The great gate of Canossa from outside: snow drifted against iron-studded doors, arrow loops in the wall, a cold brazier, a courier's satchel, and a fine document case on a stone bench."
  },
  canossaGreatHall: {
    id: "canossaGreatHall",
    path: canossaGreatHall,
    sceneUse: ["investigation", "dialogue", "episode-3"],
    alt: "The great hall of Countess Matilda: a blazing hearth, a map-covered table, a letter-slot cabinet, sorted correspondence bundles, and a seal-and-wax writing station."
  },
  wormsSettlement: {
    id: "wormsSettlement",
    path: wormsSettlement,
    sceneUse: ["investigation", "dialogue", "testimony", "settlement", "episode-4", "summary"],
    alt: "A settlement chamber prepared for negotiation."
  },
  envoysAntechamber: {
    id: "envoysAntechamber",
    path: envoysAntechamber,
    sceneUse: ["investigation", "dialogue", "episode-4"],
    alt: "A small stone antechamber with two facing benches, a shared fireplace, an abandoned chess game, and imperial and papal dispatch pouches hung on opposite walls."
  }
};

const frame = (
  column: number,
  row: number,
  width: number,
  height: number,
  alt: string
): SpriteFrame => ({
  x: column * width,
  y: row * height,
  width,
  height,
  anchorX: 0.5,
  anchorY: 1,
  column,
  row,
  alt
});

const sharedFrames = (width = 512, height = 512): Record<CharacterFrameId, SpriteFrame> => ({
  neutral: frame(0, 0, width, height, "Neutral courtroom portrait."),
  thoughtful: frame(1, 0, width, height, "Thoughtful courtroom portrait."),
  stern: frame(2, 0, width, height, "Stern courtroom portrait."),
  startled: frame(0, 1, width, height, "Startled courtroom portrait."),
  humbled: frame(1, 1, width, height, "Humbled courtroom portrait."),
  confident: frame(2, 1, width, height, "Confident courtroom portrait."),
  defensive: frame(0, 1, width, height, "Defensive courtroom portrait."),
  formal: frame(2, 1, width, height, "Formal courtroom portrait."),
  proud: frame(2, 1, width, height, "Proud courtroom portrait."),
  dismissive: frame(2, 0, width, height, "Dismissive courtroom portrait."),
  amused: frame(1, 0, width, height, "Amused courtroom portrait."),
  shaken: frame(0, 1, width, height, "Shaken courtroom portrait."),
  composed: frame(2, 1, width, height, "Composed courtroom portrait."),
  angry: frame(0, 1, width, height, "Angry courtroom portrait."),
  dry: frame(1, 0, width, height, "Dry courtroom portrait."),
  quiet: frame(1, 1, width, height, "Quiet courtroom portrait."),
  calm: frame(0, 0, width, height, "Calm courtroom portrait."),
  warm: frame(1, 0, width, height, "Warm courtroom portrait."),
  gentle: frame(1, 1, width, height, "Gentle courtroom portrait."),
  firm: frame(2, 0, width, height, "Firm courtroom portrait.")
});

const spriteAsset = (
  id: string,
  characterId: string,
  path: string,
  sheetWidth = 1536,
  sheetHeight = 1024
): CharacterSpriteAsset => {
  const width = sheetWidth / 3;
  const height = sheetHeight / 2;
  return {
    id,
    characterId,
    path,
    sheetWidth,
    sheetHeight,
    columns: 3,
    rows: 2,
    frameWidth: width,
    frameHeight: height,
    frames: sharedFrames(width, height)
  };
};

// Henry's six Episode 2 expressions live on a second sheet; each frame
// carries a path override so the base sheet keeps the canonical poses.
const henryExpressiveFrame = (column: number, row: number, alt: string): SpriteFrame => ({
  ...frame(column, row, 512, 512, alt),
  path: henryExpressiveSprite
});

const henrySpriteAsset: CharacterSpriteAsset = (() => {
  const base = spriteAsset("henry-iv-sheet", "henry_iv", henrySprite);
  return {
    ...base,
    frames: {
      ...base.frames,
      proud: henryExpressiveFrame(0, 0, "Proud courtroom portrait."),
      dismissive: henryExpressiveFrame(1, 0, "Dismissive courtroom portrait."),
      amused: henryExpressiveFrame(2, 0, "Amused courtroom portrait."),
      shaken: henryExpressiveFrame(0, 1, "Shaken courtroom portrait."),
      composed: henryExpressiveFrame(1, 1, "Composed courtroom portrait."),
      angry: henryExpressiveFrame(2, 1, "Angry courtroom portrait.")
    }
  };
})();

export const characterSpriteAssets: Record<string, CharacterSpriteAsset> = {
  agnes: {
    id: "agnes-kneeling", characterId: "agnes", path: agnesSprite,
    sheetWidth: 1024, sheetHeight: 1536, frameWidth: 1024, frameHeight: 1536,
    columns: 1, rows: 1,
    frames: { neutral: frame(0, 0, 1024, 1536, "Kneeling in prayer by the chapel aisle.") }
  },
  junior_advocate: spriteAsset("junior-advocate-sheet", "junior_advocate", juniorAdvocateSprite),
  judge_historia: spriteAsset("judge-historia-sheet", "judge_historia", judgeHistoriaSprite),
  bishop_anselm: spriteAsset("bishop-anselm-sheet", "bishop_anselm", bishopAnselmSprite, 1402, 1024),
  chancellor_otto: spriteAsset("chancellor-otto-sheet", "chancellor_otto", chancellorOttoSprite),
  magister_canon: spriteAsset("magister-canon-sheet", "magister_canon", magisterCanonSprite),
  henry_iv: henrySpriteAsset,
  gregory_vii: spriteAsset("gregory-vii-sheet", "gregory_vii", gregorySprite),
  countess_matilda: spriteAsset("countess-matilda-sheet", "countess_matilda", matildaSprite),
  abbot_hugh: spriteAsset("abbot-hugh-sheet", "abbot_hugh", abbotHughSprite),
  henry_v: spriteAsset("henry-v-sheet", "henry_v", henryVSprite),
  calixtus_ii: spriteAsset("calixtus-ii-sheet", "calixtus_ii", calixtusSprite)
};

export const evidenceAssets: Record<string, EvidenceAsset> = {
  canossaOath: {
    id: "canossaOath",
    pickupPath: canossaOathPickup,
    inspectPath: canossaOathPickup,
    iconPath: canossaOathPickup,
    alt: "A formal sworn undertaking bearing two large sureties' seals and a smaller third."
  },
  gregoryLetter: {
    id: "gregoryLetter",
    pickupPath: gregoryLetterPickup,
    inspectPath: gregoryLetterPickup,
    iconPath: gregoryLetterPickup,
    alt: "A sober papal letter with a hanging seal on plaited cords."
  },
  hughDeposition: {
    id: "hughDeposition",
    pickupPath: hughDepositionPickup,
    inspectPath: hughDepositionPickup,
    iconPath: hughDepositionPickup,
    alt: "A plain monkish scroll with a single seal and a worn leather tie."
  },
  chronicleLeaf: {
    id: "chronicleLeaf",
    pickupPath: chronicleLeafPickup,
    inspectPath: chronicleLeafPickup,
    iconPath: chronicleLeafPickup,
    alt: "An ornate illuminated manuscript leaf, gold-touched, with a miniature of a kneeling king."
  },
  wormsRoll: {
    id: "wormsRoll",
    pickupPath: wormsRollPickup,
    inspectPath: wormsRollPickup,
    iconPath: wormsRollPickup,
    alt: "A wide parchment roll dense with signatures, sealed many times along its lower edge."
  },
  attestation: {
    id: "attestation",
    pickupPath: attestationPickup,
    inspectPath: attestationPickup,
    iconPath: attestationPickup,
    alt: "A neat scholar's scroll with dated margin notations and a single modest seal."
  },
  proclamation: {
    id: "proclamation",
    pickupPath: proclamationPickup,
    inspectPath: proclamationPickup,
    iconPath: proclamationPickup,
    alt: "An ornate proclamation with a great red wax seal and gilded border flourishes."
  },
  ringStaff: {
    id: "ringStaff",
    pickupPath: ringStaffPickup,
    inspectPath: ringStaffPickup,
    iconPath: ringStaffPickup,
    alt: "A bishop's ring and staff displayed together."
  },
  oathFealty: {
    id: "oathFealty",
    pickupPath: oathPickup,
    inspectPath: oathPickup,
    iconPath: oathPickup,
    alt: "A sealed parchment representing an oath of fealty."
  },
  bishopricLands: {
    id: "bishopricLands",
    pickupPath: landsMapPickup,
    inspectPath: landsMapPickup,
    iconPath: landsMapPickup,
    alt: "A map showing the lands attached to a bishopric."
  },
  royalServiceLedger: {
    id: "royalServiceLedger",
    pickupPath: ledgerPickup,
    inspectPath: ledgerPickup,
    iconPath: ledgerPickup,
    alt: "A royal ledger recording services and obligations."
  },
  dictatusPapae: {
    id: "dictatusPapae",
    pickupPath: dictatusPickup,
    inspectPath: dictatusPickup,
    iconPath: dictatusPickup,
    alt: "A closed codex representing a papal reform document."
  },
  henryLetter: {
    id: "henryLetter",
    pickupPath: henryLetterPickup,
    inspectPath: henryLetterPickup,
    iconPath: henryLetterPickup,
    alt: "A sealed royal letter."
  },
  excommunication: {
    id: "excommunication",
    pickupPath: excommunicationPickup,
    inspectPath: excommunicationPickup,
    iconPath: excommunicationPickup,
    alt: "A sealed decree document."
  },
  augsburgNotice: {
    id: "augsburgNotice",
    pickupPath: augsburgPickup,
    inspectPath: augsburgPickup,
    iconPath: augsburgPickup,
    alt: "A parchment notice for an assembly."
  },
  rudolfNotice: {
    id: "rudolfNotice",
    pickupPath: rudolfPickup,
    inspectPath: rudolfPickup,
    iconPath: rudolfPickup,
    alt: "A tall notice naming a rival king."
  },
  concordatDraft: {
    id: "concordatDraft",
    pickupPath: concordatPickup,
    inspectPath: concordatPickup,
    iconPath: concordatPickup,
    alt: "A scroll representing a draft settlement."
  },
  extortedPrivilege: {
    id: "extortedPrivilege",
    pickupPath: extortedPrivilegePickup,
    inspectPath: extortedPrivilegePickup,
    iconPath: extortedPrivilegePickup,
    alt: "A suspiciously pristine imperial privilege on gilded rollers, its seal unbroken and its margins untouched."
  },
  exchangeProposal: {
    id: "exchangeProposal",
    pickupPath: exchangeProposalPickup,
    inspectPath: exchangeProposalPickup,
    iconPath: exchangeProposalPickup,
    alt: "Working pages dense with annotations and red cross-outs, corrected past the point of legibility."
  },
  courtRegister: {
    id: "courtRegister",
    pickupPath: courtRegisterPickup,
    inspectPath: courtRegisterPickup,
    iconPath: courtRegisterPickup,
    alt: "A heavy leather-bound register with brass corners, closed under the court's red seal."
  },
  imperialMemorandum: {
    id: "imperialMemorandum",
    pickupPath: imperialMemorandumPickup,
    inspectPath: imperialMemorandumPickup,
    iconPath: imperialMemorandumPickup,
    alt: "A parchment packet bound in dark leather cords under an eagle seal."
  },
  papalMemorandum: {
    id: "papalMemorandum",
    pickupPath: papalMemorandumPickup,
    inspectPath: papalMemorandumPickup,
    iconPath: papalMemorandumPickup,
    alt: "A parchment packet tied with pale rope under a crossed-keys seal."
  }
};

export const evidenceCardSkins: EvidenceCardSkinAsset = {
  neutralPath: evidenceCardNeutral,
  selectedPath: evidenceCardSelected,
  lockedPath: evidenceCardLocked,
  panelPath: deckFrame
};

export const sourceReaderFrames: Record<SourceReaderFrameAsset["artifactType"], SourceReaderFrameAsset> = {
  codex: {
    artifactType: "codex",
    path: codexFrame,
    // Both pages, inside the gilt borders: left page 26.5–48.5%, right page
    // 54–76%. The text flows in two columns with the spine in the gap.
    textSafeArea: { leftPct: 26.5, topPct: 18, widthPct: 49.5, heightPct: 48 },
    twoPageGapPct: 11.1
  },
  letter: {
    artifactType: "letter",
    path: letterFrame,
    // Below the crest and above the broken seal.
    textSafeArea: { leftPct: 23, topPct: 25, widthPct: 54, heightPct: 43 }
  },
  scroll: {
    artifactType: "scroll",
    path: scrollFrame,
    // Inside the gilt rule, clear of the seal at lower right.
    textSafeArea: { leftPct: 22, topPct: 17, widthPct: 56, heightPct: 58 }
  }
};

export function getBackgroundAsset(id: string): BackgroundAsset {
  return backgroundAssets[id] ?? backgroundAssets.courtMemory;
}

export function getEvidenceAsset(id: string): EvidenceAsset | undefined {
  return evidenceAssets[id];
}

export function getCharacterSpriteAsset(characterId: string): CharacterSpriteAsset | undefined {
  return characterSpriteAssets[characterId];
}

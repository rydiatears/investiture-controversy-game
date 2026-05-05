import type { Scene, SettlementClause } from "./types";

export const settlementClauses: SettlementClause[] = [
  {
    id: "renounce_ring_staff",
    text: "The emperor renounces investiture through ring and staff.",
    historicallyCorrect: true,
    category: "spiritual",
    explanation:
      "Correct. The settlement removed the emperor's use of the ring and staff, which symbolized spiritual office."
  },
  {
    id: "canonical_election",
    text: "Bishops and abbots shall receive canonical election and free consecration.",
    historicallyCorrect: true,
    category: "spiritual",
    explanation:
      "Correct. Church procedure and consecration were central to the settlement."
  },
  {
    id: "emperor_presence",
    text: "Elections in the German kingdom may occur in the emperor's presence.",
    historicallyCorrect: true,
    category: "secular",
    explanation:
      "Correct. The emperor retained a limited role in German elections."
  },
  {
    id: "secular_regalia",
    text: "The elected bishop may receive secular regalia from the emperor.",
    historicallyCorrect: true,
    category: "secular",
    explanation:
      "Correct. The settlement preserved a secular side to the office."
  },
  {
    id: "emperor_ring_staff",
    text: "The emperor may still invest bishops with ring and staff.",
    historicallyCorrect: false,
    category: "overreach",
    explanation:
      "Incorrect. This preserves the central practice that the settlement restricted."
  },
  {
    id: "pope_direct_appointments",
    text: "The pope appoints every bishop directly without local election.",
    historicallyCorrect: false,
    category: "overreach",
    explanation:
      "Incorrect. This is too centralized and does not match the settlement."
  },
  {
    id: "no_emperor_role",
    text: "The emperor has no role at all in bishoprics.",
    historicallyCorrect: false,
    category: "overreach",
    explanation:
      "Incorrect. The compromise preserved a secular role for the emperor."
  }
];

export const scenes: Scene[] = [
  {
    id: "opening",
    title: "Court of Historical Memory",
    mode: "dialogue",
    lines: [
      {
        speakerId: "judge_historia",
        text:
          "This court convenes to examine the dispute over bishops, rings, staffs, kings, popes, and several centuries of paperwork nobody filed neatly."
      },
      {
        speakerId: "judge_historia",
        text:
          "Your task is not to choose a favorite side. Your task is to identify what the evidence proves."
      },
      {
        speakerId: "player",
        text: "Then we begin with the bishop?"
      },
      {
        speakerId: "judge_historia",
        text:
          "Yes. If you understand why a bishop mattered to a king, the whole controversy becomes much less mysterious."
      }
    ]
  },
  {
    id: "episode_1_intro",
    title: "Episode 1: The Bishop's Ring",
    mode: "dialogue",
    lines: [
      {
        speakerId: "bishop_anselm",
        emotion: "neutral",
        text:
          "I am Bishop Anselm of Fictionalburg. I care for souls, teach the faithful, and administer the Church's rites."
      },
      {
        speakerId: "chancellor_otto",
        text:
          "And, on rare occasions, he also manages lands, receives income, advises rulers, hosts royal officials, and owes service. Rare occasions."
      },
      {
        speakerId: "bishop_anselm",
        emotion: "nervous",
        text: "The chancellor has an unfortunate talent for making rare occasions sound routine."
      }
    ]
  },
  {
    id: "episode_1_testimony",
    title: "Cross-Examination: The Bishop's Office",
    mode: "testimony",
    witnessId: "bishop_anselm",
    testimony: [
      {
        id: "anselm_1",
        speakerId: "bishop_anselm",
        text: "The king's ceremony is only symbolic. Nothing political happens when I receive the ring and staff.",
        pressText:
          "Bishop Anselm admits the ring and staff are symbols of office, but he avoids saying what kind of office is at stake.",
        contradiction: {
          evidenceIds: ["oath_fealty", "bishopric_lands"],
          successText:
            "The evidence shows that the office carried political obligations. The ceremony was not merely decorative.",
          failureHint:
            "Look for evidence that connects the bishop to land, service, or loyalty.",
          scoreDelta: { clarity: 2, sourceUse: 2 }
        }
      },
      {
        id: "anselm_2",
        speakerId: "bishop_anselm",
        text: "A bishop's lands are spiritually meaningful, but they are not useful to royal power.",
        pressText:
          "The bishop speaks carefully. He does not deny that bishoprics have income or duties.",
        contradiction: {
          evidenceIds: ["royal_service_ledger", "bishopric_lands"],
          successText:
            "The lands and services attached to bishoprics explain why rulers cared so much about appointments.",
          failureHint:
            "Find the evidence showing practical obligations and resources.",
          scoreDelta: { clarity: 2, sourceUse: 1 }
        }
      },
      {
        id: "anselm_3",
        speakerId: "bishop_anselm",
        text: "So the controversy is easy: one side wanted religion, the other side wanted politics.",
        pressText:
          "That answer is tidy. Suspiciously tidy. Medieval Europe has objected to being made tidy.",
        contradiction: {
          evidenceIds: ["concordat_draft", "ring_staff"],
          successText:
            "The real issue was the overlap. Bishops had spiritual authority and secular responsibilities at the same time.",
          failureHint:
            "Use evidence that shows the controversy involved both spiritual symbols and practical authority.",
          scoreDelta: { nuance: 2, clarity: 1 }
        }
      }
    ]
  },
  {
    id: "episode_1_reflection",
    title: "Reflection: Why the Ring Mattered",
    mode: "reflection",
    summary:
      "Episode 1 shows why lay investiture was politically explosive. A bishop was not just a private religious teacher. He could hold lands, income, rights, and obligations that mattered to kings and emperors. That dual role made the ring and staff more than decoration."
  },
  {
    id: "episode_4_settlement",
    title: "Episode 4: The Concordat Clause",
    mode: "settlement",
    clauses: settlementClauses
  },
  {
    id: "final_reflection",
    title: "Final Reflection",
    mode: "reflection",
    summary:
      "The Concordat of Worms did not erase the overlap between Church and empire, but it drew a practical distinction. Spiritual investiture belonged to the Church. Secular regalia remained tied to imperial authority. The compromise worked because it admitted that bishops stood in both worlds."
  }
];

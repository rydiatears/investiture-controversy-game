import type { TestimonyStatement } from "./types";

// Episode 4 hearing: press-only statements — no contradictions, no
// presenting. The era of breaking testimony ended at Canossa; pressing
// distinguishes each side's stated maximum from its actual red line.
// See docs/episode4_content_spec.md §3.

export const episodeFourHenryVStatements: TestimonyStatement[] = [
  {
    id: "ep4-statement-henry-v",
    speakerId: "henry_v",
    text:
      "My father and grandfather gave ring and staff. I held Pope Paschal prisoner and got that right in writing. A year later the grant was worthless. I want a peace that will last. Must I give up everything my house has held?",
    pressFeedbackLines: [
      {
        id: "ep4-press-hv-advocate-1",
        speakerId: "junior_advocate",
        text: "Everything, Majesty? Is it the ring you need, or the promise that went with it?"
      },
      {
        id: "ep4-press-hv-henry-1",
        speakerId: "henry_v",
        frameId: "composed",
        text:
          "When my father gave a man the staff, he knew who would answer for the lands. Take that moment away and when do I hear the promise?"
      },
      {
        id: "ep4-press-hv-advocate-2",
        speakerId: "junior_advocate",
        text: "Suppose you gave the lands by another sign?"
      },
      {
        id: "ep4-press-hv-henry-2",
        speakerId: "henry_v",
        frameId: "quiet",
        text:
          "A scepter, perhaps? I could give up the ring if the man who receives the lands still owes the service that goes with them. Even an emperor has to find a roof when he travels, Advocate."
      },
      {
        id: "ep4-press-hv-advocate-3",
        speakerId: "junior_advocate",
        text: "And if the Church elects the bishop freely?"
      },
      {
        id: "ep4-press-hv-henry-3",
        speakerId: "henry_v",
        frameId: "formal",
        text:
          "Then let me be there in the German kingdom. If two men claim the same see, to which shall I grant the lands? Give me the bishops’ counsel. I do not need to choose their shepherd."
      }
    ]
  }
];

export const episodeFourCalixtusStatements: TestimonyStatement[] = [
  {
    id: "ep4-statement-calixtus",
    speakerId: "calixtus_ii",
    text:
      "Imagine an empty see. Two men come to the electors, one with a purse and one with the emperor’s command. Tell me, Advocate, how free are those men to choose a shepherd?",
    pressFeedbackLines: [
      {
        id: "ep4-press-cx-advocate-1",
        speakerId: "junior_advocate",
        text: "What would you put in the grant to protect them, Holiness?"
      },
      {
        id: "ep4-press-cx-calixtus-1",
        speakerId: "calixtus_ii",
        frameId: "composed",
        text: "A free election according to the law of the Church, without simony or violence. Freedom to consecrate the man chosen."
      },
      {
        id: "ep4-press-cx-advocate-2",
        speakerId: "junior_advocate",
        text: "And the ring and staff?"
      },
      {
        id: "ep4-press-cx-calixtus-2",
        speakerId: "calixtus_ii",
        frameId: "stern",
        text:
          "The emperor must lay them down. When a bishop takes the staff, he takes up the care of Christ’s flock. No prince can give him that charge."
      },
      {
        id: "ep4-press-cx-advocate-3",
        speakerId: "junior_advocate",
        text: "Must the emperor stay away altogether? Who gives the bishop his lands?"
      },
      {
        id: "ep4-press-cx-calixtus-3",
        speakerId: "calixtus_ii",
        frameId: "quiet",
        text:
          "Let him come in peace and witness the election. Let him grant the rights of the crown with his scepter. He may even aid the better claim in a dispute, guided by the bishops. Put that in your draft, and bring it to me."
      }
    ]
  }
];

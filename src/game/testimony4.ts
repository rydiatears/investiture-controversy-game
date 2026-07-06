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
      "My father knelt in snow, and died excommunicate anyway. I will not repeat his pilgrimage. The crown's position is the position of eight generations: the bishops of the empire are invested by the emperor, ring and staff, according to the custom of my ancestors. That is my price for any peace — everything my house has held.",
    pressFeedbackLines: [
      {
        id: "ep4-press-hv-advocate-1",
        speakerId: "junior_advocate",
        text: "Everything, Majesty. The ceremony and what stands behind it alike?"
      },
      {
        id: "ep4-press-hv-henry-1",
        speakerId: "henry_v",
        frameId: "composed",
        text:
          "The ceremony IS what stands behind it. Take the ring from my hand and the bond goes with it — so my grandfather held, and his father."
      },
      {
        id: "ep4-press-hv-advocate-2",
        speakerId: "junior_advocate",
        text: "And so Your Majesty holds?"
      },
      {
        id: "ep4-press-hv-henry-2",
        speakerId: "henry_v",
        frameId: "quiet",
        text:
          "...I hold a kingdom, Advocate, which is a heavier thing than a theory. A king can live without handing a man a ring. He cannot live without knowing the man is his — sworn, bound, and answerable for the lands he holds. Find me that certainty in some other hand's ceremony, and we may speak of rings."
      },
      {
        id: "ep4-press-hv-advocate-3",
        speakerId: "junior_advocate",
        text: "And elections, Majesty? If the church chooses freely?"
      },
      {
        id: "ep4-press-hv-henry-3",
        speakerId: "henry_v",
        frameId: "formal",
        text:
          "Then let it choose where I can see it. A king who learns his bishops' names from couriers is a king already losing. I do not need to pick the man. I need to be in the room."
      }
    ]
  }
];

export const episodeFourCalixtusStatements: TestimonyStatement[] = [
  {
    id: "ep4-statement-calixtus",
    speakerId: "calixtus_ii",
    text:
      "I opposed softer men than myself when they weighed compromise — ask anyone who attended a council I sat in. The Church's position: elections free, consecrations free, no lay hand upon ring or staff — and, if God is good, no lay shadow across the church door at all. That is what I would have carved in stone, in my years as counsel.",
    pressFeedbackLines: [
      {
        id: "ep4-press-cx-advocate-1",
        speakerId: "junior_advocate",
        text: "Would have, Holiness. And now?"
      },
      {
        id: "ep4-press-cx-calixtus-1",
        speakerId: "calixtus_ii",
        frameId: "composed",
        text: "Stone was my counsel when I was counsel. A shepherd learns what the flock can carry."
      },
      {
        id: "ep4-press-cx-advocate-2",
        speakerId: "junior_advocate",
        text: "Then which of the carvings survive? The signs?"
      },
      {
        id: "ep4-press-cx-calixtus-2",
        speakerId: "calixtus_ii",
        frameId: "stern",
        text:
          "All three of the first — election, consecration, the signs. Those are not mine to trade; they were bought at a price I did not pay and will not refund. The ring is Christ's, Advocate. That carving survives me."
      },
      {
        id: "ep4-press-cx-advocate-3",
        speakerId: "junior_advocate",
        text: "And the shadow across the door — the king in the room, the lands from his hand?"
      },
      {
        id: "ep4-press-cx-calixtus-3",
        speakerId: "calixtus_ii",
        frameId: "quiet",
        text:
          "...The pasture has always had more than one gate. If a draft can let the king stand at his gate without reaching through mine — bring me that draft. I will read it twice, denounce it once, and sign it."
      }
    ]
  }
];

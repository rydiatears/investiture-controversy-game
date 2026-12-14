import CharacterSprite from "./CharacterSprite";
import { getBackgroundAsset, getEvidenceAsset } from "../game/assets";
import { getSourceDocument } from "../game/sources";
import { chronology, letterChoices, petitionClaims, wormsStage } from "../game/worms";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";
import "./worms.css";

type Props = { state: GameState; dispatch: React.Dispatch<GameAction> };
const backdrop = (id: string) => ({ backgroundImage: `url(${getBackgroundAsset(id).path})` });

export default function WormsCaseView(props: Props) {
  const stage = wormsStage(props.state);
  if (stage === "chronology") return <Chronology {...props} />;
  if (stage === "judgment" || stage === "entered") return <Petition {...props} />;
  return <RoyalLetter {...props} />;
}

function Chronology({ state, dispatch }: Props) {
  const { order, misplaced } = state.worms;
  const complete = order.length === chronology.length;
  const hints = [
    "Start before Henry’s birth. Which inquiry did a different pope conduct?",
    "The register was already in Rome when the letters left Worms.",
    "Gregory was answering a challenge. What came to Rome before he pronounced sentence?",
    "Look for the event that followed the bishops’ protest."
  ];
  return (
    <section className="scene-frame anselm-stage" style={backdrop("archiveLibrary")}>
      <article className="charter worms-archive">
        <p className="eyebrow">The archive · Clerk’s notes</p>
        <h1>Which came first?</h1>
        <p>Henry says Gregory invented reform to unseat him. Put the clerk’s notes in order, earliest first. Tap a date to revise it and the entries that follow.</p>
        <p className="worms-next" role="status">{complete ? "All four notes placed. Check the register below." : `Choose the note for ${chronology[order.length].date}.`}</p>
        <div className="worms-columns">
          <div className="worms-slips">
            {[2, 0, 3, 1].map(i => {
              const card = chronology[i];
              const index = order.indexOf(card.id);
              return <button key={card.id} disabled={index >= 0} className="worms-slip"
                onClick={() => dispatch({ type: "PLACE_EVENT", event: card.id })}>
                <img alt="" src={getEvidenceAsset(card.asset)?.iconPath}/>
                <span><strong>{card.title}</strong>{card.clue}</span>
                <b>{index >= 0 ? index + 1 : "+"}</b>
              </button>;
            })}
          </div>
          <div className="worms-register">
            <p className="eyebrow">Court register · {order.length} of 4</p>
            {chronology.map((slot, i) => {
              const card = chronology.find(c => c.id === order[i]);
              return <button key={slot.id} disabled={!card} className={misplaced === i ? "wrong-date" : ""}
                onClick={() => dispatch({ type: "REVISE_ORDER", index: i })}>
                <strong>{slot.date}</strong>
                <span>{card?.title ?? (i === order.length ? "Choose the next note" : "—")}</span>
                {card && <b aria-hidden="true">↶</b>}
              </button>;
            })}
            {misplaced !== undefined && <p className="worms-hint" role="status">{hints[misplaced]} Tap {chronology[misplaced].date} to revise.</p>}
            <button disabled={!complete || misplaced !== undefined} onClick={() => dispatch({ type: "CHECK_ORDER" })}>Check the chronology</button>
          </div>
        </div>
      </article>
    </section>
  );
}

function RoyalLetter({ state, dispatch }: Props) {
  const { passage, argument, ending } = state.worms;
  const source = getSourceDocument("ep2-src-letter")!;
  const selected = source.excerpt.find(line => line.id === passage);
  const answer = letterChoices.find(choice => choice.id === argument);
  const answered = ending === "answered";
  const reading = ending === "letter";
  return (
    <section className="scene-frame testimony-scene worms-letter" style={backdrop("courtMemory")}>
      <div className="testimony-character">
        <CharacterSprite characterId="henry_iv" frameId={answered ? "shaken" : answer || reading && selected ? "amused" : reading ? "proud" : "angry"}/>
      </div>
      <article className="testimony-panel">
        <p className="eyebrow">Henry IV · One last demand</p>
        <h1>{answered ? "The king yields a word" : "“Read my letter aloud.”"}</h1>
        {reading ? <>
          <p>“You have heard Rome’s claims. Now let the clerk read what I wrote at Worms.”</p>
          <p>The clerk has written <em>an anointed king can never be deposed</em> in his summary. Henry reaches for the seal.</p>
          <p className="eyebrow">Worms · January 1076 · Adapted letter</p>
          <h3>Which passage calls “never” into question?</h3>
          {source.excerpt.map(line => <button className="worms-passage" key={line.id}
            aria-pressed={line.id === passage} onClick={() => dispatch({ type: "CITE_HENRY", passage: line.id })}>
            {line.text}
          </button>)}
          {selected && <p role="status" className="reply-note">{passage === "letter-1"
            ? "Henry · “You have read my greeting. Read on. What did I write about losing a crown?”"
            : "Henry · “That is what I ordered Gregory to do. You were asking about my throne.”"}</p>}
        </> : <>
          <blockquote>{selected?.text}</blockquote>
          {answered ? <>
          <p className="reply-note">Advocate · “Your letter says <strong>unless</strong>, Majesty. Your clerk left that word out. Shall we put it back?”</p>
            <p>Henry looks down at his seal. “Keep it. And keep the rest. I have confessed no breach of faith.”</p>
            <p>Historia · “Agreed. The exception stands. The letter alone cannot tell us who may judge such a case.”</p>
            <button onClick={() => dispatch({ type: "RESUME_RULING" })}>Hear the ruling</button>
          </> : <>
            <h3>Henry turns on you. “Tell this court exactly what I conceded.”</h3>
            {letterChoices.map(option => <button key={option.id} className="worms-passage" aria-pressed={option.id === argument}
              onClick={() => dispatch({ type: "DEFEND_READING", argument: option.id })}>{option.label}</button>)}
            {answer && <p role="status" className="reply-note">Henry · “{answer.response}”</p>}
          </>}
        </>}
      </article>
    </section>
  );
}

function Petition({ state, dispatch }: Props) {
  const file = state.worms;
  const entered = file.ending === "entered";
  const record = state.contradictionResolutionsByEpisode["episode-2"] ?? {};
  const partial = Object.values(record).filter(v => v === "partial").length;
  const recovered = file.missed.length || file.reopened.length || file.corrected;
  return (
    <section className="scene-frame anselm-stage" style={backdrop(entered ? "canossaGatehouse" : "wormsAssembly")}>
      <article className={`charter worms-petition ${entered ? "entered" : ""}`}>
        <p className="eyebrow">Court of Historical Memory · Case II</p>
        <h1>{entered ? "The petition is amended" : "The king’s petition"}</h1>
        <p>{entered ? "The clerk lifts his pen. A courier is waiting at the door." : "These are the claims Henry asked the court to seal. Review your findings, then enter the corrections."}</p>
        {petitionClaims.map(row => {
          const full = record[row.id] === "full";
          return <div key={row.id} className={full ? "worms-correction" : "worms-correction unresolved"}>
            <span>{full ? "Answered" : "Partial"}</span>
            <div><b>{row.claim}</b><p>{full ? row.full : row.partial}</p></div>
          </div>;
        })}
        <div className="worms-correction">
          <span>Amended</span>
          <div><b>A king can never be deposed.</b><p>Henry himself allowed an exception for straying from the faith.</p></div>
        </div>
        {entered ? <>
          <div className="dispatch-snow">
            <p className="eyebrow">Otto · {partial ? "A narrower case" : recovered ? "A hard-won ruling" : "Every claim answered"}</p>
            <p>{partial ? "“You left some matters open. Good. The man who pretends he knows every motive will be useless to me at Canossa.”" : recovered
              ? "“You knew when to change your argument, Advocate. Now the king has to change his. Pack a warm cloak.”"
              : "“You made a king answer to his own handwriting. I wonder what you’ll make of his footprints in the snow.”"}</p>
          </div>
          <button onClick={() => dispatch({ type: "ADVANCE_DIALOGUE" })}>Read the reflection</button>
        </> : <button onClick={() => dispatch({ type: "ENTER_JUDGMENT" })}>Enter the corrections</button>}
      </article>
    </section>
  );
}

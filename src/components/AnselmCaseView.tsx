import { deliveryError, destinations, mills, objections } from "../game/anselm";
import { getBackgroundAsset, getEvidenceAsset } from "../game/assets";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";
import CharacterSprite from "./CharacterSprite";
import "./anselm.css";

type Props = { state: GameState; dispatch: React.Dispatch<GameAction> };

function EstateMap({ selected }: { selected?: string }) {
  return (
    <svg className="estate-map" viewBox="0 0 420 172" role="img" aria-label="Oak and Willow mills are west of the bridge. Abbey Mill is east. The cart crossed from west to east.">
      <defs>
        <g id="watermill" stroke="#5e3923" strokeWidth="2" strokeLinejoin="round">
          <path fill="#efd39d" d="M-16 0v-18h29V0z"/>
          <path fill="#944637" d="M-21-17l18-14 21 14z"/>
          <path d="M-9 0v-10h6V0" fill="#593924"/>
          <circle cx="13" cy="-6" r="10" fill="#deb77d"/>
          <path d="M13-16V4M3-6h20M6-13l14 14M6 1l14-14"/>
        </g>
        <g id="fir" stroke="#59462d" fill="#77845b"><path d="M0 0v-7m-7 0 4-8h-2l5-11 5 11H3l4 8z"/></g>
      </defs>
      <path d="M230-10Q170 48 208 85T185 185" fill="none" stroke="#477379" strokeWidth="26"/>
      <path d="M230-10Q170 48 208 85T185 185" fill="none" stroke="#8eb3ac" strokeWidth="21"/>
      <path d="M100 46Q136 40 163 86L94 132M163 86H272L317 58" stroke="#996338" strokeWidth="3" strokeDasharray="5 4" fill="none"/>
      <path d="M182 76h53v20h-53z" fill="#976744" stroke="#543522" strokeWidth="2"/>
      <path d="M188 86h40m-7-6 7 6-7 6" stroke="#ffedbd" strokeWidth="3" fill="none"/>
      <g fontSize="13" fill="#784031" fontWeight="bold" letterSpacing="2">
        <text x="11" y="20">WEST</text><text x="361" y="20">EAST</text>
      </g>
      {[[21,99],[32,92],[43,101],[271,47],[284,40],[310,153],[322,143],[335,152],[355,145],[172,40]].map(([x,y]) =>
        <use key={x} href="#fir" x={x} y={y}/>)}
      {mills.map((mill,i) => {
        const [x,y] = [[89,49],[92,132],[331,65]][i];
        return <g key={mill.id} transform={`translate(${x} ${y})`}>
          {selected === mill.id && <ellipse cx="0" cy="-13" rx="34" ry="23" fill="#fff5b4" stroke="#992b27" strokeWidth="3"/>}
          <use href="#watermill"/>
          <text y="21" textAnchor="middle" fontSize="16" fill="#382314" fontWeight="bold">{mill.name}</text>
        </g>;
      })}
    </svg>
  );
}

export function CartPuzzle({ state: { anselm: file }, dispatch }: Props) {
  const problem = file.checked && deliveryError(file);
  return (
    <section className="scene-frame anselm-stage" style={{ backgroundImage: `url(${getBackgroundAsset("royalChanceryAntechamber").path})` }}>
      <article className="charter cart-puzzle">
        <p className="eyebrow">Chancery investigation · Fictional accounts</p>
        <h1>The missing delivery</h1>
        <p>The clerk spilled ink over two names. Use the map and service ledger to match the bridge keeper’s entry to a mill and a destination.</p>
        <blockquote>“Easter Monday. One cart went east across the bridge. Six sacks of flour. A crown painted on the side.”</blockquote>
        <div className="account-columns">
          <section>
            <h2>1 · Where did it start?</h2>
            <EstateMap selected={file.mill}/>
            <p>Each mill kept a share for the village and sent the rest of that day’s flour in one cart.</p>
            <div className="account-row"><span>Mill</span><span>Ground</span><span>Kept</span></div>
            {mills.map(mill => <button key={mill.id} className="account-row" aria-pressed={file.mill === mill.id}
              onClick={() => dispatch({ type: "TRACE_CART", field: "mill", choice: mill.id })}>
              <span>{mill.name}</span><span>{mill.ground}</span><span>{mill.kept}</span>
            </button>)}
          </section>
          <section>
            <h2>2 · Who took delivery?</h2>
            <p>The clerk recorded only flour ground that morning. Each row is one cart.</p>
            <div className="account-row"><span>Recipient</span><span>Mark</span><span>Sacks</span></div>
            {destinations.map(stop => <button key={stop.id} className="account-row" aria-pressed={file.destination === stop.id}
              onClick={() => dispatch({ type: "TRACE_CART", field: "destination", choice: stop.id })}>
              <span>{stop.name}</span><span>{stop.mark}</span><span>{stop.sacks}</span>
            </button>)}
            <div className="cart-entry">
              <p className="eyebrow">Service ledger · Easter Monday</p>
              <strong>{mills.find(m => m.id === file.mill)?.name ?? "Which mill?"} → {destinations.find(d => d.id === file.destination)?.name ?? "Which recipient?"}</strong>
              {problem && <p role="status">{problem}</p>}
            </div>
            <button disabled={!file.mill || !file.destination || file.checked} onClick={() => dispatch({ type: "CHECK_CART" })}>
              Check the entry
            </button>
          </section>
        </div>
      </article>
    </section>
  );
}

export function ReceiptChallenge({ state, dispatch }: Props) {
  const response = objections.find(o => o.id === state.anselm.objection);
  return (
    <section className="scene-frame testimony-scene receipt-scene" style={{ backgroundImage: `url(${getBackgroundAsset("courtMemory").path})` }}>
      <div className="testimony-character"><CharacterSprite characterId="bishop_anselm" frameId="confident" /></div>
      <article className="testimony-panel">
        <p className="eyebrow">A new exhibit · Fictional receipt</p>
        <h1>“A moment, Advocate.”</h1>
        <p>Bishop Anselm unfolds a slip of parchment. “You call those six sacks a debt? Read what the king’s steward signed.”</p>
        <div className="gift-note">
          <strong>Easter Monday · The king’s household</strong>
          <p>Six sacks from the bishop’s private stores at Abbey Mill. A free gift. Nothing owed.</p>
        </div>
        <p><b>Your entry</b> · Easter Monday. Six sacks from Willow Mill crossed east to the king’s household. Abbey Mill stands on the east bank.</p>
        {response && <p className="reply-note" role="status">Anselm · “{response.reply}”</p>}
        <h3>How will you test his receipt?</h3>
        <div className="receipt-actions">
          {objections.map(option => <button key={option.id} disabled={option.id === response?.id}
            onClick={() => dispatch({ type: "ANSWER_RECEIPT", choice: option.id })}>{option.label}</button>)}
        </div>
      </article>
    </section>
  );
}

const findings = [
  ["oathFealty", "The oath", "Anselm promised service for his lands."],
  ["royalServiceLedger", "The ledger", "The duty passed to his successor."],
  ["bishopricLands", "The map", "His courts owed the townspeople justice."]
];

export function SealRecord({ state, dispatch }: Props) {
  const file = state.anselm;
  const sealed = file.seal === "sealed";
  const recovered = file.missed.length + file.leads.length + (file.corrections ?? 0) > 0;
  return (
    <section className="scene-frame anselm-stage" style={{ backgroundImage: `url(${getBackgroundAsset("courtMemory").path})` }}>
      <article className="charter verdict">
        <p className="eyebrow">Court of Historical Memory · Case I</p>
        <h1>{sealed ? "The record is sealed" : "The Bishop’s Ring"}</h1>
        <div className="verdict-list">
          {findings.map(([asset, name, finding]) => <div key={name}>
            <img src={getEvidenceAsset(asset)?.iconPath} alt=""/>
            <div><strong>{name}</strong><span>{finding}</span></div>
          </div>)}
        </div>
        <p className="decree">The king could grant the lands. Christ entrusted the flock to its shepherd through the hands of the bishops.</p>
        {sealed ? <>
          <div className="seal-row">
            <div className="wax" aria-hidden="true">✠</div>
            <div>
              <p className="eyebrow">Judge Historia · {recovered ? "Case recovered" : "Three clean findings"}</p>
              <strong>{recovered ? "“You followed the evidence even when it turned against you. I’ll want you at Worms.”" :
                "“Three findings, and no correction to the record. Let us see what a king makes of you.”"}</strong>
            </div>
          </div>
          <button onClick={() => dispatch({ type: "ADVANCE_DIALOGUE" })}>Read the reflection</button>
        </> : <button onClick={() => dispatch({ type: "SEAL_RECORD" })}>Press the court seal</button>}
      </article>
    </section>
  );
}

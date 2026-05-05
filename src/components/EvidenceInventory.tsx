import { decorativeAssets, evidenceCardSkins, getEvidenceAsset, sourceReaderFrames } from "../game/assets";
import { getEvidence, getEpisodeEvidence } from "../game/evidence";
import { uiFeedback } from "../game/feedback";
import { getSourceDocument } from "../game/sources";
import type { GameAction } from "../game/state";
import type { Evidence, GameState, SourceDocument } from "../game/types";

type Props = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function EvidenceInventory({ state, dispatch }: Props) {
  const episodeId = state.currentEpisodeId;
  const unlockedIds = episodeId ? state.unlockedEvidenceIdsByEpisode[episodeId] ?? [] : [];
  const episodeEvidence = episodeId ? getEpisodeEvidence(episodeId) : [];
  const selected =
    (state.selectedEvidenceId ? getEvidence(state.selectedEvidenceId) : undefined) ??
    unlockedIds.map((id) => getEvidence(id)).find(Boolean);
  const selectedSource = selected?.sourceDocumentId ? getSourceDocument(selected.sourceDocumentId) : undefined;

  return (
    <section className="inventory-view">
      <header className="inventory-header">
        <div>
          <p className="eyebrow">Evidence Inventory</p>
          <h1>Case Deck</h1>
        </div>
        <button type="button" onClick={() => dispatch({ type: "CLOSE_INVENTORY" })}>
          Return to Scene
        </button>
      </header>

      <div className="inventory-grid">
        <div className="inventory-card-grid">
          {episodeEvidence.map((item) => {
            const unlocked = unlockedIds.includes(item.id);
            return (
              <EvidenceCard
                key={item.id}
                evidence={item}
                unlocked={unlocked}
                selected={selected?.id === item.id}
                dispatch={dispatch}
              />
            );
          })}
        </div>

        <article className="evidence-detail">
          {selected ? (
            <>
              <EvidenceDetail evidence={selected} source={selectedSource} state={state} dispatch={dispatch} />
            </>
          ) : (
            <p>{uiFeedback.inventoryEmpty}</p>
          )}
        </article>
      </div>
    </section>
  );
}

function EvidenceCard({
  evidence,
  unlocked,
  selected,
  dispatch
}: {
  evidence: Evidence;
  unlocked: boolean;
  selected: boolean;
  dispatch: React.Dispatch<GameAction>;
}) {
  const asset = getEvidenceAsset(evidence.assetId);
  const badge =
    evidence.affiliation === "imperial"
      ? decorativeAssets.sourceBadgeImperial
      : evidence.affiliation === "papal"
        ? decorativeAssets.sourceBadgePapal
        : decorativeAssets.sourceBadgeArchive;

  return (
    <button
      type="button"
      className={`inventory-evidence-card ${selected ? "selected" : ""} ${unlocked ? "" : "locked"}`}
      style={{
        backgroundImage: `url(${
          unlocked ? (selected ? evidenceCardSkins.selectedPath : evidenceCardSkins.neutralPath) : evidenceCardSkins.lockedPath
        })`
      }}
      disabled={!unlocked}
      onClick={() => {
        dispatch({ type: "SELECT_EVIDENCE", evidenceId: evidence.id });
        dispatch({ type: "INSPECT_EVIDENCE", evidenceId: evidence.id });
      }}
    >
      {unlocked && asset?.iconPath ? <img src={asset.iconPath} alt={asset.alt} /> : <span className="locked-slot" />}
      <img className="source-badge" src={badge} alt="" aria-hidden="true" />
      <strong>{unlocked ? evidence.title : "Undiscovered Evidence"}</strong>
      {unlocked ? <span>{evidence.shortDescription}</span> : null}
    </button>
  );
}

function EvidenceDetail({
  evidence,
  source,
  state,
  dispatch
}: {
  evidence: Evidence;
  source?: SourceDocument;
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
}) {
  const asset = getEvidenceAsset(evidence.assetId);
  const sourceRead = Boolean(
    source && state.currentEpisodeId && state.readSourceDocumentIdsByEpisode[state.currentEpisodeId]?.includes(source.id)
  );

  return (
    <>
      <div className="detail-topline">
        <div>
          <p className="eyebrow">Selected Evidence</p>
          <h2>{evidence.title}</h2>
        </div>
        <button type="button" onClick={() => dispatch({ type: "SELECT_EVIDENCE", evidenceId: evidence.id })}>
          Select
        </button>
      </div>
      <div className="detail-art-and-copy">
        {asset?.inspectPath ? <img src={asset.inspectPath} alt={asset.alt} /> : null}
        <div>
          <p>{evidence.inspectText}</p>
          <p className="teaching-point">{evidence.teachingPoint}</p>
          {evidence.sourceNote ? <p className="source-note">{evidence.sourceNote}</p> : null}
        </div>
      </div>
      {source ? (
        <SourceReaderPanel source={source} sourceRead={sourceRead} dispatch={dispatch} />
      ) : (
        <section className="source-placeholder">
          <h3>Artifact Note</h3>
          <p>{evidence.teachingPoint}</p>
        </section>
      )}
    </>
  );
}

function SourceReaderPanel({
  source,
  sourceRead,
  dispatch
}: {
  source: SourceDocument;
  sourceRead: boolean;
  dispatch: React.Dispatch<GameAction>;
}) {
  const frame = sourceReaderFrames[source.artifactType];

  return (
    <section className="source-reader-panel">
      <div className="reader-frame" style={{ backgroundImage: `url(${frame.path})` }}>
        <div
          className="reader-copy"
          style={{
            left: `${frame.textSafeArea.leftPct}%`,
            top: `${frame.textSafeArea.topPct}%`,
            width: `${frame.textSafeArea.widthPct}%`,
            height: `${frame.textSafeArea.heightPct}%`
          }}
        >
          <p className="eyebrow">{source.historicalDate}</p>
          <h3>{source.title}</h3>
          <p>{source.sourceNote}</p>
          <div className="source-lines">
            {source.excerpt.map((line) => (
              <p key={line.id} className={line.isKey ? "key-line" : ""}>
                {line.text}
              </p>
            ))}
          </div>
          <p className="source-note">{source.citation}</p>
        </div>
      </div>
      <div className="reader-actions">
        <p>{source.keyIdea}</p>
        <button
          type="button"
          disabled={sourceRead}
          onClick={() => dispatch({ type: "MARK_SOURCE_READ", sourceDocumentId: source.id })}
        >
          {sourceRead ? "Source Read" : "Mark Source Read"}
        </button>
      </div>
    </section>
  );
}

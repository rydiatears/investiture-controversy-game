import { useLayoutEffect, useRef, useState } from "react";
import { decorativeAssets, getEvidenceAsset, sourceReaderFrames } from "../game/assets";
import { getEvidence, getEpisodeEvidence } from "../game/evidence";
import { deliverySolved } from "../game/anselm";
import { uiFeedback } from "../game/feedback";
import { getScene } from "../game/scenes";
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
  const isCourtReview = state.inventoryReturnMode === "court";
  const currentScene = getScene(state.currentSceneId);
  const returnLabel = isCourtReview
    ? "Continue to Court"
    : currentScene?.type === "testimony"
      ? "Return to Testimony"
      : "Return to Scene";
  const selected =
    (state.selectedEvidenceId ? getEvidence(state.selectedEvidenceId) : undefined) ??
    unlockedIds.map((id) => getEvidence(id)).find(Boolean);
  const selectedSource = selected?.sourceDocumentId ? getSourceDocument(selected.sourceDocumentId) : undefined;
  const readSourceDocumentIds = episodeId ? state.readSourceDocumentIdsByEpisode[episodeId] ?? [] : [];

  return (
    <section className="inventory-view">
      <header className="inventory-header">
        <div>
          <p className="eyebrow">Evidence Inventory</p>
          <h1>Case Deck</h1>
        </div>
        <button
          type="button"
          onClick={() => dispatch(isCourtReview ? { type: "CONTINUE_TO_COURT" } : { type: "CLOSE_INVENTORY" })}
        >
          {returnLabel}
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
                sourceUnread={Boolean(
                  unlocked &&
                    item.sourceDocumentId &&
                    getSourceDocument(item.sourceDocumentId) &&
                    !readSourceDocumentIds.includes(item.sourceDocumentId)
                )}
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
  sourceUnread,
  dispatch
}: {
  evidence: Evidence;
  unlocked: boolean;
  selected: boolean;
  sourceUnread: boolean;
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
      disabled={!unlocked}
      onClick={() => {
        dispatch({ type: "SELECT_EVIDENCE", evidenceId: evidence.id });
        dispatch({ type: "INSPECT_EVIDENCE", evidenceId: evidence.id });
      }}
    >
      {unlocked && asset?.iconPath ? (
        <span
          className="inventory-evidence-icon"
          style={{ backgroundImage: `url(${asset.iconPath})` }}
          role="img"
          aria-label={asset.alt}
        />
      ) : (
        <span className="locked-slot" />
      )}
      <span className="source-badge" style={{ backgroundImage: `url(${badge})` }} aria-hidden="true" />
      {sourceUnread ? (
        <span
          className="read-required-badge"
          style={{ backgroundImage: `url(${decorativeAssets.markerReadRequired})` }}
          aria-hidden="true"
        />
      ) : null}
      <span className="inventory-evidence-copy">
        <strong>{unlocked ? evidence.title : "Undiscovered Evidence"}</strong>
        {unlocked ? <span>{evidence.shortDescription}</span> : null}
      </span>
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
          <p className="eyebrow">{source?.provenance ?? "Selected Evidence"}</p>
          <h2>{evidence.title}</h2>
        </div>
        <button type="button" onClick={() => dispatch({ type: "SELECT_EVIDENCE", evidenceId: evidence.id })}>
          Select
        </button>
      </div>
      <div className="detail-art-and-copy">
        {asset?.inspectPath ? (
          <span
            className="detail-evidence-art"
            style={{ backgroundImage: `url(${asset.inspectPath})` }}
            role="img"
            aria-label={asset.alt}
          />
        ) : null}
        <div>
          <p>{evidence.inspectText}</p>
          {evidence.id === "ep1-bishopric-lands" && (
            <p><strong>Map margin · </strong>Oak and Willow mills stand west of the bridge. Abbey Mill stands east.</p>
          )}
          {evidence.id === "ep1-royal-service-ledger" && (
            <p><strong>Easter Monday · </strong>{deliverySolved(state.anselm)
              ? "Entry restored. Six sacks from Willow Mill crossed the bridge eastward to the royal household."
              : "Six sacks of flour. The clerk has blotted out the mill and the recipient."}</p>
          )}
          <p className="teaching-point">{evidence.teachingPoint}</p>
          {source && (
            <p className="source-note">
              {source.citationUrl ? (
                <a className="source-reference" href={source.citationUrl} target="_blank" rel="noopener noreferrer">
                  {source.citation} <span aria-hidden="true">↗</span>
                </a>
              ) : source.citation}
            </p>
          )}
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
  const copyRef = useRef<HTMLDivElement>(null);
  const transcriptRef = useRef<HTMLDetailsElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  // The painted page shows the opening of the source. When the text runs
  // past it, fade the last lines and point the player to the full text.
  useLayoutEffect(() => {
    const copy = copyRef.current;
    if (!copy) return;
    const measure = () =>
      setOverflowing(copy.scrollHeight > copy.clientHeight + 2 || copy.scrollWidth > copy.clientWidth + 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(copy);
    return () => observer.disconnect();
  }, [source.id]);

  const continueReading = () => {
    const transcript = transcriptRef.current;
    if (!transcript) return;
    transcript.open = true;
    transcript.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="source-reader-panel">
      <div className="reader-frame" style={{ backgroundImage: `url(${frame.path})` }}>
        <div
          ref={copyRef}
          className={`reader-copy ${frame.twoPageGapPct ? "two-page" : ""} ${overflowing ? "is-overflowing" : ""}`}
          style={{
            left: `${frame.textSafeArea.leftPct}%`,
            top: `${frame.textSafeArea.topPct}%`,
            width: `${frame.textSafeArea.widthPct}%`,
            height: `${frame.textSafeArea.heightPct}%`,
            columnGap: frame.twoPageGapPct ? `${frame.twoPageGapPct}%` : undefined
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
        </div>
        {overflowing ? (
          <button type="button" className="reader-continue" onClick={continueReading}>
            Continue reading
          </button>
        ) : null}
      </div>
      <details ref={transcriptRef} className="source-transcript">
        <summary>Open full source text</summary>
        <div className="source-transcript-body">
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
        </div>
      </details>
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

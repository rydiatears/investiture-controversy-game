import { DismissibleNote } from "./FeedbackExchange";
import { decorativeAssets, evidenceCardSkins, getEvidenceAsset } from "../game/assets";
import { getEvidence, getEpisodeEvidence } from "../game/evidence";
import { uiFeedback } from "../game/feedback";
import { getScene } from "../game/scenes";
import { getSourceDocument } from "../game/sources";
import type { GameAction } from "../game/state";
import type { GameState } from "../game/types";

type Props = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
};

export default function EvidenceDeck({ state, dispatch }: Props) {
  const episodeId = state.currentEpisodeId;
  const unlockedIds = episodeId ? state.unlockedEvidenceIdsByEpisode[episodeId] ?? [] : [];
  const episodeEvidence = episodeId ? getEpisodeEvidence(episodeId) : [];
  const unlockedEvidence = unlockedIds.map((id) => getEvidence(id)).filter(Boolean);
  const readSourceDocumentIds = episodeId ? state.readSourceDocumentIdsByEpisode[episodeId] ?? [] : [];
  const currentScene = getScene(state.currentSceneId);
  const showDeckFeedback = Boolean(
    state.lastFeedback && state.appMode !== "testimony" && currentScene?.type !== "investigation"
  );
  const showRoomNote =
    state.appMode === "investigation" && Boolean(state.lastFeedback || state.lastFeedbackLines?.length);

  return (
    <aside className="evidence-deck" style={{ borderImageSource: `url(${evidenceCardSkins.panelPath})` }}>
      <div className="deck-header">
        <div className="deck-title-block">
          <p className="eyebrow">Evidence Deck</p>
          <h2 aria-label={`${unlockedEvidence.length} of ${episodeEvidence.length} evidence items collected`}>
            {unlockedEvidence.length}/{episodeEvidence.length}
          </h2>
        </div>
        <button type="button" onClick={() => dispatch({ type: "OPEN_INVENTORY" })}>
          Open Deck
        </button>
      </div>

      {showRoomNote ? (
        <DismissibleNote
          className="deck-room-note"
          message={state.lastFeedback}
          lines={state.lastFeedbackLines}
          onDismiss={() => dispatch({ type: "CLEAR_FEEDBACK" })}
        />
      ) : null}

      <div className="mini-card-list">
        {unlockedEvidence.length === 0 ? <p className="quiet-note">{uiFeedback.inventoryEmpty}</p> : null}
        {unlockedEvidence.map((item) => {
          if (!item) return null;
          const asset = getEvidenceAsset(item.assetId);
          const selected = state.selectedEvidenceId === item.id;
          const source = item.sourceDocumentId ? getSourceDocument(item.sourceDocumentId) : undefined;
          const sourceUnread = Boolean(source && !readSourceDocumentIds.includes(source.id));
          const badge =
            item.affiliation === "imperial"
              ? decorativeAssets.sourceBadgeImperial
              : item.affiliation === "papal"
                ? decorativeAssets.sourceBadgePapal
                : decorativeAssets.sourceBadgeArchive;

          return (
            <button
              type="button"
              key={item.id}
              className={`mini-evidence-card ${selected ? "selected" : ""}`}
              style={{
                backgroundImage: `url(${selected ? evidenceCardSkins.selectedPath : evidenceCardSkins.neutralPath})`
              }}
              onClick={() => dispatch({ type: "SELECT_EVIDENCE", evidenceId: item.id })}
            >
              {asset?.iconPath ? (
                <span
                  className="mini-evidence-icon"
                  style={{ backgroundImage: `url(${asset.iconPath})` }}
                  role="img"
                  aria-label={asset.alt}
                />
              ) : null}
              <span className="source-badge" style={{ backgroundImage: `url(${badge})` }} aria-hidden="true" />
              {sourceUnread ? (
                <span
                  className="read-required-badge"
                  style={{ backgroundImage: `url(${decorativeAssets.markerReadRequired})` }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="mini-evidence-title">{item.title}</span>
            </button>
          );
        })}
      </div>
      {showDeckFeedback ? <p className="deck-feedback">{state.lastFeedback}</p> : null}
    </aside>
  );
}

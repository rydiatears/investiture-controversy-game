import assert from "node:assert/strict";
import { createServer } from "vite";

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const stateModule = await server.ssrLoadModule("/src/game/state.ts");
  const scenesModule = await server.ssrLoadModule("/src/game/scenes.ts");
  const evidenceModule = await server.ssrLoadModule("/src/game/evidence.ts");
  const { createInitialState, gameReducer, migrateGameState, SAVE_VERSION } = stateModule;
  const { getEpisodeScenes, getScene } = scenesModule;
  const { getEvidence } = evidenceModule;

  const reduce = (state, action) => gameReducer(state, action);
  const testimony = (episodeId) => getEpisodeScenes(episodeId).find((scene) => scene.type === "testimony" && scene.contradictions.length > 0);

  // A saved all-solved testimony is repaired into a finishable ruling, and resume retains its checkpoint.
  {
    const scene = testimony("episode-1");
    let state = createInitialState("testimony");
    state = {
      ...state,
      currentEpisodeId: "episode-1",
      currentSceneId: scene.id,
      activeTestimonyStatementId: scene.statements.at(-1).id,
      solvedContradictionIdsByEpisode: { "episode-1": scene.contradictions.map((item) => item.id) }
    };
    state = reduce(state, { type: "CLEAR_FEEDBACK" });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-1" });
    assert.equal(state.appMode, "testimony");
    assert.equal(state.testimonyPhase, "ruling");
    assert.equal(state.testimonyRuling, "success");
  }

  // A different case does not overwrite the paused case's testimony phase or exchange position.
  {
    const scene = testimony("episode-1");
    let state = createInitialState("testimony");
    state = {
      ...state,
      currentEpisodeId: "episode-1",
      currentSceneId: scene.id,
      activeTestimonyStatementId: scene.statements[0].id,
      testimonyPhase: "press",
      testimonyExchangeLinePosition: 2
    };
    state = reduce(state, { type: "CLEAR_FEEDBACK" });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-2" });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-1" });
    assert.equal(state.testimonyPhase, "press");
    assert.equal(state.testimonyExchangeLinePosition, 2);
  }

  // Partial resolutions retain the actual exhibit rather than the canned stronger finding exhibit.
  {
    const scene = testimony("episode-2");
    const contradiction = scene.contradictions.find((item) => item.partialEvidenceIds?.length);
    const evidenceId = contradiction.partialEvidenceIds[0];
    const evidence = getEvidence(evidenceId);
    let state = createInitialState("testimony");
    state = {
      ...state,
      currentEpisodeId: "episode-2",
      currentSceneId: scene.id,
      activeTestimonyStatementId: contradiction.statementId,
      testimonyPhase: "challenge",
      selectedEvidenceId: evidenceId,
      readSourceDocumentIdsByEpisode: evidence.sourceDocumentId ? { "episode-2": [evidence.sourceDocumentId] } : {}
    };
    state = reduce(state, { type: "PRESENT_EVIDENCE" });
    assert.equal(state.contradictionResolutionsByEpisode["episode-2"][contradiction.id], "partial");
    assert.equal(state.presentedEvidenceIdsByContradictionByEpisode["episode-2"][contradiction.id], evidenceId);
  }

  const settlementScene = getEpisodeScenes("episode-4").find((scene) => scene.type === "settlement");
  const endingFor = (clauses, refused) => {
    const wrong = clauses.filter((clause) => clause.kind === "wrong");
    const partial = clauses.filter((clause) => clause.kind === "partial").length;
    if (wrong.length === 0) return !refused && partial <= 1
      ? partial === 1 ? settlementScene.endingMap.concordatStrongPartial : settlementScene.endingMap.concordatStrong
      : settlementScene.endingMap.concordatWeak;
    if (wrong.length === 1) return settlementScene.endingMap.partial;
    const directions = wrong.map((clause) => clause.direction);
    if (directions.every((direction) => direction === "imperial")) return settlementScene.endingMap.imperial;
    if (directions.every((direction) => direction === "papal")) return settlementScene.endingMap.papal;
    return settlementScene.endingMap.chaos;
  };
  const applyDraft = (state, clauses) => clauses.reduce(
    (next, clause, index) => reduce(next, { type: "SELECT_CLAUSE", issueId: settlementScene.issues[index].id, clauseId: clause.id }),
    state
  );
  const openSettlement = () => reduce(createInitialState(), { type: "GO_TO_SCENE", sceneId: settlementScene.id });

  // All 3^4 final clause combinations retain the authored ending map and record an outcome once sealed.
  {
    const choices = settlementScene.issues.map((issue) => issue.clauses);
    for (const a of choices[0]) for (const b of choices[1]) for (const c of choices[2]) for (const d of choices[3]) {
      const clauses = [a, b, c, d];
      let state = applyDraft(openSettlement(), clauses);
      state = reduce(state, { type: "SUBMIT_SETTLEMENT" });
      const wrongCount = clauses.filter((clause) => clause.kind === "wrong").length;
      if (wrongCount) {
        assert.equal(state.settlementByEpisode["episode-4"].penalty, wrongCount);
        while (state.settlementRefusalLines) state = reduce(state, { type: "ADVANCE_SETTLEMENT_REFUSAL" });
        state = reduce(state, { type: "SUBMIT_SETTLEMENT" });
      }
      const settlement = state.settlementByEpisode["episode-4"];
      assert.equal(settlement.outcome.endingSceneId, endingFor(clauses, wrongCount > 0));
      assert.deepEqual(settlement.sealed, Object.fromEntries(settlementScene.issues.map((issue, index) => [issue.id, clauses[index].id])));
    }
  }

  // The deferred penalty survives a first all-wrong draft but never accumulates on later actions.
  {
    const sound = settlementScene.issues.map((issue) => issue.clauses.find((clause) => clause.kind === "sound"));
    const wrong = settlementScene.issues.map((issue) => issue.clauses.find((clause) => clause.kind === "wrong"));
    let state = applyDraft(openSettlement(), wrong);
    state = reduce(state, { type: "SUBMIT_SETTLEMENT" });
    assert.equal(state.authorityScoreByEpisode["episode-4"]?.settlementQuality ?? 0, 0);
    assert.equal(state.settlementByEpisode["episode-4"].penalty, 4);
    while (state.settlementRefusalLines) state = reduce(state, { type: "ADVANCE_SETTLEMENT_REFUSAL" });
    state = applyDraft(state, sound);
    state = reduce(state, { type: "SUBMIT_SETTLEMENT" });
    assert.equal(state.authorityScoreByEpisode["episode-4"].settlementQuality, 8);
    const repeated = reduce(state, { type: "SUBMIT_SETTLEMENT" });
    assert.equal(repeated.authorityScoreByEpisode["episode-4"].settlementQuality, 8);
    const clean = reduce(applyDraft(openSettlement(), sound), { type: "SUBMIT_SETTLEMENT" });
    assert.equal(clean.authorityScoreByEpisode["episode-4"].settlementQuality, 12);
  }

  // Hearing presses are persisted only after their final exchange and survive an episode-select round trip.
  {
    const hearing = getScene("ep4-hearing-henry");
    let state = reduce(createInitialState(), { type: "GO_TO_SCENE", sceneId: hearing.id });
    state = reduce(state, { type: "COMPLETE_TESTIMONY" });
    assert.match(state.lastFeedback, /Press each statement/);
    state = reduce(state, { type: "PRESS_STATEMENT" });
    for (let index = 0; index < hearing.statements[0].pressFeedbackLines.length; index += 1) {
      state = reduce(state, { type: "ADVANCE_TESTIMONY_EXCHANGE" });
    }
    assert.deepEqual(state.pressedStatementIdsByScene[hearing.id], [hearing.statements[0].id]);
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-4" });
    assert.equal(state.currentSceneId, hearing.id);
    state = reduce(state, { type: "COMPLETE_TESTIMONY" });
    assert.equal(state.currentSceneId, "ep4-hearing-calixtus");
  }

  // Final rulings already in progress are resumed exactly, without the all-solved repair overwriting their exchange.
  {
    const scene = testimony("episode-1");
    let state = createInitialState("testimony");
    state = {
      ...state,
      currentEpisodeId: "episode-1",
      currentSceneId: scene.id,
      activeTestimonyStatementId: scene.statements.at(-1).id,
      testimonyPhase: "ruling",
      testimonyExchangeLinePosition: 1,
      testimonyRuling: "success",
      presentedEvidenceId: scene.contradictions.at(-1).acceptedEvidenceIds[0],
      solvedContradictionIdsByEpisode: { "episode-1": scene.contradictions.map((item) => item.id) }
    };
    state = reduce(state, { type: "CLEAR_FEEDBACK" });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-1" });
    assert.equal(state.testimonyPhase, "ruling");
    assert.equal(state.testimonyExchangeLinePosition, 1);
    assert.equal(state.testimonyRuling, "success");
  }

  // Unopened and partially read press-only hearings retain their own flow through inventory, title, case switching, and a v5 reload.
  {
    const hearing = getScene("ep4-hearing-henry");
    let state = reduce(createInitialState(), { type: "GO_TO_SCENE", sceneId: hearing.id });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-2" });
    state = reduce(state, { type: "GO_TO_EPISODE_SELECT" });
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-4" });
    assert.equal(state.testimonyPhase, "statement");
    state = reduce(state, { type: "COMPLETE_TESTIMONY" });
    assert.match(state.lastFeedback, /Press each statement/);

    state = reduce(state, { type: "PRESS_STATEMENT" });
    state = reduce(state, { type: "ADVANCE_TESTIMONY_EXCHANGE" });
    assert.equal(state.testimonyPhase, "press");
    assert.equal(state.testimonyExchangeLinePosition, 1);
    state = reduce(state, { type: "OPEN_INVENTORY" });
    state = reduce(state, { type: "CLOSE_INVENTORY" });
    state = reduce(state, { type: "GO_TO_TITLE" });
    state = migrateGameState(JSON.parse(JSON.stringify(state)));
    state = reduce(state, { type: "START_EPISODE", episodeId: "episode-4" });
    assert.equal(state.currentSceneId, hearing.id);
    assert.equal(state.testimonyPhase, "press");
    assert.equal(state.testimonyExchangeLinePosition, 1);
    assert.equal(state.pressedStatementIdsByScene[hearing.id], undefined);
    for (let index = state.testimonyExchangeLinePosition; index < hearing.statements[0].pressFeedbackLines.length; index += 1) {
      state = reduce(state, { type: "ADVANCE_TESTIMONY_EXCHANGE" });
    }
    assert.deepEqual(state.pressedStatementIdsByScene[hearing.id], [hearing.statements[0].id]);
    state = reduce(state, { type: "COMPLETE_TESTIMONY" });
    assert.equal(state.currentSceneId, "ep4-hearing-calixtus");
  }

  // Replay clears only the chosen case and its feedback while preserving every other episode's record.
  {
    const ep1Scene = testimony("episode-1");
    const hearing = getScene("ep4-hearing-henry");
    let state = createInitialState("episodeSelect");
    state = {
      ...state,
      currentEpisodeId: "episode-1",
      currentSceneId: ep1Scene.id,
      completedEpisodeIds: ["episode-1"],
      unlockedEvidenceIdsByEpisode: { "episode-1": ["old-evidence"], "episode-2": ["keep-evidence"] },
      solvedContradictionIdsByEpisode: { "episode-1": ["old-finding"], "episode-2": ["keep-finding"] },
      contradictionResolutionsByEpisode: { "episode-1": { "old-finding": "full" }, "episode-2": { "keep-finding": "partial" } },
      presentedEvidenceIdsByContradictionByEpisode: { "episode-1": { "old-finding": "old-evidence" }, "episode-2": { "keep-finding": "keep-evidence" } },
      inspectedEvidenceIdsByEpisode: { "episode-1": ["old-evidence"], "episode-2": ["keep-evidence"] },
      readSourceDocumentIdsByEpisode: { "episode-1": ["old-source"], "episode-2": ["keep-source"] },
      authorityScoreByEpisode: {
        "episode-1": { historicalClarity: 6, nuance: 2, sourceUse: 1, settlementQuality: 0 },
        "episode-2": { historicalClarity: 3, nuance: 2, sourceUse: 1, settlementQuality: 0 }
      },
      settlementByEpisode: { "episode-1": { draft: {}, submissions: 1, refused: false, penalty: 0 } },
      episodeCheckpointsByEpisode: {
        "episode-1": { appMode: "testimony", currentSceneId: ep1Scene.id, currentDialoguePosition: 0, testimonyPhase: "statement", testimonyExchangeLinePosition: 0, currentTransitionLinePosition: 0, settlementRefusalPosition: 0 },
        "episode-2": { appMode: "dialogue", currentSceneId: getEpisodeScenes("episode-2")[0].id, currentDialoguePosition: 2, testimonyPhase: "statement", testimonyExchangeLinePosition: 0, currentTransitionLinePosition: 0, settlementRefusalPosition: 0 }
      },
      pressedStatementIdsByScene: { [ep1Scene.id]: [ep1Scene.statements[0].id], [hearing.id]: [hearing.statements[0].id] },
      feedbackRecords: [
        { id: "old", episodeId: "episode-1", kind: "misconception", message: "old" },
        { id: "keep", episodeId: "episode-2", kind: "misconception", message: "keep" }
      ]
    };
    state = reduce(state, { type: "REPLAY_EPISODE", episodeId: "episode-1" });
    assert.equal(state.completedEpisodeIds.includes("episode-1"), false);
    assert.equal(state.unlockedEvidenceIdsByEpisode["episode-1"], undefined);
    assert.equal(state.authorityScoreByEpisode["episode-1"], undefined);
    assert.equal(state.episodeCheckpointsByEpisode["episode-1"].currentSceneId, "ep1-opening-court");
    assert.equal(state.episodeCheckpointsByEpisode["episode-1"].testimonyPhase, "statement");
    assert.equal(state.pressedStatementIdsByScene[ep1Scene.id], undefined);
    assert.deepEqual(state.unlockedEvidenceIdsByEpisode["episode-2"], ["keep-evidence"]);
    assert.equal(state.authorityScoreByEpisode["episode-2"].historicalClarity, 3);
    assert.deepEqual(state.pressedStatementIdsByScene[hearing.id], [hearing.statements[0].id]);
    assert.deepEqual(state.feedbackRecords.map((record) => record.id), ["keep"]);
  }

  // v4 keeps its progress and makes newly unrecordable fields explicit rather than fabricating them.
  {
    const migrated = migrateGameState({
      ...createInitialState(),
      saveVersion: 4,
      currentEpisodeId: "episode-4",
      currentSceneId: settlementScene.id,
      settlementByEpisode: { "episode-4": { draft: {}, submissions: 1, refused: true } }
    });
    assert.equal(migrated.saveVersion, SAVE_VERSION);
    assert.equal(migrated.settlementByEpisode["episode-4"].penalty, null);
    assert.deepEqual(migrated.presentedEvidenceIdsByContradictionByEpisode, {});
    assert.equal(migrated.episodeCheckpointsByEpisode["episode-4"].currentSceneId, settlementScene.id);
    const reloaded = migrateGameState(JSON.parse(JSON.stringify(migrated)));
    assert.equal(reloaded.settlementByEpisode["episode-4"].penalty, null);
  }

  console.log("state regression tests passed");
} finally {
  await server.close();
}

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
  const { sourceDocuments, getSourceDocument } = await server.ssrLoadModule("/src/game/sources.ts");

  // Each exhibit should identify its own source, even when two cases share an oath.
  for (const item of evidenceModule.evidence) {
    const source = getSourceDocument(item.sourceDocumentId);
    assert.equal(source?.evidenceId, item.id);
    assert.equal(source.episodeId, item.episodeId);
    assert.ok(source.provenance && source.citation.trim(), source.id);
    if (source.provenance !== "Fictional court exhibit" || source.citationUrl) {
      assert.equal(new URL(source.citationUrl).protocol, "https:", source.id);
    }
  }
  assert.equal(sourceDocuments.length, evidenceModule.evidence.length);

  const reduce = (state, action) => gameReducer(state, action);
  const testimony = (episodeId) => getEpisodeScenes(episodeId).find((scene) => scene.type === "testimony" && scene.contradictions.length > 0);

  // A conversation in the chapel is optional. Only asking about the bridge unlocks the question.
  {
    const { availableQuestions, anselmFinding } = await server.ssrLoadModule("/src/game/anselm.ts");
    const episodeId = "episode-1";
    const chapel = getScene("ep1-royal-chapel-investigation");
    const widow = chapel.hotspots.find(spot => spot.characterId === "agnes");
    const meeting = getScene(widow.dialogueSceneId);
    const statement = "ep1-statement-secondary";
    const canAsk = s => availableQuestions(s.anselm, statement).some(q => q.id === "agnes");
    let state = reduce(createInitialState(), { type: "START_EPISODE", episodeId });
    state = reduce(state, { type: "GO_TO_SCENE", sceneId: chapel.id });
    state = reduce(state, { type: "COLLECT_HOTSPOT", hotspotId: "ep1-hotspot-ring-staff" });
    state = reduce(state, { type: "COLLECT_HOTSPOT", hotspotId: widow.id });
    assert.equal(state.currentSceneId, meeting.id);
    for (const line of meeting.lines.slice(1)) state = reduce(state, { type: "ADVANCE_DIALOGUE" });
    const branches = meeting.finalChoices.map(choice => reduce(state, { type: "GO_TO_SCENE", sceneId: choice.targetSceneId }));
    const leave = branches.find(s => s.currentSceneId === chapel.id);
    assert.equal(canAsk(leave), false);
    const bridge = branches.find(s => s.currentSceneId === "ep1-agnes-bridge");
    state = reduce(migrateGameState(JSON.parse(JSON.stringify(bridge))), { type: "CONTINUE_GAME" });
    for (const line of getScene(state.currentSceneId).lines) state = reduce(state, { type: "ADVANCE_DIALOGUE" });
    assert.equal(state.currentSceneId, chapel.id);
    assert.deepEqual(state.unlockedEvidenceIdsByEpisode[episodeId], ["ep1-ring-staff"]);
    assert.equal(canAsk(state), true);
    const lines = testimony(episodeId).contradictions.find(c => c.statementId === statement).successFeedbackLines;
    assert.ok(anselmFinding({ ...state.anselm, asked: ["agnes"] }, statement, lines).some(line => line.text.includes("Agnes")));
    assert.equal(canAsk(reduce(state, { type: "REPLAY_EPISODE", episodeId })), false);
  }

  // Play through the mill puzzle, an evidentiary recovery, the receipt and the seal.
  {
    const { deliveryError, mills, destinations } = await server.ssrLoadModule("/src/game/anselm.ts");
    const episodeId = "episode-1";
    const scene = testimony(episodeId);
    const actions = (type, fields = {}) => { state = reduce(state, { type, ...fields }); };
    let state = createInitialState();
    const reload = () => {
      state = migrateGameState(JSON.parse(JSON.stringify(state)));
      actions("CONTINUE_GAME");
    };
    const lines = () => stateModule.testimonyLinesForState(scene, state);
    const ask = question => {
      actions("PRESS_STATEMENT", { question });
      assert.equal(state.testimonyPhase, "press");
      const response = lines()[0].text;
      actions("ADVANCE_TESTIMONY_EXCHANGE");
      assert.equal(state.testimonyPhase, "challenge");
      return response;
    };
    const present = evidenceId => {
      actions("SELECT_EVIDENCE", { evidenceId });
      actions("PRESENT_EVIDENCE");
    };
    const finishRuling = () => {
      assert.equal(state.testimonyPhase, "ruling");
      for (let i = 1; i < lines().length; i++) actions("ADVANCE_TESTIMONY_EXCHANGE");
    };
    actions("START_EPISODE", { episodeId });
    for (const line of getScene(state.currentSceneId).lines) actions("ADVANCE_DIALOGUE");
    for (const room of getEpisodeScenes(episodeId).filter(s => s.type === "investigation")) {
      actions("GO_TO_SCENE", { sceneId: room.id });
      for (const spot of room.hotspots.filter(h => h.evidenceId)) actions("COLLECT_HOTSPOT", { hotspotId: spot.id });
    }
    assert.equal(state.appMode, "investigationComplete");
    const solutions = mills.flatMap(mill => destinations
      .filter(stop => !deliveryError({ mill: mill.id, destination: stop.id }))
      .map(stop => [mill.id, stop.id]));
    assert.deepEqual(solutions, [["willow", "household"]]);
    actions("TRACE_CART", { field: "mill", choice: "abbey" });
    actions("TRACE_CART", { field: "destination", choice: "household" });
    actions("CHECK_CART");
    assert.match(deliveryError(state.anselm), /west bank/);
    actions("CONTINUE_TO_COURT");
    assert.equal(state.appMode, "investigationComplete");
    reload();
    assert.equal(state.anselm.destination, "household");
    actions("TRACE_CART", { field: "mill", choice: "willow" });
    actions("CHECK_CART");
    actions("OPEN_COURT_EVIDENCE");
    for (const doc of sourceDocuments.filter(doc => doc.episodeId === episodeId)) {
      actions("MARK_SOURCE_READ", { sourceDocumentId: doc.id });
    }
    actions("CONTINUE_TO_COURT");
    actions("PRESS_STATEMENT", { question: "words" });
    assert.equal(state.testimonyPhase, "statement", "the clerk follow-up must be earned");
    assert.match(ask("clerk"), /candle/);
    assert.match(ask("words"), /counsel/);
    present("ep1-ring-staff");
    finishRuling();
    actions("TRY_TESTIMONY_AGAIN");
    assert.match(ask("repair1"), /ordain/);
    present("ep1-royal-service-ledger");
    assert.equal(state.feedbackRecords[0].kind, "hint");
    assert.equal(state.solvedContradictionIdsByEpisode[episodeId].length, 0);
    finishRuling();
    actions("TRY_TESTIMONY_AGAIN");
    present("ep1-oath-fealty");
    finishRuling();
    actions("NEXT_TESTIMONY_STATEMENT");
    ask("heir");
    ask("steward");
    present("ep1-royal-service-ledger");
    assert.equal(state.anselm.objection, "offered");
    actions("ANSWER_RECEIPT", { choice: "date" });
    actions("NEXT_TESTIMONY_STATEMENT");
    assert.equal(state.solvedContradictionIdsByEpisode[episodeId].length, 1);
    reload();
    assert.equal(state.anselm.objection, "date");
    actions("ANSWER_RECEIPT", { choice: "bank" });
    assert.match(lines()[0].text, /Two deliveries/);
    assert.match(lines()[2].text, /steward/);
    actions("ANSWER_RECEIPT", { choice: "bank" });
    assert.equal(state.solvedContradictionIdsByEpisode[episodeId].length, 2);
    finishRuling();
    actions("NEXT_TESTIMONY_STATEMENT");
    ask("appeal");
    ask("justice");
    present("ep1-bishopric-lands");
    assert.match(lines()[3].text, /Two pennies/);
    finishRuling();
    actions("COMPLETE_TESTIMONY");
    for (const line of getScene(state.currentSceneId).lines) actions("ADVANCE_DIALOGUE");
    assert.equal(state.anselm.seal, "ready");
    actions("SEAL_RECORD");
    reload();
    assert.equal(state.anselm.seal, "sealed");
    assert.deepEqual(state.authorityScoreByEpisode[episodeId], {
      historicalClarity: 6, nuance: 3, sourceUse: 7, settlementQuality: 0
    });
    actions("ADVANCE_DIALOGUE");
    assert.equal(state.currentSceneId, "ep1-reflection");
    actions("CONTINUE_REFLECTION");
    actions("COMPLETE_EPISODE");
    actions("REPLAY_EPISODE", { episodeId });
    assert.deepEqual(state.anselm, createInitialState().anselm);
    const legacy = JSON.parse(JSON.stringify(state));
    delete legacy.anselm;
    assert.deepEqual(migrateGameState(legacy).anselm, createInitialState().anselm);
  }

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

  // Reconstruct Worms, reopen a finding twice and challenge the clerk's reading of Henry.
  {
    const { wormsStage, henryQuestions, partialJudgment } = await server.ssrLoadModule("/src/game/worms.ts");
    const episodeId = "episode-2";
    const scene = testimony(episodeId);
    let state = createInitialState();
    const act = (type, fields = {}) => { state = reduce(state, { type, ...fields }); };
    const reload = () => {
      state = migrateGameState(JSON.parse(JSON.stringify(state)));
      act("CONTINUE_GAME");
    };
    const ask = question => {
      act("PRESS_STATEMENT", { question });
      assert.equal(state.testimonyPhase, "press", question);
      act("ADVANCE_TESTIMONY_EXCHANGE");
      assert.equal(state.testimonyPhase, "challenge");
    };
    const present = evidenceId => {
      act("SELECT_EVIDENCE", { evidenceId });
      act("PRESENT_EVIDENCE");
      assert.equal(state.testimonyPhase, "ruling");
      const lines = stateModule.testimonyLinesForState(scene, state);
      for (let i = 1; i < lines.length; i++) act("ADVANCE_TESTIMONY_EXCHANGE");
    };
    const canAskScribe = () => henryQuestions(state.worms, "ep2-statement-neutral-judges").some(q => q.id === "greetings");
    act("START_EPISODE", { episodeId });
    assert.equal(canAskScribe(), false);
    for (const room of getEpisodeScenes(episodeId).filter(s => s.type === "investigation")) {
      act("GO_TO_SCENE", { sceneId: room.id });
      if (room.hotspots.some(h => h.id === "ep2-hotspot-scribes-bench")) {
        act("COLLECT_HOTSPOT", { hotspotId: "ep2-hotspot-scribes-bench" });
      }
      for (const spot of room.hotspots.filter(h => h.evidenceId || h.dialogueSceneId)) {
        act("COLLECT_HOTSPOT", { hotspotId: spot.id });
        if (spot.dialogueSceneId) for (const line of getScene(spot.dialogueSceneId).lines) act("ADVANCE_DIALOGUE");
      }
    }
    assert.equal(canAskScribe(), true);
    assert.equal(wormsStage(state), "chronology");
    for (const event of ["reims", "worms", "register", "sentence"]) act("PLACE_EVENT", { event });
    act("CHECK_ORDER");
    act("CONTINUE_TO_COURT");
    reload();
    assert.equal(wormsStage(state), "chronology");
    assert.equal(state.worms.misplaced, 1);
    act("REVISE_ORDER", { index: 1 });
    for (const event of ["register", "worms", "sentence"]) act("PLACE_EVENT", { event });
    act("CHECK_ORDER");
    act("OPEN_COURT_EVIDENCE");
    for (const doc of sourceDocuments.filter(doc => doc.episodeId === episodeId)) {
      act("MARK_SOURCE_READ", { sourceDocumentId: doc.id });
    }
    act("CONTINUE_TO_COURT");
    act("PRESS_STATEMENT", { question: "signers" });
    assert.equal(state.testimonyPhase, "statement");
    ask("greetings");
    const initial = state.authorityScoreByEpisode[episodeId];
    for (let attempt = 0; attempt < 2; attempt++) {
      present("ep2-ev-oath");
      assert.match(partialJudgment(state), /One finding is partial/);
      reload();
      act("REOPEN_FINDING");
      assert.deepEqual(state.authorityScoreByEpisode[episodeId], initial);
      assert.deepEqual(state.presentedEvidenceIdsByContradictionByEpisode[episodeId], {});
    }
    ask("interest");
    ask("signers");
    present("ep2-ev-roll");
    act("NEXT_TESTIMONY_STATEMENT");
    ask("clock");
    present("ep2-ev-letter");
    assert.equal(state.testimonyRuling, "failure");
    assert.ok(state.worms.lost.historicalClarity > 0);
    act("TRY_TESTIMONY_AGAIN");
    ask("witness");
    ask("price");
    ask("sale");
    reload();
    present("ep2-ev-attestation");
    act("NEXT_TESTIMONY_STATEMENT");
    ask("crown");
    ask("keys");
    present("ep2-ev-codex");
    assert.equal(partialJudgment(state), undefined);
    assert.deepEqual(state.authorityScoreByEpisode[episodeId],
      { historicalClarity: 6, nuance: 5, sourceUse: 10, settlementQuality: 0 });
    act("COMPLETE_TESTIMONY");
    act("ADVANCE_DIALOGUE");
    act("CITE_HENRY", { passage: "letter-1" });
    assert.equal(wormsStage(state), "letter");
    act("CITE_HENRY", { passage: "letter-2" });
    act("DEFEND_READING", { argument: "verdict" });
    act("RESUME_RULING");
    assert.equal(wormsStage(state), "defend");
    act("DEFEND_READING", { argument: "limit" });
    reload();
    assert.equal(wormsStage(state), "answered");
    act("RESUME_RULING");
    for (const line of getScene(state.currentSceneId).lines) act("ADVANCE_DIALOGUE");
    assert.equal(wormsStage(state), "judgment");
    act("ENTER_JUDGMENT");
    reload();
    assert.equal(wormsStage(state), "entered");
    act("ADVANCE_DIALOGUE");
    assert.equal(state.currentSceneId, "ep2-reflection");
    act("REPLAY_EPISODE", { episodeId });
    assert.deepEqual(state.worms, createInitialState().worms);
    const legacy = { ...state, saveVersion: SAVE_VERSION - 1 };
    delete legacy.worms;
    assert.deepEqual(migrateGameState(legacy).worms, createInitialState().worms);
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

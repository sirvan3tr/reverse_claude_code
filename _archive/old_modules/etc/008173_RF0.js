function RF0() {
    if (!q9()) return;
    if (!OF0) return;
    let B = EX1().getEntriesByType("mark").filter((K) => K.name.startsWith(PyA));
    if (B.length === 0) return;
    let G = new Map;
    for (let K of B) {
        let V = K.name.slice(PyA.length);
        G.set(V, K.startTime)
    }
    let Z = G.get("turn_start");
    if (Z === void 0) return;
    let Y = {
            turn_number: TyA
        },
        J = G.get("system_message_yielded");
    if (J !== void 0 && TyA === 0) Y.time_to_system_message_ms = Math.round(J);
    let X = G.get("query_started");
    if (X !== void 0) Y.time_to_query_start_ms = Math.round(X - Z);
    let I = G.get("first_chunk");
    if (I !== void 0) Y.time_to_first_response_ms = Math.round(I - Z);
    let W = G.get("api_request_sent");
    if (X !== void 0 && W !== void 0) Y.query_overhead_ms = Math.round(W - X);
    if (Y.checkpoint_count = B.length, process.env.CLAUDE_CODE_ENTRYPOINT) Y.entrypoint = process.env.CLAUDE_CODE_ENTRYPOINT;
    if (ty2) n("tengu_headless_latency", Y);
    if (FX1) k(`[headlessProfiler] Turn ${TyA} metrics: ${JSON.stringify(Y)}`)
}

function Xv2({
    model: A,
    preNormalizedModel: Q,
    start: B,
    startIncludingRetries: G,
    ttftMs: Z,
    usage: Y,
    attempt: J,
    messageCount: X,
    messageTokens: I,
    requestId: W,
    stopReason: K,
    didFallBackToNonStreaming: V,
    querySource: H,
    headers: D,
    costUSD: F,
    queryTracking: E,
    permissionMode: z,
    newMessages: $,
    llmSpan: L
}) {
    let N = D ? SF0(D) : void 0,
        M = Date.now() - B,
        R = Date.now() - G;
    OT0(R, M), xg5({
        model: A,
        preNormalizedModel: Q,
        messageCount: X,
        messageTokens: I,
        usage: Y,
        durationMs: M,
        durationMsIncludingRetries: R,
        attempt: J,
        ttftMs: Z,
        requestId: W,
        stopReason: K,
        costUSD: F,
        didFallBackToNonStreaming: V,
        querySource: H,
        gateway: N,
        queryTracking: E,
        permissionMode: z
    }), VD("api_request", {
        model: A,
        input_tokens: String(Y.input_tokens),
        output_tokens: String(Y.output_tokens),
        cache_read_tokens: String(Y.cache_read_input_tokens),
        cache_creation_tokens: String(Y.cache_creation_input_tokens),
        cost_usd: String(F),
        duration_ms: String(M)
    });
    let j, P, b;
    if (HD() && $) j = $.flatMap((u) => u.message.content.filter((g) => g.type === "text").map((g) => g.text)).join(`
`) || void 0, b = $.some((u) => u.message.content.some((g) => g.type === "tool_use"));
    ZV0(L, {
        success: !0,
        inputTokens: Y.input_tokens,
        outputTokens: Y.output_tokens,
        cacheReadTokens: Y.cache_read_input_tokens,
        cacheCreationTokens: Y.cache_creation_input_tokens,
        attempt: J,
        modelOutput: j,
        thinkingOutput: P,
        hasToolCall: b
    });
    let S = AE1();
    if (S?.isTeleported && !S.hasLoggedFirstMessage) n("tengu_teleport_first_message_success", {
        session_id: S.sessionId
    }), QE1()
}

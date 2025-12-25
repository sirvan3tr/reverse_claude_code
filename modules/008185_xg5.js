function xg5({
    model: A,
    preNormalizedModel: Q,
    messageCount: B,
    messageTokens: G,
    usage: Z,
    durationMs: Y,
    durationMsIncludingRetries: J,
    attempt: X,
    ttftMs: I,
    requestId: W,
    stopReason: K,
    costUSD: V,
    didFallBackToNonStreaming: H,
    querySource: D,
    gateway: F,
    queryTracking: E,
    permissionMode: z
}) {
    let $ = q9(),
        L = process.argv.includes("-p") || process.argv.includes("--print");
    n("tengu_api_success", {
        model: A,
        ...Q !== A ? {
            preNormalizedModel: Q
        } : {},
        messageCount: B,
        messageTokens: G,
        inputTokens: Z.input_tokens,
        outputTokens: Z.output_tokens,
        cachedInputTokens: Z.cache_read_input_tokens ?? 0,
        uncachedInputTokens: Z.cache_creation_input_tokens ?? 0,
        durationMs: Y,
        durationMsIncludingRetries: J,
        attempt: X,
        ttftMs: I ?? void 0,
        buildAgeMins: Zv2(),
        provider: wj(),
        requestId: W ?? void 0,
        stop_reason: K ?? void 0,
        costUSD: V,
        didFallBackToNonStreaming: H,
        isNonInteractiveSession: $,
        print: L,
        isTTY: process.stdout.isTTY ?? !1,
        querySource: D,
        ...F ? {
            gateway: F
        } : {},
        ...E ? {
            queryChainId: E.chainId,
            queryDepth: E.depth
        } : {},
        permissionMode: z,
        ...xF0()
    })
}


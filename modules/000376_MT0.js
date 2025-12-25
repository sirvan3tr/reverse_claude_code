function MT0(A, Q, B) {
    r0.totalCostUSD += A;
    let G = r0.modelUsage[B] ?? {
        inputTokens: 0,
        outputTokens: 0,
        cacheReadInputTokens: 0,
        cacheCreationInputTokens: 0,
        webSearchRequests: 0,
        costUSD: 0,
        contextWindow: 0
    };
    G.inputTokens += Q.input_tokens, G.outputTokens += Q.output_tokens, G.cacheReadInputTokens += Q.cache_read_input_tokens ?? 0, G.cacheCreationInputTokens += Q.cache_creation_input_tokens ?? 0, G.webSearchRequests += Q.server_tool_use?.web_search_requests ?? 0, G.costUSD += A, G.contextWindow = NO(B), r0.modelUsage[B] = G
}


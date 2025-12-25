function vg5({
    forkLabel: A,
    querySource: Q,
    durationMs: B,
    messageCount: G,
    totalUsage: Z,
    queryTracking: Y
}) {
    let J = Z.input_tokens + Z.cache_creation_input_tokens + Z.cache_read_input_tokens,
        X = J > 0 ? Z.cache_read_input_tokens / J : 0;
    n("tengu_fork_agent_query", {
        forkLabel: A,
        querySource: Q,
        durationMs: B,
        messageCount: G,
        inputTokens: Z.input_tokens,
        outputTokens: Z.output_tokens,
        cacheReadInputTokens: Z.cache_read_input_tokens,
        cacheCreationInputTokens: Z.cache_creation_input_tokens,
        serviceTier: Z.service_tier,
        cacheCreationEphemeral1hTokens: Z.cache_creation.ephemeral_1h_input_tokens,
        cacheCreationEphemeral5mTokens: Z.cache_creation.ephemeral_5m_input_tokens,
        cacheHitRate: X,
        ...Y ? {
            queryChainId: Y.chainId,
            queryDepth: Y.depth
        } : {}
    })
}

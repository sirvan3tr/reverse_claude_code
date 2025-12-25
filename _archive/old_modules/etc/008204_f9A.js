async function f9A({
    promptMessages: A,
    cacheSafeParams: Q,
    canUseTool: B,
    querySource: G,
    forkLabel: Z,
    overrides: Y,
    maxOutputTokens: J
}) {
    let X = Date.now(),
        I = [],
        W = {
            ...Y_
        },
        {
            systemPrompt: K,
            userContext: V,
            systemContext: H,
            toolUseContext: D,
            forkContextMessages: F
        } = Q,
        E = byA(D, Y),
        z = [...yF0(F), ...A];
    for await (let L of agentQueryLoop({
        messages: z,
        systemPrompt: K,
        userContext: V,
        systemContext: H,
        canUseTool: B,
        toolUseContext: E,
        querySource: G,
        maxOutputTokensOverride: J
    })) {
        if (L.type === "stream_event" || L.type === "stream_request_start") continue;
        if (L.type === "assistant") {
            let M = L.message.usage;
            if (M) W = UX1(W, {
                input_tokens: M.input_tokens ?? 0,
                cache_creation_input_tokens: M.cache_creation_input_tokens ?? 0,
                cache_read_input_tokens: M.cache_read_input_tokens ?? 0,
                output_tokens: M.output_tokens ?? 0,
                server_tool_use: {
                    web_search_requests: M.server_tool_use?.web_search_requests ?? 0,
                    web_fetch_requests: M.server_tool_use?.web_fetch_requests ?? 0
                },
                service_tier: M.service_tier ?? "standard",
                cache_creation: {
                    ephemeral_1h_input_tokens: M.cache_creation?.ephemeral_1h_input_tokens ?? 0,
                    ephemeral_5m_input_tokens: M.cache_creation?.ephemeral_5m_input_tokens ?? 0
                }
            })
        }
        I.push(L)
    }
    let $ = Date.now() - X;
    return vg5({
        forkLabel: Z,
        querySource: G,
        durationMs: $,
        messageCount: I.length,
        totalUsage: W,
        queryTracking: D.queryTracking
    }), {
        messages: I,
        totalUsage: W
    }
}

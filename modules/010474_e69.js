function e69({
    content: A,
    isApiErrorMessage: Q = !1,
    error: B,
    usage: G = {
        input_tokens: 0,
        output_tokens: 0,
        cache_creation_input_tokens: 0,
        cache_read_input_tokens: 0,
        server_tool_use: {
            web_search_requests: 0,
            web_fetch_requests: 0
        },
        service_tier: null,
        cache_creation: {
            ephemeral_1h_input_tokens: 0,
            ephemeral_5m_input_tokens: 0
        }
    }
}) {
    return {
        type: "assistant",
        uuid: U_(),
        timestamp: new Date().toISOString(),
        message: {
            id: U_(),
            container: null,
            model: mKA,
            role: "assistant",
            stop_reason: "stop_sequence",
            stop_sequence: "",
            type: "message",
            usage: G,
            content: A,
            context_management: null
        },
        requestId: void 0,
        error: B,
        isApiErrorMessage: Q
    }
}


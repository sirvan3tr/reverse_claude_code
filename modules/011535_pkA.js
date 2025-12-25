function pkA(A, Q) {
    return {
        input_tokens: Q.input_tokens !== null && Q.input_tokens > 0 ? Q.input_tokens : A.input_tokens,
        cache_creation_input_tokens: Q.cache_creation_input_tokens !== null && Q.cache_creation_input_tokens > 0 ? Q.cache_creation_input_tokens : A.cache_creation_input_tokens,
        cache_read_input_tokens: Q.cache_read_input_tokens !== null && Q.cache_read_input_tokens > 0 ? Q.cache_read_input_tokens : A.cache_read_input_tokens,
        output_tokens: Q.output_tokens ?? A.output_tokens,
        server_tool_use: {
            web_search_requests: Q.server_tool_use?.web_search_requests ?? A.server_tool_use.web_search_requests,
            web_fetch_requests: Q.server_tool_use?.web_fetch_requests ?? A.server_tool_use.web_fetch_requests
        },
        service_tier: A.service_tier,
        cache_creation: {
            ephemeral_1h_input_tokens: Q.cache_creation?.ephemeral_1h_input_tokens ?? A.cache_creation.ephemeral_1h_input_tokens,
            ephemeral_5m_input_tokens: Q.cache_creation?.ephemeral_5m_input_tokens ?? A.cache_creation.ephemeral_5m_input_tokens
        }
    }
}


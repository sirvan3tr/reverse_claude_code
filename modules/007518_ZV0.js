function ZV0(A, Q) {
    if (!aP()) return;
    let B;
    if (A) {
        let Y = CL(A);
        B = vV.get(Y)
    } else
        for (let [, Y] of Array.from(vV.entries()).reverse())
            if (Y.attributes["span.type"] === "llm_request") {
                B = Y;
                break
            } if (!B) return;
    let Z = {
        duration_ms: Date.now() - B.startTime
    };
    if (Q) {
        if (Q.inputTokens !== void 0) Z.input_tokens = Q.inputTokens;
        if (Q.outputTokens !== void 0) Z.output_tokens = Q.outputTokens;
        if (Q.cacheReadTokens !== void 0) Z.cache_read_tokens = Q.cacheReadTokens;
        if (Q.cacheCreationTokens !== void 0) Z.cache_creation_tokens = Q.cacheCreationTokens;
        if (Q.success !== void 0) Z.success = Q.success;
        if (Q.statusCode !== void 0) Z.status_code = Q.statusCode;
        if (Q.error !== void 0) Z.error = Q.error;
        if (Q.attempt !== void 0) Z.attempt = Q.attempt;
        if (Q.hasToolCall !== void 0) Z["response.has_tool_call"] = Q.hasToolCall;
        jO2(Z, Q)
    }
    B.span.setAttributes(Z), B.span.end(), vV.delete(CL(B.span))
}


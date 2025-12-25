function _q0(A, Q, B) {
    let {
        prompt: G,
        resolvedAgentModel: Z,
        isBuiltInAgent: Y,
        startTime: J
    } = B, X = Pr(A);
    if (X === void 0) throw Error("No assistant messages found");
    let I = X.message.content.filter((V) => V.type === "text"),
        W = GSA(X.message.usage),
        K = vB7(A);
    return n("tengu_agent_tool_completed", {
        model: Z,
        prompt_char_count: G.length,
        response_char_count: I.length,
        assistant_message_count: A.length,
        total_tool_uses: K,
        duration_ms: Date.now() - J,
        total_tokens: W,
        is_built_in_agent: Y
    }), {
        agentId: Q,
        content: I,
        totalDurationMs: Date.now() - J,
        totalTokens: W,
        totalToolUseCount: K,
        usage: X.message.usage
    }
}


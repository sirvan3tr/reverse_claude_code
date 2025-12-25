async function* cF0(A, Q, B, G, Z, Y, J, X, I = sL) {
    let W = {
        ...aF(J),
        hook_event_name: "PostToolUseFailure",
        tool_name: A,
        tool_input: B,
        tool_use_id: Q,
        error: G,
        is_interrupt: Y
    };
    yield* ms({
        hookInput: W,
        toolUseID: Q,
        matchQuery: A,
        signal: X,
        timeoutMs: I,
        toolUseContext: Z
    })
}

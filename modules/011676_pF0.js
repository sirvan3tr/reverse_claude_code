async function* pF0(A, Q, B, G, Z, Y, J, X = sL) {
    let I = {
        ...aF(Y),
        hook_event_name: "PostToolUse",
        tool_name: A,
        tool_input: B,
        tool_response: G,
        tool_use_id: Q
    };
    yield* ms({
        hookInput: I,
        toolUseID: Q,
        matchQuery: A,
        signal: J,
        timeoutMs: X,
        toolUseContext: Z
    })
}

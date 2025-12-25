async function* dF0(A, Q, B, G, Z, Y, J = sL) {
    k(`executePreToolHooks called for tool: ${A}`);
    let X = {
        ...aF(Z),
        hook_event_name: "PreToolUse",
        tool_name: A,
        tool_input: B,
        tool_use_id: Q
    };
    yield* ms({
        hookInput: X,
        toolUseID: Q,
        matchQuery: A,
        signal: Y,
        timeoutMs: J,
        toolUseContext: G
    })
}

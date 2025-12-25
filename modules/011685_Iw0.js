async function* Iw0(A, Q, B, G, Z, Y, J, X = sL) {
    k(`executePermissionRequestHooks called for tool: ${A}`);
    let I = {
        ...aF(Z),
        hook_event_name: "PermissionRequest",
        tool_name: A,
        tool_input: B,
        permission_suggestions: Y
    };
    yield* ms({
        hookInput: I,
        toolUseID: Q,
        matchQuery: A,
        signal: J,
        timeoutMs: X,
        toolUseContext: G
    })
}

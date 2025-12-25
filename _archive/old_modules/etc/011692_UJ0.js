async function* UJ0(A, Q, B, G = sL) {
    let Z = {
        ...aF(void 0, Q),
        hook_event_name: "SessionStart",
        source: A
    };
    yield* ms({
        hookInput: Z,
        toolUseID: MFA(),
        matchQuery: A,
        signal: B,
        timeoutMs: G
    })
}

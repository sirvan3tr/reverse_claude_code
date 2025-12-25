async function* lF0(A, Q, B = sL, G = !1, Z, Y, J) {
    let X = Z ? {
        ...aF(A),
        hook_event_name: "SubagentStop",
        stop_hook_active: G,
        agent_id: Z,
        agent_transcript_path: DWA(Z)
    } : {
        ...aF(A),
        hook_event_name: "Stop",
        stop_hook_active: G
    };
    yield* ms({
        hookInput: X,
        toolUseID: MFA(),
        signal: Q,
        timeoutMs: B,
        toolUseContext: Y,
        messages: J
    })
}

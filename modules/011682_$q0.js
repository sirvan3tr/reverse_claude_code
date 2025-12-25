async function* $q0(A, Q, B, G = sL) {
    let Z = {
        ...aF(void 0),
        hook_event_name: "SubagentStart",
        agent_id: A,
        agent_type: Q
    };
    yield* ms({
        hookInput: Z,
        toolUseID: MFA(),
        matchQuery: Q,
        signal: B,
        timeoutMs: G
    })
}

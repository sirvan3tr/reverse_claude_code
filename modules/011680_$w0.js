async function* $w0(A, Q, B) {
    let G = {
        ...aF(Q),
        hook_event_name: "UserPromptSubmit",
        prompt: A
    };
    yield* ms({
        hookInput: G,
        toolUseID: MFA(),
        signal: B.abortController.signal,
        timeoutMs: sL,
        toolUseContext: B
    })
}

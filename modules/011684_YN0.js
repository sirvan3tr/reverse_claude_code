async function YN0(A, Q) {
    let {
        getAppState: B,
        setAppState: G,
        signal: Z,
        timeoutMs: Y = sL
    } = Q || {}, J = {
        ...aF(void 0),
        hook_event_name: "SessionEnd",
        reason: A
    }, X = await NM0({
        getAppState: B,
        hookInput: J,
        matchQuery: A,
        signal: Z,
        timeoutMs: Y
    });
    for (let I of X)
        if (!I.succeeded && I.output) process.stderr.write(`SessionEnd hook [${I.command}] failed: ${I.output}
`);
    if (G) {
        let I = h0();
        jvA(G, I)
    }
}

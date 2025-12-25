async function RJ7({
    toolUseID: A,
    hook: Q,
    hookEvent: B,
    hookInput: G,
    signal: Z,
    hookIndex: Y
}) {
    let J = await Q.callback(G, A, Z, Y);
    if (OFA(J)) return {
        outcome: "success",
        hook: Q
    };
    return {
        ...YK9({
            json: J,
            command: "callback",
            hookName: `${B}:Callback`,
            toolUseID: A,
            hookEvent: B,
            expectedHookEvent: B,
            stdout: void 0,
            stderr: void 0,
            exitCode: void 0
        }),
        outcome: "success",
        hook: Q
    }
}


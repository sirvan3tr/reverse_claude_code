function d99(A, {
    verbose: Q,
    tools: B,
    terminalSize: G,
    inProgressToolCallCount: Z
}) {
    let Y = A.at(-1);
    if (!Y || !Y.data || !Y.data.output) return BZ.createElement(k0, {
        height: 1
    }, BZ.createElement(C, {
        dimColor: !0
    }, "Running…"));
    let J = Y.data;
    return BZ.createElement(lK1, {
        fullOutput: J.fullOutput,
        output: J.output,
        elapsedTimeSeconds: J.elapsedTimeSeconds,
        totalLines: J.totalLines,
        verbose: Q
    })
}


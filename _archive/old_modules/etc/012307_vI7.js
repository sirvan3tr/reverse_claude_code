async function vI7(A, Q, B, G) {
    let Z = ns(),
        Y = VV9(Z, Q);
    if (!Y) throw Error(`Server '${Q}' not found`);
    if (G.debug) console.error(`Connecting to ${Q} (${Y.type})...`);
    let J = await U2A(Q, Y);
    if (J.client.type !== "connected") throw E6A(Q, J.client.type) ?? new MfA(`Failed to connect to server '${Q}'`);
    let X = (() => {
        let V = `mcp__${B7(Q)}__${B7(A)}`;
        return Z.tools.find((D) => D.name === V)?.originalToolName || A
    })();
    if (G.debug) console.error(`Calling tool ${X}...`);
    let I = parseInt(G.timeout || "", 10) || w2A(),
        W = await J.client.client.request({
            method: "tools/call",
            params: {
                name: X,
                arguments: B
            }
        }, A$, {
            signal: AbortSignal.timeout(I)
        });
    return J.client.client.close(), W
}

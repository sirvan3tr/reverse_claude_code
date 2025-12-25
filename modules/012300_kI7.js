async function kI7(A, Q, B) {
    let G = ns(),
        Z = VV9(G, A);
    if (!Z) throw Error(`Server '${A}' not found`);
    if (B.debug) console.error(`Connecting to ${A} (${Z.type})...`);
    let Y = await U2A(A, Z);
    if (Y.client.type !== "connected") throw E6A(A, Y.client.type) ?? new MfA(`Failed to connect to server '${A}'`);
    if (B.debug) console.error(`Reading resource: ${Q}`);
    let J = parseInt(B.timeout || "", 10) || w2A(),
        X = await Y.client.client.readResource({
            uri: Q
        }, {
            signal: AbortSignal.timeout(J)
        });
    return Y.client.client.close(), X
}

function d52() {
    k(`LSP Diagnostics: Checking registry - ${yPA.size} pending`);
    let A = [],
        Q = new Set,
        B = [];
    for (let W of yPA.values())
        if (!W.attachmentSent) A.push(...W.files), Q.add(W.serverName), B.push(W);
    if (A.length === 0) return [];
    let G;
    try {
        G = M55(A)
    } catch (W) {
        let K = W instanceof Error ? W : Error(String(W));
        t(Error(`Failed to deduplicate LSP diagnostics: ${K.message}`)), G = A
    }
    for (let W of B) W.attachmentSent = !0;
    let Z = A.reduce((W, K) => W + K.diagnostics.length, 0),
        Y = G.reduce((W, K) => W + K.diagnostics.length, 0);
    if (Z > Y) k(`LSP Diagnostics: Deduplication removed ${Z-Y} duplicate diagnostic(s)`);
    let J = 0,
        X = 0;
    for (let W of G) {
        if (W.diagnostics.sort((V, H) => g52(V.severity) - g52(H.severity)), W.diagnostics.length > J71) X += W.diagnostics.length - J71, W.diagnostics = W.diagnostics.slice(0, J71);
        let K = h52 - J;
        if (W.diagnostics.length > K) X += W.diagnostics.length - K, W.diagnostics = W.diagnostics.slice(0, K);
        J += W.diagnostics.length
    }
    if (G = G.filter((W) => W.diagnostics.length > 0), X > 0) k(`LSP Diagnostics: Volume limiting removed ${X} diagnostic(s) (max ${J71}/file, ${h52} total)`);
    for (let W of G) {
        if (!FKA.has(W.uri)) FKA.set(W.uri, new Set);
        let K = FKA.get(W.uri);
        for (let V of W.diagnostics) try {
            K.add(m52(V))
        } catch (H) {
            let D = H instanceof Error ? H : Error(String(H)),
                F = V.message?.substring(0, 100) || "<no message>";
            t(Error(`Failed to track delivered diagnostic in ${W.uri}: ${D.message}. Diagnostic message: ${F}`))
        }
    }
    let I = G.reduce((W, K) => W + K.diagnostics.length, 0);
    if (I === 0) return k("LSP Diagnostics: No new diagnostics to deliver (all filtered by deduplication)"), [];
    return k(`LSP Diagnostics: Delivering ${G.length} file(s) with ${I} diagnostic(s) from ${Q.size} server(s)`), [{
        serverName: Array.from(Q).join(", "),
        files: G
    }]
}


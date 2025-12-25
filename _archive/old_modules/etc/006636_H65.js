async function H65(A, Q) {
    let B = jA(),
        G = b62(Q),
        Z = await h62(G, A);
    if (!Z) return !0;
    if (!B.existsSync(Z.extractedPath)) return k(`MCPB extraction path missing: ${Z.extractedPath}`), !0;
    if (!k62(A)) {
        let Y = Wo(Q, A);
        if (!B.existsSync(Y)) return k(`MCPB source file missing: ${Y}`), !0;
        let J = B.statSync(Y),
            X = new Date(Z.cachedAt).getTime(),
            I = J.mtimeMs;
        if (I > X) return k(`MCPB file modified: ${new Date(I)} > ${new Date(X)}`), !0
    }
    return !1
}

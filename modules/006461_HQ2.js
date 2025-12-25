function HQ2(A) {
    let Q = jA(),
        B = da();
    if (!Q.existsSync(B)) return;
    try {
        let G = new Set;
        for (let Y of Object.values(A.plugins))
            for (let J of Y) G.add(J.installPath);
        let Z = Q.readdirSync(B);
        for (let Y of Z) {
            if (!Y.isDirectory()) continue;
            let J = Y.name,
                X = ua(B, J);
            if (Q.readdirSync(X).some((K) => {
                    if (!K.isDirectory()) return !1;
                    let V = ua(X, K.name);
                    return Q.readdirSync(V).some((D) => D.isDirectory())
                })) continue;
            if (!G.has(X)) Q.rmSync(X, {
                recursive: !0,
                force: !0
            }), k(`Cleaned up legacy cache directory: ${J}`)
        }
    } catch (G) {
        let Z = G instanceof Error ? G.message : String(G);
        k(`Failed to clean up legacy cache: ${Z}`, {
            level: "warn"
        })
    }
}


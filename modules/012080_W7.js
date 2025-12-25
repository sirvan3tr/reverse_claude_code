async function _W7() {
    let A = jA(),
        Q = yfA(),
        B = Mx.errors(),
        G = Mx.baseLogs(),
        Z = nH9(B, Q, !1);
    try {
        if (A.existsSync(G)) {
            let J = A.readdirSync(G).filter((X) => X.isDirectory() && X.name.startsWith("mcp-logs-")).map((X) => $q(G, X.name));
            for (let X of J) {
                Z = MW7(Z, nH9(X, Q, !0));
                try {
                    if (A.isDirEmptySync(X)) A.rmdirSync(X)
                } catch {}
            }
        }
    } catch (Y) {
        if (Y instanceof Error && "code" in Y && Y.code !== "ENOENT") t(Y)
    }
    return Z
}


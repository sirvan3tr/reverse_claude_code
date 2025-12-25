function EQ2(A, Q, B, G, Z) {
    let Y = ma(),
        J = Y.plugins[A];
    if (!J) {
        k(`Cannot update ${A} on disk: plugin not found in installed plugins`);
        return
    }
    let X = J.find((I) => I.scope === Q && I.projectPath === B);
    if (X) {
        X.installPath = G, X.version = Z, X.lastUpdated = new Date().toISOString();
        let I = jA(),
            W = uTA();
        I.writeFileSync(W, JSON.stringify(Y, null, 2), {
            encoding: "utf-8",
            flush: !0
        }), Dk = null, k(`Updated ${A} on disk to version ${Z} at ${G}`)
    } else k(`Cannot update ${A} on disk: no installation for scope ${Q}`)
}

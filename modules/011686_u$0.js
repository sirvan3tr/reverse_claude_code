async function u$0(A, Q, B = 5000) {
    let G = zQ(),
        Z = G?.statusLine;
    if (G?.disableAllHooks === !0) return;
    if (!Z || Z.type !== "command") return;
    let Y = Q || AbortSignal.timeout(B);
    try {
        let J = JSON.stringify(A),
            X = await FD1(Z, "StatusLine", "statusLine", J, Y);
        if (X.aborted) return;
        if (X.status === 0) {
            let I = X.stdout.trim().split(`
`).flatMap((W) => W.trim() || []).join(`
`);
            if (I) return I
        }
        return
    } catch (J) {
        k(`Status hook failed: ${J}`, {
            level: "error"
        });
        return
    }
}

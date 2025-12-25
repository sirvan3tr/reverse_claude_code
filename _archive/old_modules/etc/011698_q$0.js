async function q$0(A, Q, B = 5000) {
    let G = zQ();
    if (G?.disableAllHooks === !0) return [];
    let Z = G?.fileSuggestion;
    if (!Z || Z.type !== "command") return [];
    let Y = Q || AbortSignal.timeout(B);
    try {
        let J = JSON.stringify(A),
            X = {
                type: "command",
                command: Z.command
            },
            I = await FD1(X, "FileSuggestion", "FileSuggestion", J, Y);
        if (I.aborted || I.status !== 0) return [];
        return I.stdout.split(`
`).map((W) => W.trim()).filter(Boolean)
    } catch (J) {
        return k(`File suggestion helper failed: ${J}`, {
            level: "error"
        }), []
    }
}

function cYB() {
    if (kQ() === "windows") return k("Session environment not yet supported on Windows"), null;
    if (Ui !== void 0) return Ui;
    let A = [],
        Q = process.env.CLAUDE_ENV_FILE;
    if (Q && mYB(Q)) try {
        let G = uYB(Q, "utf8").trim();
        if (G) A.push(G), k(`Session environment loaded from CLAUDE_ENV_FILE: ${Q} (${G.length} chars)`)
    } catch (G) {
        k(`Failed to read CLAUDE_ENV_FILE: ${G instanceof Error?G.message:String(G)}`)
    }
    let B = dYB();
    if (mYB(B)) try {
        let Z = Uo8(B).filter((Y) => Y.startsWith("hook-") && Y.endsWith(".sh")).sort((Y, J) => {
            let X = parseInt(Y.match(/hook-(\d+)\.sh/)?.[1] || "0", 10),
                I = parseInt(J.match(/hook-(\d+)\.sh/)?.[1] || "0", 10);
            return X - I
        });
        for (let Y of Z) {
            let J = mp1(B, Y),
                X = uYB(J, "utf8").trim();
            if (X) A.push(X)
        }
        if (Z.length > 0) k(`Session environment loaded from ${Z.length} hook file(s)`)
    } catch (G) {
        k(`Failed to load session environment from hooks: ${G instanceof Error?G.message:String(G)}`)
    }
    if (A.length === 0) return k("No session environment scripts found"), Ui = null, Ui;
    return Ui = A.join(`
`), k(`Session environment script ready (${Ui.length} chars total)`), Ui
}

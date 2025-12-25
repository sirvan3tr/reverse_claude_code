function hH0() {
    let A = wT2();
    if (A.effortLevel !== void 0) return A.effortLevel;
    let Q = process.env.CLAUDE_CODE_EFFORT_LEVEL;
    if (Q) {
        if (Q === "unset") return;
        let Z = parseInt(Q, 10);
        if (!isNaN(Z) && fH0(Z)) return Z;
        if (["low", "medium", "high"].includes(Q)) return Q
    }
    let G = zQ().effortLevel;
    if (G === "unset") return;
    if (G !== void 0) {
        if (typeof G === "number" && fH0(G)) return G;
        if (typeof G === "string" && ["low", "medium", "high"].includes(G)) return G
    }
    return
}

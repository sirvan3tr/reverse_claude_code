function h23(A) {
    let Q = PC(A);
    if (!Q || !jA().existsSync(Q)) return null;
    try {
        let {
            resolvedPath: B
        } = eX(jA(), Q), G = WF(B);
        if (G.trim() === "") return {};
        let Z = R5(G, !1);
        return Z && typeof Z === "object" ? Z : null
    } catch {
        return null
    }
}


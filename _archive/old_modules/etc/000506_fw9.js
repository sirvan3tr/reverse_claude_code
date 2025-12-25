function fw9() {
    if (!UP0) return;
    let Q = JE1().getEntriesByType("mark");
    if (Q.length === 0) return;
    let B = new Map;
    for (let Z of Q) B.set(Z.name, Z.startTime);
    let G = {};
    for (let [Z, [Y, J]] of Object.entries(kw9)) {
        let X = B.get(Y),
            I = B.get(J);
        if (X !== void 0 && I !== void 0) G[`${Z}_ms`] = Math.round(I - X)
    }
    G.checkpoint_count = Q.length, n("tengu_startup_perf", G)
}

function ra5(A, Q) {
    if (!EW1(A)) return !1;
    if (A === process.pid) return !0;
    try {
        let B = ccA(A);
        if (!B) return !0;
        let G = B.toLowerCase(),
            Z = Q.toLowerCase();
        return G.includes("claude") || G.includes(Z)
    } catch {
        return !0
    }
}


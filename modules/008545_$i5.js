function $i5(A, Q) {
    try {
        let B = new URL(A),
            G = new URL(Q);
        if (G.protocol !== B.protocol) return !1;
        if (G.port !== B.port) return !1;
        if (G.username || G.password) return !1;
        let Z = (X) => X.replace(/^www\./, ""),
            Y = Z(B.hostname),
            J = Z(G.hostname);
        return Y === J
    } catch (B) {
        return !1
    }
}

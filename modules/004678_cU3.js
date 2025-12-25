function cU3(A) {
    if (!A) return A;
    let Q = A.split("#")[0];
    try {
        let B = new URL(Q),
            G = B.origin + B.pathname + B.search;
        return fvB(G)
    } catch (B) {
        return fvB(Q)
    }
}

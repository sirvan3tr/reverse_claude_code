function U82(A, Q) {
    if (A.length !== Q.length) return !1;
    return A.every((B, G) => B === Q[G])
}


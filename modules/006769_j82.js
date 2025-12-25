function j82(A, Q) {
    if (A.type !== Q.type) return !1;
    let {
        scope: B,
        ...G
    } = A, {
        scope: Z,
        ...Y
    } = Q;
    return JSON.stringify(G) === JSON.stringify(Y)
}

function CJ7(A, Q) {
    if (A === Q) return !0;
    let B = Object.keys(A),
        G = Object.keys(Q);
    if (B.length !== G.length) return !1;
    for (let Z of B)
        if (A[Z] !== Q[Z]) return !1;
    return !0
}


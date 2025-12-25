function Wt8(A, Q) {
    if (A === Q) return !0;
    let B = A.length;
    if (B !== Q.length) return !1;
    if (B === 0) return !0;
    for (let G = 0; G < B; G++)
        if (A[G].code !== Q[G].code) return !1;
    return !0
}


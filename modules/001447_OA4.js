function OA4(A, Q) {
    let B = Q.global.groups || {};
    for (let G = 0; G < A.length; G++)
        if (B[A[G]]) return !0;
    return !1
}


function _07(A, Q) {
    let B = A.findIndex((G) => G.uuid === Q);
    if (B === -1) return !1;
    for (let G = B + 1; G < A.length; G++) {
        let Z = A[G];
        if (Z && (Z.type === "user" || Z.type === "assistant")) return !0
    }
    return !1
}


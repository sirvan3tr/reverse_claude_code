function DX7(A) {
    let B = q4(A).split(ls),
        G = B[B.length - 1];
    if (A.startsWith("\\\\") || A.startsWith("//")) return !0;
    for (let Z of YX7) {
        let Y = ps(Z);
        if (B.some((J) => ps(J) === Y)) return !0
    }
    if (G) {
        let Z = ps(G);
        if (ZX7.some((Y) => ps(Y) === Z)) return !0
    }
    return !1
}


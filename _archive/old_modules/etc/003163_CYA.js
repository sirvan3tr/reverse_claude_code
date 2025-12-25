function CYA(A, Q = Number.POSITIVE_INFINITY) {
    let B = [],
        G = 0,
        Z = 0;
    while (G < A.length) {
        let Y = A.codePointAt(G);
        if (RIB.has(Y)) {
            let I, W = A.codePointAt(G + 1);
            if (W === jIB) {
                if (I = ts8(A, G), I) B.push({
                    type: "ansi",
                    code: I,
                    endCode: Gl1(I)
                })
            } else if (W === _IB) {
                if (I = Zt8(A, G), I) {
                    let K = Yt8(I);
                    for (let V of K) B.push({
                        type: "ansi",
                        code: V,
                        endCode: Gl1(V)
                    })
                }
            }
            if (I) {
                G += I.length;
                continue
            }
        }
        let J = Jl1(Y),
            X = String.fromCodePoint(Y);
        if (B.push({
                type: "char",
                value: X,
                fullWidth: J
            }), G += X.length, Z += J ? 2 : X.length, Z >= Q) break
    }
    return B
}

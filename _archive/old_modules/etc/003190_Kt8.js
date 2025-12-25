function Kt8(A) {
    let Q = A.length;
    if (Q === 0) return [];
    let B = [],
        G = [],
        Z = A[0].styles;
    for (let Y = 0; Y < Q; Y++) {
        let J = A[Y],
            X = J.styles;
        if (G.length > 0 && !Wt8(X, Z)) {
            let I = G.join("");
            for (let {
                    segment: W
                }
                of pIB.segment(I)) B.push({
                type: "char",
                value: W,
                fullWidth: R3(W) === 2,
                styles: Z
            });
            G.length = 0
        }
        G.push(J.value), Z = X
    }
    if (G.length > 0) {
        let Y = G.join("");
        for (let {
                segment: J
            }
            of pIB.segment(Y)) B.push({
            type: "char",
            value: J,
            fullWidth: R3(J) === 2,
            styles: Z
        })
    }
    return B
}

function e_A(A, Q) {
    if (A instanceof h_A) {
        let G = new X41(Q),
            Z = {};
        for (let X of A._idmap.entries()) {
            let [I, W] = X;
            G.process(W)
        }
        let Y = {},
            J = {
                registry: A,
                uri: Q?.uri || ((X) => X),
                defs: Z
            };
        for (let X of A._idmap.entries()) {
            let [I, W] = X;
            Y[I] = G.emit(W, {
                ...Q,
                external: J
            })
        }
        if (Object.keys(Z).length > 0) {
            let X = G.target === "draft-2020-12" ? "$defs" : "definitions";
            Y.__shared = {
                [X]: Z
            }
        }
        return {
            schemas: Y
        }
    }
    let B = new X41(Q);
    return B.process(A), B.emit(A, Q)
}


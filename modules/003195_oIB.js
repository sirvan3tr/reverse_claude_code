function oIB(A, Q, B, G, Z) {
    let Y = [],
        J = void 0;
    for (let X = B; X < G; X += 1) {
        for (let I = 0; I < Q.screen.width; I += 1) {
            let W = {
                    x: I,
                    y: X
                },
                K = dtA(Q.screen, W);
            if (!K) continue;
            if (K.width === 2 || K.width === 3) continue;
            El1(A, W);
            let V = K.hyperlink;
            J = aIB(A.diff, J, V);
            let H = Z.get(K.styleId),
                D = Wv(Y, H);
            rIB(A, K, D), Y = H
        }
        A.txn((I) => [
            [{
                type: "stdout",
                content: `
`
            }], {
                dx: -I.x,
                dy: 1
            }
        ])
    }
    if (J !== void 0) A.diff.push({
        type: "hyperlink",
        uri: ""
    });
    if (Y.length > 0) {
        let X = Wv(Y, []);
        if (X.length > 0) A.diff.push({
            type: "style",
            codes: X
        })
    }
    return A
}


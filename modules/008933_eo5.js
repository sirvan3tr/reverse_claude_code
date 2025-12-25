function eo5(A, Q) {
    let B = A.matches;
    if (Q.matches = [], !vL(B)) return;
    B.forEach((G) => {
        if (!vL(G.indices) || !G.indices.length) return;
        let {
            indices: Z,
            value: Y
        } = G, J = {
            indices: Z,
            value: Y
        };
        if (G.key) J.key = G.key.src;
        if (G.idx > -1) J.refIndex = G.idx;
        Q.matches.push(J)
    })
}


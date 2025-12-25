function Cy5(A) {
    let Q = {},
        B = A.split(`
`),
        G = "",
        Z = [];
    for (let Y of B)
        if (Y.startsWith("# ")) {
            if (G && Z.length > 0) {
                let J = Z.join(`
`).trim();
                Q[G] = iG(J)
            }
            G = Y, Z = []
        } else Z.push(Y);
    if (G && Z.length > 0) {
        let Y = Z.join(`
`).trim();
        Q[G] = iG(Y)
    }
    return Q
}


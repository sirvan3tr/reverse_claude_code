function to5(A, {
    ignoreFieldNorm: Q = P6.ignoreFieldNorm
}) {
    A.forEach((B) => {
        let G = 1;
        B.matches.forEach(({
            key: Z,
            norm: Y,
            score: J
        }) => {
            let X = Z ? Z.weight : null;
            G *= Math.pow(J === 0 && X ? Number.EPSILON : J, (X || 1) * (Q ? 1 : Y))
        }), B.score = G
    })
}


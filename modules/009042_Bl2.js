function Bl2(A, Q) {
    if (Q.length === 0) return;
    A((B) => {
        let G = new Set(B.plugins.errors.map((Y) => Ql2(Y))),
            Z = Q.filter((Y) => !G.has(Ql2(Y)));
        if (Z.length === 0) return B;
        return {
            ...B,
            plugins: {
                ...B.plugins,
                errors: [...B.plugins.errors, ...Z]
            }
        }
    })
}


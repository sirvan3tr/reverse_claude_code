function FJ9(A, Q, B) {
    let G = VFA.reduce((Z, Y, J) => {
        return Z[Y] = J, Z
    }, {});
    return [...A].sort((Z, Y) => {
        let J = Q[B]?.[Z] || [],
            X = Q[B]?.[Y] || [],
            I = Array.from(new Set(J.map((D) => D.source))),
            W = Array.from(new Set(X.map((D) => D.source))),
            K = (D) => D === "pluginHook" ? 999 : G[D],
            V = Math.min(...I.map(K)),
            H = Math.min(...W.map(K));
        if (V !== H) return V - H;
        return Z.localeCompare(Y)
    })
}

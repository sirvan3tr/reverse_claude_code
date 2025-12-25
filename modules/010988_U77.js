function U77(A, Q, B) {
    let G = A.toLowerCase().indexOf(Q.toLowerCase());
    if (G === -1) return null;
    let Z = G + Q.length,
        Y = Math.max(0, G - B),
        J = Math.min(A.length, Z + B),
        X = A.slice(Y, G),
        I = A.slice(G, Z),
        W = A.slice(Z, J);
    return {
        before: (Y > 0 ? "…" : "") + X.replace(/\s+/g, " "),
        match: I,
        after: W.replace(/\s+/g, " ") + (J < A.length ? "…" : "")
    }
}


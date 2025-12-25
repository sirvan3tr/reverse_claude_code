function w59(A, Q = 100) {
    if (A.length === 0) return "";
    let B = t1(),
        G = A.slice(0, 2),
        Z = A.length > 2,
        Y = Z ? 3 : 0,
        J = (G.length - 1) * 2,
        X = Q - J - Y,
        I = Math.floor(X / G.length),
        K = G.map((V) => {
            if (V.startsWith(B + q59.sep)) V = V.slice(B.length + 1);
            if (V.length <= I) return V;
            return "…" + V.slice(-(I - 1))
        }).join(", ");
    if (Z) K += ", …";
    return K
}

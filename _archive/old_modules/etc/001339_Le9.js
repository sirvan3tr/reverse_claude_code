function Le9(A, Q, B, G) {
    if (!KX(A)) return A;
    Q = qx(Q, A);
    var Z = -1,
        Y = Q.length,
        J = Y - 1,
        X = A;
    while (X != null && ++Z < Y) {
        var I = qO(Q[Z]),
            W = B;
        if (I === "__proto__" || I === "constructor" || I === "prototype") return A;
        if (Z != J) {
            var K = X[I];
            if (W = G ? G(K, I, X) : void 0, W === void 0) W = KX(K) ? K : np(Q[Z + 1]) ? [] : {}
        }
        Ac(X, I, W), X = X[I]
    }
    return A
}

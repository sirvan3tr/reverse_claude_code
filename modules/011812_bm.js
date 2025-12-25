function bm(A, Q) {
    let B = q4(A),
        G = q4(Q),
        Z = B.replace(/^\/private\/var\//, "/var/").replace(/^\/private\/tmp(\/|$)/, "/tmp$1"),
        Y = G.replace(/^\/private\/var\//, "/var/").replace(/^\/private\/tmp(\/|$)/, "/tmp$1"),
        J = ps(Z),
        X = ps(Y),
        I = jK9(X, J);
    if (I === "") return !0;
    if (J5A(I)) return !1;
    return !cs.isAbsolute(I)
}


function zE0(A, Q) {
    let B = Q?.allowFileWrites ?? !1,
        G;
    try {
        G = cm5(A)
    } catch (X) {
        return !1
    }
    let Z = pm5(A),
        Y = !1,
        J = !1;
    if (B) J = Sk2(A, G, Z, {
        allowFileWrites: !0
    });
    else Y = mm5(A, G), J = Sk2(A, G, Z);
    if (!Y && !J) return !1;
    for (let X of G)
        if (J && X.includes(";")) return !1;
    for (let X of G)
        if (lm5(X)) return !1;
    return !0
}


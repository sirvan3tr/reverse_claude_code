function EA4(A, Q, B) {
    for (let G = 0; G < Q.length; G++)
        if (!Tc(A, Q[G], B)) return !1;
    return !0
}

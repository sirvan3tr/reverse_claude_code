function IAQ(A, Q, B) {
    if (!Q.length) return !0;
    for (let G = 0; G < Q.length; G++)
        if (Tc(A, Q[G], B)) return !0;
    return !1
}


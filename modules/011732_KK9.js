function KK9(A) {
    if (!A) return A;
    let Q = {},
        B = !1;
    for (let [G, Z] of Object.entries(A))
        if (Z.history !== void 0) {
            B = !0;
            let {
                history: Y,
                ...J
            } = Z;
            Q[G] = J
        } else Q[G] = Z;
    return B ? Q : A
}


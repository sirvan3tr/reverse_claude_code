function gNA(A, Q, B) {
    let G = CYA(A, B),
        Z = [],
        Y = 0,
        J = "",
        X = !1;
    for (let W of G) {
        if (B !== void 0 && Y >= B) break;
        if (W.type === "ansi") {
            if (Z.push(W), X) J += W.code
        } else {
            if (!X && Y >= Q) X = !0, Z = kIB(Ri(Z)), J = RN(Z);
            if (X) J += W.value;
            Y += W.fullWidth ? 2 : W.value.length
        }
    }
    let I = kIB(Ri(Z));
    return J += RN(t1A(I)), J
}

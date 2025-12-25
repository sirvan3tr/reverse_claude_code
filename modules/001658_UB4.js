function UB4(A, Q, B) {
    if (typeof A !== "object") throw new Y2("options must be an object", Y2.ERR_BAD_OPTION_VALUE);
    let G = Object.keys(A),
        Z = G.length;
    while (Z-- > 0) {
        let Y = G[Z],
            J = Q[Y];
        if (J) {
            let X = A[Y],
                I = X === void 0 || J(X, Y, A);
            if (I !== !0) throw new Y2("option " + Y + " must be " + I, Y2.ERR_BAD_OPTION_VALUE);
            continue
        }
        if (B !== !0) throw new Y2("Unknown option " + Y, Y2.ERR_BAD_OPTION)
    }
}

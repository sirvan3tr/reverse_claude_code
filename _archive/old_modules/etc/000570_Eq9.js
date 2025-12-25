function Eq9(A, Q, B, G, Z, Y, J) {
    var X = kEA(A, B),
        I = kEA(Q, B),
        W = J.get(I);
    if (W) {
        yEA(A, B, W);
        return
    }
    var K = Y ? Y(X, I, B + "", A, Q, J) : void 0,
        V = K === void 0;
    if (V) {
        var H = HG(I),
            D = !H && $x(I),
            F = !H && !D && H8A(I);
        if (K = I, H || D || F)
            if (HG(X)) K = X;
            else if (xP0(X)) K = BgA(X);
        else if (D) V = !1, K = vEA(I, !0);
        else if (F) V = !1, K = QgA(I, !0);
        else K = [];
        else if (k8A(I) || gf(I)) {
            if (K = X, gf(X)) K = gP0(X);
            else if (!KX(X) || A8A(X)) K = ZgA(I)
        } else V = !1
    }
    if (V) J.set(I, K), Z(K, I, G, Y, J), J.delete(I);
    yEA(A, B, K)
}

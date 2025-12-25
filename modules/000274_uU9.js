function uU9(A, Q, B, G, Z, Y) {
    var J = HG(A),
        X = HG(Q),
        I = J ? kj0 : uf(A),
        W = X ? kj0 : uf(Q);
    I = I == vj0 ? whA : I, W = W == vj0 ? whA : W;
    var K = I == whA,
        V = W == whA,
        H = I == W;
    if (H && $x(A)) {
        if (!$x(Q)) return !1;
        J = !0, K = !1
    }
    if (H && !K) return Y || (Y = new zx), J || H8A(A) ? efA(A, Q, B, G, Z, Y) : Zj0(A, Q, I, B, G, Z, Y);
    if (!(B & hU9)) {
        var D = K && bj0.call(A, "__wrapped__"),
            F = V && bj0.call(Q, "__wrapped__");
        if (D || F) {
            var E = D ? A.value() : A,
                z = F ? Q.value() : Q;
            return Y || (Y = new zx), Z(E, z, B, G, Y)
        }
    }
    if (!H) return !1;
    return Y || (Y = new zx), Oj0(A, Q, B, G, Z, Y)
}

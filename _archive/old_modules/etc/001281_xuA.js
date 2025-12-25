function xuA(A, Q, B, G, Z, Y) {
    var J, X = Q & Rt9,
        I = Q & _t9,
        W = Q & jt9;
    if (B) J = Z ? B(A, G, Z, Y) : B(A);
    if (J !== void 0) return J;
    if (!KX(A)) return A;
    var K = HG(A);
    if (K) {
        if (J = Et0(A), !X) return BgA(A, J)
    } else {
        var V = uf(A),
            H = V == ht0 || V == yt9;
        if ($x(A)) return vEA(A, X);
        if (V == gt0 || V == ft0 || H && !Z) {
            if (J = I || H ? {} : ZgA(A), !X) return I ? Dt0(A, Wt0(J, A)) : Vt0(A, Xt0(J, A))
        } else {
            if (!EY[V]) return Z ? A : {};
            J = Mt0(A, V, X)
        }
    }
    Y || (Y = new zx);
    var D = Y.get(A);
    if (D) return D;
    if (Y.set(A, J), kt0(A)) A.forEach(function(z) {
        J.add(xuA(z, Q, B, z, A, Y))
    });
    else if (Pt0(A)) A.forEach(function(z, $) {
        J.set($, xuA(z, Q, B, $, A, Y))
    });
    var F = W ? I ? SuA : LEA : I ? Ox : wO,
        E = K ? void 0 : F(A);
    return qs0(E || A, function(z, $) {
        if (E) $ = z, z = A[$];
        Ac(J, $, xuA(z, Q, B, $, A, Y))
    }), J
}

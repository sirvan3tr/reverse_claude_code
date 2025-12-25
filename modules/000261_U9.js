function _U9(A, Q, B, G, Z, Y) {
    var J = B & OU9,
        X = LEA(A),
        I = X.length,
        W = LEA(Q),
        K = W.length;
    if (I != K && !J) return !1;
    var V = I;
    while (V--) {
        var H = X[V];
        if (!(J ? H in Q : RU9.call(Q, H))) return !1
    }
    var D = Y.get(A),
        F = Y.get(Q);
    if (D && F) return D == Q && F == A;
    var E = !0;
    Y.set(A, Q), Y.set(Q, A);
    var z = J;
    while (++V < I) {
        H = X[V];
        var $ = A[H],
            L = Q[H];
        if (G) var N = J ? G(L, $, H, Q, A, Y) : G($, L, H, A, Q, Y);
        if (!(N === void 0 ? $ === L || Z($, L, B, G, Y) : N)) {
            E = !1;
            break
        }
        z || (z = H == "constructor")
    }
    if (E && !z) {
        var M = A.constructor,
            R = Q.constructor;
        if (M != R && (("constructor" in A) && ("constructor" in Q)) && !(typeof M == "function" && M instanceof M && typeof R == "function" && R instanceof R)) E = !1
    }
    return Y.delete(A), Y.delete(Q), E
}

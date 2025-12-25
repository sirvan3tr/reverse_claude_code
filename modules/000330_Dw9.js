function Dw9(A, Q, B) {
    Q = qx(Q, A);
    var G = -1,
        Z = Q.length,
        Y = !1;
    while (++G < Z) {
        var J = qO(Q[G]);
        if (!(Y = A != null && B(A, J))) break;
        A = A[J]
    }
    if (Y || ++G != Z) return Y;
    return Z = A == null ? 0 : A.length, !!Z && K8A(Z) && np(J, Z) && (HG(A) || gf(A))
}

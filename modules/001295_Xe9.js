function Xe9(A, Q, B) {
    var G = -1,
        Z = A == null ? 0 : A.length;
    while (++G < Z)
        if (B(Q, A[G])) return !0;
    return !1
}

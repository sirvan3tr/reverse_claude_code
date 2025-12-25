function gj0(A, Q, B, G, Z) {
    if (A === Q) return !0;
    if (A == null || Q == null || !HV(A) && !HV(Q)) return A !== A && Q !== Q;
    return fj0(A, Q, B, G, gj0, Z)
}

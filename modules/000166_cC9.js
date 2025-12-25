function cC9(A, Q) {
    var B = -1,
        G = A == null ? 0 : A.length;
    while (++B < G)
        if (Q(A[B], B, A)) return !0;
    return !1
}

function Bs9(A, Q) {
    var B = -1,
        G = A == null ? 0 : A.length;
    while (++B < G)
        if (Q(A[B], B, A) === !1) break;
    return A
}

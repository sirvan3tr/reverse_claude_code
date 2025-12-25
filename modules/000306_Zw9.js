function Zw9(A, Q) {
    var B = -1,
        G = A == null ? 0 : A.length,
        Z = Array(G);
    while (++B < G) Z[B] = Q(A[B], B, A);
    return Z
}

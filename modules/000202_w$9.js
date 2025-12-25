function w$9(A, Q) {
    var B = -1,
        G = Array(A);
    while (++B < A) G[B] = Q(B);
    return G
}

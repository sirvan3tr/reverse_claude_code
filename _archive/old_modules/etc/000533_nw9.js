function nw9(A, Q) {
    var B = -1,
        G = A.length;
    Q || (Q = Array(G));
    while (++B < G) Q[B] = A[B];
    return Q
}

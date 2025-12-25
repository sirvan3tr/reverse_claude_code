function Kw9(A, Q) {
    Q = qx(Q, A);
    var B = 0,
        G = Q.length;
    while (A != null && B < G) A = A[qO(Q[B++])];
    return B && B == G ? A : void 0
}

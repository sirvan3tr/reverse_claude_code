function E$9(A, Q) {
    var B = -1,
        G = A == null ? 0 : A.length,
        Z = 0,
        Y = [];
    while (++B < G) {
        var J = A[B];
        if (Q(J, B, A)) Y[Z++] = J
    }
    return Y
}

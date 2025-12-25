function H$9(A, Q) {
    var B = -1,
        G = Q.length,
        Z = A.length;
    while (++B < G) A[Z + B] = Q[B];
    return A
}

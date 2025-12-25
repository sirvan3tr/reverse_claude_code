function KC9(A, Q) {
    var B = A.length;
    while (B--)
        if (Fx(A[B][0], Q)) return B;
    return -1
}

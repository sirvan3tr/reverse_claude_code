function Gs9(A, Q, B, G) {
    var Z = A.length,
        Y = B + (G ? 1 : -1);
    while (G ? Y-- : ++Y < Z)
        if (Q(A[Y], Y, A)) return Y;
    return -1
}

function lU9(A) {
    var Q = wO(A),
        B = Q.length;
    while (B--) {
        var G = Q[B],
            Z = A[G];
        Q[B] = [G, Z, NhA(Z)]
    }
    return Q
}

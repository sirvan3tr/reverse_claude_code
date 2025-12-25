function Qe9(A, Q, B, G) {
    var Z = -1,
        Y = A == null ? 0 : A.length;
    while (++Z < Y) {
        var J = A[Z];
        Q(G, J, B(J), A)
    }
    return G
}

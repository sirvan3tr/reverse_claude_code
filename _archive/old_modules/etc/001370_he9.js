function he9(A, Q, B) {
    var G = -1,
        Z = A.length,
        Y = Q.length,
        J = {};
    while (++G < Z) {
        var X = G < Y ? Q[G] : void 0;
        B(J, A[G], X)
    }
    return J
}

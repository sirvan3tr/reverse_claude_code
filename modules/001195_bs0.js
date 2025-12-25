function bs0(A, Q, B, G, Z) {
    var Y = -1,
        J = A.length;
    B || (B = vs0), Z || (Z = []);
    while (++Y < J) {
        var X = A[Y];
        if (Q > 0 && B(X))
            if (Q > 1) bs0(X, Q - 1, B, G, Z);
            else I8A(Z, X);
        else if (!G) Z[Z.length] = X
    }
    return Z
}

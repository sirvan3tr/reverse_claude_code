function Iq9(A, Q, B, G) {
    var Z = !B;
    B || (B = {});
    var Y = -1,
        J = Q.length;
    while (++Y < J) {
        var X = Q[Y],
            I = G ? G(B[X], A[X], X, B, A) : void 0;
        if (I === void 0) I = A[X];
        if (Z) ep(B, X, I);
        else Ac(B, X, I)
    }
    return B
}

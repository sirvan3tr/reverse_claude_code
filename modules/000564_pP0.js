function pP0(A, Q, B, G, Z) {
    if (A === Q) return;
    shA(Q, function(Y, J) {
        if (Z || (Z = new zx), KX(Y)) mP0(A, Q, J, B, pP0, G, Z);
        else {
            var X = G ? G(kEA(A, J), Y, J + "", A, Q, Z) : void 0;
            if (X === void 0) X = Y;
            yEA(A, J, X)
        }
    }, Ox)
}

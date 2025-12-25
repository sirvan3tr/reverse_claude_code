function _pB(A, Q, B, G) {
    let Z = Math.abs(A),
        Y = Z % 10,
        J = Z % 100;
    if (J >= 11 && J <= 19) return G;
    if (Y === 1) return Q;
    if (Y >= 2 && Y <= 4) return B;
    return G
}


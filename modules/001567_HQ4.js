function HQ4(A) {
    let Q = {},
        B = Object.keys(A),
        G, Z = B.length,
        Y;
    for (G = 0; G < Z; G++) Y = B[G], Q[Y] = A[Y];
    return Q
}


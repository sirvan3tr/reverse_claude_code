function jAQ(A, Q) {
    Q = Q.toLowerCase();
    let B = Object.keys(A),
        G = B.length,
        Z;
    while (G-- > 0)
        if (Z = B[G], Q === Z.toLowerCase()) return Z;
    return null
}


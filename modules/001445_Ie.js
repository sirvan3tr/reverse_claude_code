function Ie(A, Q, B) {
    let G = Q || "id",
        Z = "",
        Y = HAQ(A);
    if (Y[G]) Z = Y[G];
    if (!Z && B) {
        if (Y[B]) Z = Y[B];
        if (Z) G = B
    }
    return {
        hashAttribute: G,
        hashValue: Z
    }
}


function k17(A, Q) {
    if (A.length <= v17) return {
        truncatedText: A,
        placeholderContent: ""
    };
    let B = Math.floor(cs2 / 2),
        G = Math.floor(cs2 / 2),
        Z = A.slice(0, B),
        Y = A.slice(-G),
        J = A.slice(B, -G),
        X = JA1(J),
        W = b17(Q, X);
    return {
        truncatedText: Z + W + Y,
        placeholderContent: J
    }
}


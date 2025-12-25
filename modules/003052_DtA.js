function DtA(A, Q, B) {
    if (A.charAt(Q) === " ") return Q;
    let G = B ? 1 : -1;
    for (let Z = 0; Z <= 3; Z++) {
        let Y = Q + Z * G;
        if (A.charAt(Y) === " ") return Y
    }
    return Q
}


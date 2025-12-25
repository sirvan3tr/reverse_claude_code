function rO0(A, Q, B) {
    if (B === void 0) {
        let X = YD1.encode(A),
            I = Q(X.length, 1) >>> 0;
        return ZD1().subarray(I, I + X.length).set(X), IfA = X.length, I
    }
    let G = A.length,
        Z = Q(G, 1) >>> 0,
        Y = ZD1(),
        J = 0;
    for (; J < G; J++) {
        let X = A.charCodeAt(J);
        if (X > 127) break;
        Y[Z + J] = X
    }
    if (J !== G) {
        if (J !== 0) A = A.slice(J);
        Z = B(Z, G, G = J + A.length * 3, 1) >>> 0;
        let X = ZD1().subarray(Z + J, Z + G),
            I = nZ7(A, X);
        J += I.written, Z = B(Z, G, J, 1) >>> 0
    }
    return IfA = J, Z
}


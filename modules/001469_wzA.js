function wzA(A, Q, {
    allOwnKeys: B = !1
} = {}) {
    if (A === null || typeof A > "u") return;
    let G, Z;
    if (typeof A !== "object") A = [A];
    if (u3A(A))
        for (G = 0, Z = A.length; G < Z; G++) Q.call(null, A[G], G, A);
    else {
        let Y = B ? Object.getOwnPropertyNames(A) : Object.keys(A),
            J = Y.length,
            X;
        for (G = 0; G < J; G++) X = Y[G], Q.call(null, A[X], X, A)
    }
}


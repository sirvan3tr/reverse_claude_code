var l = (A, Q, B) => {
    B = A != null ? Vz9(Hz9(A)) : {};
    let G = Q || !A || !A.__esModule ? CF1(B, "default", {
        value: A,
        enumerable: !0
    }) : B;
    for (let Z of Dz9(A))
        if (!Fz9.call(G, Z)) CF1(G, Z, {
            get: () => A[Z],
            enumerable: !0
        });
    return G
};

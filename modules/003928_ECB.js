function ECB(A, Q) {
    let B = u63(A),
        G = {
            id: B,
            ...Q
        },
        Z = rn1(A, B);
    return HCB(Z, JSON.stringify(G, null, 2)), FCB(), B
}


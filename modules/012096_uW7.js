function uW7(A, Q) {
    let B = [],
        G = A;
    while (G) {
        let {
            isSidechain: Z,
            parentUuid: Y,
            ...J
        } = G;
        B.unshift(J), G = G.parentUuid ? Q.get(G.parentUuid) : void 0
    }
    return B
}


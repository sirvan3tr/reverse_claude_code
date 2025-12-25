function Uu(A, Q) {
    let B = bvB(A);
    try {
        let G = Q(B);
        return JSON.parse(G)
    } catch (G) {
        throw YQ(kn)
    }
}


function BRA(A, Q) {
    for (let B = 0; B < A.length; B++) {
        let G = A[B];
        if (G.aliases.includes(Q)) return G
    }
    return null
}

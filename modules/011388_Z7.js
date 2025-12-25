function _Z7(A, Q) {
    if (A in Q) return A;
    let B = A.toLowerCase();
    for (let G of Object.keys(Q))
        if (G.toLowerCase() === B) return G;
    return null
}


function i71(A, Q) {
    let B = k2A(A);
    for (let [G, Z] of Q.entries()) {
        let Y = B.get(G);
        if (!Y || Z.timestamp > Y.timestamp) B.set(G, Z)
    }
    return B
}

function yKA(A) {
    let Q = xK9(A, "read", "deny"),
        B = new Map;
    for (let [G, Z] of Q.entries()) B.set(G, Array.from(Z.keys()));
    return B
}


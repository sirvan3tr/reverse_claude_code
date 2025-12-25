function NvB(A, Q) {
    let B = A;
    for (let [G, Z] of Q) B = B.split(G).join(Z);
    return B
}


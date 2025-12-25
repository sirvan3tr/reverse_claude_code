function GJ7(A, Q) {
    let B = A;
    for (let [G, Z] of Q) B = B.replaceAll(G, Z.fullText);
    return B
}


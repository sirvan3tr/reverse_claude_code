function yr2(A, Q) {
    let B = new Set;
    for (let G of A)
        if (!Q.has(G)) B.add(G);
    return B
}


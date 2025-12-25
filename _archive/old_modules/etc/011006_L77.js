function L77(A) {
    let Q = new Set;
    for (let B of A)
        if (B.tag) Q.add(B.tag);
    return Array.from(Q).sort((B, G) => B.localeCompare(G))
}

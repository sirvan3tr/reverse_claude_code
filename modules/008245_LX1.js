function LX1(A) {
    let Q = [],
        B = A.matchAll(Xu5);
    for (let G of B)
        if (G.index !== void 0) Q.push({
            word: G[0],
            start: G.index,
            end: G.index + G[0].length
        });
    return Q
}


function EvB(A) {
    let Q = new Set;
    for (let B in A.responses) {
        let G = A.responses[B];
        if (G.bodyMapper && G.bodyMapper.type.name === Xu.Stream) Q.add(Number(B))
    }
    return Q
}


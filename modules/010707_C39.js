function C39(A) {
    let Q = new Map;
    for (let B of A) {
        let G = UA1(B.source),
            Z = Q.get(G) || [];
        Z.push(B), Q.set(G, Z)
    }
    for (let [B, G] of Q.entries()) Q.set(B, G.sort((Z, Y) => Y.tokens - Z.tokens));
    return Q
}


function X$3(A) {
    let Q = fv();
    for (let B of Object.keys(A.headers)) {
        let G = A.headers[B];
        if (Array.isArray(G)) {
            if (G.length > 0) Q.set(B, G[0])
        } else if (G) Q.set(B, G)
    }
    return Q
}


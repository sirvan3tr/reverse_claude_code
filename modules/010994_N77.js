function N77(A) {
    let Q = A.reduce((B, G) => {
        let Z = rJ(G);
        if (Z) {
            let Y = B.get(Z) || [];
            B.set(Z, [...Y, G])
        }
        return B
    }, new Map);
    return Q.forEach((B) => B.sort((G, Z) => new Date(Z.modified).getTime() - new Date(G.modified).getTime())), Q
}


function $U3(A) {
    let Q = /(\w+)\s+((?:\w+=(?:"[^"]*"|[^,]*),?\s*)+)/g,
        B = /(\w+)="([^"]*)"/g,
        G = [],
        Z;
    while ((Z = Q.exec(A)) !== null) {
        let Y = Z[1],
            J = Z[2],
            X = {},
            I;
        while ((I = B.exec(J)) !== null) X[I[1]] = I[2];
        G.push({
            scheme: Y,
            params: X
        })
    }
    return G
}


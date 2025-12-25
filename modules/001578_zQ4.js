function zQ4(A) {
    let Q = Object.create(null),
        B = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g,
        G;
    while (G = B.exec(A)) Q[G[1]] = G[2];
    return Q
}


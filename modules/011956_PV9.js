function PV9() {
    let A = zQ() || {},
        Q = b1().env || {},
        B = A.env || {};
    for (let [G, Z] of Object.entries(Q))
        if (kxA.has(G.toUpperCase())) process.env[G] = Z;
    for (let [G, Z] of Object.entries(B))
        if (kxA.has(G.toUpperCase())) process.env[G] = Z;
    TV9()
}


function lC0() {
    let A = er();
    for (let Q of Object.values(A)) {
        let B = bvA(Q);
        if (!B) continue;
        for (let G of B)
            if (Zp2.test(G)) {
                let Z = G.match(/alias\s+claude=["']?([^"'\s]+)/);
                if (Z && Z[1]) return Z[1]
            }
    }
    return null
}


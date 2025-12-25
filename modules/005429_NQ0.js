function NQ0(A) {
    let Q = [],
        B = [...A.issues].sort((G, Z) => G.path.length - Z.path.length);
    for (let G of B)
        if (Q.push(`✖ ${G.message}`), G.path?.length) Q.push(`  → at ${ydB(G.path)}`);
    return Q.join(`
`)
}

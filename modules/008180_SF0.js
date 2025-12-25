function SF0(A) {
    let Q = new Set;
    A.forEach((B, G) => Q.add(G));
    for (let [B, G] of Object.entries(Sg5))
        if (G.prefixes?.some((Z) => Array.from(Q).some((Y) => Y.startsWith(Z)))) return B;
    return
}


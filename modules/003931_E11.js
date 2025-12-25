function E11(A) {
    let Q = $JA(A);
    if (!F11(Q)) return [];
    let B = VCB(Q),
        G = [];
    for (let Z of B) {
        if (!Z.endsWith(".json")) continue;
        let Y = Z.replace(".json", ""),
            J = pg(A, Y);
        if (J) G.push(J)
    }
    return G
}

